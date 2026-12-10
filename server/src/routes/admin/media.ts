import { Router } from "express";
import { prisma } from "../../db";
import { AppError } from "../../lib/errors";
import { adminMedia } from "../../lib/serialize";
import { removeStoredImage } from "../../lib/storage";
import { saveUploadedImage, uploadMiddleware } from "../../lib/upload";
import { parseBody } from "../../lib/validate";
import { mediaAltSchema } from "../../schemas";

export const mediaRouter = Router();

mediaRouter.get("/", async (req, res) => {
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const media = await prisma.media.findMany({
    where: search
      ? {
          OR: [
            { originalName: { contains: search } },
            { alt: { contains: search } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
    take: 300,
  });
  res.json({ media: media.map(adminMedia) });
});

mediaRouter.post("/", uploadMiddleware, async (req, res) => {
  if (!req.file) {
    throw new AppError(400, "FILE_REQUIRED", "File gambar wajib diunggah");
  }

  const uploaded = await saveUploadedImage(req.file);
  const alt = typeof req.body?.alt === "string" ? req.body.alt.slice(0, 200) : "";

  const media = await prisma.media.create({
    data: {
      ...uploaded,
      alt,
      uploadedById: req.adminUser?.id ?? null,
    },
  });

  res.status(201).json({ media: adminMedia(media) });
});

mediaRouter.patch("/:id", async (req, res) => {
  const input = parseBody(mediaAltSchema, req.body);
  const media = await prisma.media.update({
    where: { id: req.params.id },
    data: { alt: input.alt },
  });
  res.json({ media: adminMedia(media) });
});

mediaRouter.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const [profileUses, projectUses, hobbyUses, certificateUses] = await Promise.all([
    prisma.profile.count({ where: { fotoMediaId: id } }),
    prisma.projectImage.count({ where: { mediaId: id } }),
    prisma.hobbyImage.count({ where: { mediaId: id } }),
    prisma.certificate.count({ where: { mediaId: id } }),
  ]);

  if (profileUses + projectUses + hobbyUses + certificateUses > 0) {
    throw new AppError(
      409,
      "MEDIA_IN_USE",
      "Media masih digunakan oleh konten lain. Lepaskan dulu sebelum menghapus.",
    );
  }

  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) throw new AppError(404, "NOT_FOUND", "Media tidak ditemukan");

  await prisma.media.delete({ where: { id } });
  await removeStoredImage({ filename: media.filename, url: media.url });
  res.status(204).end();
});
