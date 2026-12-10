import { Router } from "express";
import { prisma } from "../../db";
import { parseBody, toNullable } from "../../lib/validate";
import { educationSchema } from "../../schemas";

export const educationRouter = Router();

educationRouter.get("/", async (_req, res) => {
  const education = await prisma.education.findMany({
    orderBy: [{ sortOrder: "asc" }, { mulai: "desc" }],
  });
  res.json({ education });
});

educationRouter.post("/", async (req, res) => {
  const input = parseBody(educationSchema, req.body);
  const sortOrder = input.sortOrder ?? (await prisma.education.count());
  const item = await prisma.education.create({
    data: {
      institusi: input.institusi,
      jurusan: input.jurusan,
      mulai: input.mulai,
      selesai: toNullable(input.selesai),
      deskripsi: input.deskripsi,
      sortOrder,
      published: input.published,
    },
  });
  res.status(201).json({ education: item });
});

educationRouter.put("/:id", async (req, res) => {
  const input = parseBody(educationSchema, req.body);
  const existing = await prisma.education.findUnique({ where: { id: req.params.id } });
  const item = await prisma.education.update({
    where: { id: req.params.id },
    data: {
      institusi: input.institusi,
      jurusan: input.jurusan,
      mulai: input.mulai,
      selesai: toNullable(input.selesai),
      deskripsi: input.deskripsi,
      sortOrder: input.sortOrder ?? existing?.sortOrder ?? 0,
      published: input.published,
    },
  });
  res.json({ education: item });
});

educationRouter.delete("/:id", async (req, res) => {
  await prisma.education.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
