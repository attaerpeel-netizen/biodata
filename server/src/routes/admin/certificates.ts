import { Router } from "express";
import { prisma } from "../../db";
import { adminCertificate } from "../../lib/serialize";
import { parseBody, toNullable } from "../../lib/validate";
import { certificateSchema } from "../../schemas";
import { assertMediaExists } from "./media-helpers";

export const certificatesRouter = Router();

const include = { media: true };

certificatesRouter.get("/", async (_req, res) => {
  const certificates = await prisma.certificate.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include,
  });
  res.json({ certificates: certificates.map(adminCertificate) });
});

certificatesRouter.post("/", async (req, res) => {
  const input = parseBody(certificateSchema, req.body);
  const mediaId = input.mediaId?.trim() ? input.mediaId.trim() : null;
  if (mediaId) await assertMediaExists([mediaId]);

  const sortOrder = input.sortOrder ?? (await prisma.certificate.count());
  const certificate = await prisma.certificate.create({
    data: {
      nama: input.nama,
      penerbit: input.penerbit,
      tanggal: toNullable(input.tanggal),
      credentialUrl: toNullable(input.credentialUrl),
      mediaId,
      sortOrder,
      published: input.published,
    },
    include,
  });
  res.status(201).json({ certificate: adminCertificate(certificate) });
});

certificatesRouter.put("/:id", async (req, res) => {
  const input = parseBody(certificateSchema, req.body);
  const mediaId = input.mediaId?.trim() ? input.mediaId.trim() : null;
  if (mediaId) await assertMediaExists([mediaId]);

  const existing = await prisma.certificate.findUnique({ where: { id: req.params.id } });
  const certificate = await prisma.certificate.update({
    where: { id: req.params.id },
    data: {
      nama: input.nama,
      penerbit: input.penerbit,
      tanggal: toNullable(input.tanggal),
      credentialUrl: toNullable(input.credentialUrl),
      mediaId,
      sortOrder: input.sortOrder ?? existing?.sortOrder ?? 0,
      published: input.published,
    },
    include,
  });
  res.json({ certificate: adminCertificate(certificate) });
});

certificatesRouter.delete("/:id", async (req, res) => {
  await prisma.certificate.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
