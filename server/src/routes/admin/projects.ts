import { Router } from "express";
import { prisma } from "../../db";
import { AppError } from "../../lib/errors";
import { adminProject } from "../../lib/serialize";
import { uniqueProjectSlug } from "../../lib/slug";
import { parseBody, toNullable } from "../../lib/validate";
import { publishSchema, projectSchema } from "../../schemas";
import { assertMediaExists, dedupeImages } from "./media-helpers";

export const projectsRouter = Router();

const projectInclude = {
  images: { orderBy: { sortOrder: "asc" as const }, include: { media: true } },
};

projectsRouter.get("/", async (_req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: projectInclude,
  });
  res.json({ projects: projects.map(adminProject) });
});

projectsRouter.get("/:id", async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: projectInclude,
  });
  if (!project) throw new AppError(404, "NOT_FOUND", "Proyek tidak ditemukan");
  res.json({ project: adminProject(project) });
});

projectsRouter.post("/", async (req, res) => {
  const input = parseBody(projectSchema, req.body);
  const images = dedupeImages(input.images);
  await assertMediaExists(images.map((image) => image.mediaId));

  const slug = await uniqueProjectSlug(input.slug || input.nama);
  const sortOrder = input.sortOrder ?? (await prisma.project.count());

  const project = await prisma.project.create({
    data: {
      slug,
      nama: input.nama,
      deskripsi: input.deskripsi,
      techStack: JSON.stringify(input.techStack),
      demoUrl: toNullable(input.demoUrl),
      githubUrl: toNullable(input.githubUrl),
      published: input.published,
      sortOrder,
      images: {
        create: images.map((image, index) => ({
          mediaId: image.mediaId,
          alt: image.alt,
          sortOrder: index,
        })),
      },
    },
    include: projectInclude,
  });

  res.status(201).json({ project: adminProject(project) });
});

projectsRouter.put("/:id", async (req, res) => {
  const id = req.params.id;
  const input = parseBody(projectSchema, req.body);
  const images = dedupeImages(input.images);
  await assertMediaExists(images.map((image) => image.mediaId));

  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Proyek tidak ditemukan");
  }

  const slug = await uniqueProjectSlug(input.slug || input.nama, id);

  const project = await prisma.$transaction(async (tx) => {
    await tx.projectImage.deleteMany({ where: { projectId: id } });
    return tx.project.update({
      where: { id },
      data: {
        slug,
        nama: input.nama,
        deskripsi: input.deskripsi,
        techStack: JSON.stringify(input.techStack),
        demoUrl: toNullable(input.demoUrl),
        githubUrl: toNullable(input.githubUrl),
        published: input.published,
        sortOrder: input.sortOrder ?? existing.sortOrder,
        images: {
          create: images.map((image, index) => ({
            mediaId: image.mediaId,
            alt: image.alt,
            sortOrder: index,
          })),
        },
      },
      include: projectInclude,
    });
  });

  res.json({ project: adminProject(project) });
});

projectsRouter.patch("/:id/publish", async (req, res) => {
  const input = parseBody(publishSchema, req.body);
  const project = await prisma.project.update({
    where: { id: req.params.id },
    data: { published: input.published },
    include: projectInclude,
  });
  res.json({ project: adminProject(project) });
});

projectsRouter.delete("/:id", async (req, res) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
