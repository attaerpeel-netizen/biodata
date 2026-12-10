import { Router } from "express";
import { prisma } from "../../db";
import { parseBody } from "../../lib/validate";
import { skillSchema } from "../../schemas";

export const skillsRouter = Router();

skillsRouter.get("/", async (_req, res) => {
  const skills = await prisma.skill.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  res.json({ skills });
});

skillsRouter.post("/", async (req, res) => {
  const input = parseBody(skillSchema, req.body);
  const sortOrder = input.sortOrder ?? (await prisma.skill.count());
  const skill = await prisma.skill.create({
    data: { nama: input.nama, sortOrder, published: input.published },
  });
  res.status(201).json({ skill });
});

skillsRouter.put("/:id", async (req, res) => {
  const input = parseBody(skillSchema, req.body);
  const existing = await prisma.skill.findUnique({ where: { id: req.params.id } });
  const skill = await prisma.skill.update({
    where: { id: req.params.id },
    data: {
      nama: input.nama,
      sortOrder: input.sortOrder ?? existing?.sortOrder ?? 0,
      published: input.published,
    },
  });
  res.json({ skill });
});

skillsRouter.delete("/:id", async (req, res) => {
  await prisma.skill.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
