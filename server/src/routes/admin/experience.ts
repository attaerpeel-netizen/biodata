import { Router } from "express";
import { prisma } from "../../db";
import { parseBody, toNullable } from "../../lib/validate";
import { experienceSchema } from "../../schemas";

export const experienceRouter = Router();

experienceRouter.get("/", async (_req, res) => {
  const experiences = await prisma.experience.findMany({
    orderBy: [{ sortOrder: "asc" }, { mulai: "desc" }],
  });
  res.json({ experiences });
});

experienceRouter.post("/", async (req, res) => {
  const input = parseBody(experienceSchema, req.body);
  const sortOrder = input.sortOrder ?? (await prisma.experience.count());
  const experience = await prisma.experience.create({
    data: {
      posisi: input.posisi,
      organisasi: input.organisasi,
      lokasi: input.lokasi,
      mulai: input.mulai,
      selesai: toNullable(input.selesai),
      deskripsi: input.deskripsi,
      sortOrder,
      published: input.published,
    },
  });
  res.status(201).json({ experience });
});

experienceRouter.put("/:id", async (req, res) => {
  const input = parseBody(experienceSchema, req.body);
  const existing = await prisma.experience.findUnique({ where: { id: req.params.id } });
  const experience = await prisma.experience.update({
    where: { id: req.params.id },
    data: {
      posisi: input.posisi,
      organisasi: input.organisasi,
      lokasi: input.lokasi,
      mulai: input.mulai,
      selesai: toNullable(input.selesai),
      deskripsi: input.deskripsi,
      sortOrder: input.sortOrder ?? existing?.sortOrder ?? 0,
      published: input.published,
    },
  });
  res.json({ experience });
});

experienceRouter.delete("/:id", async (req, res) => {
  await prisma.experience.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
