import { Router } from "express";
import { prisma } from "../db";
import { AppError } from "../lib/errors";
import { publicProject } from "../lib/serialize";
import { settingsToObject } from "../lib/settings";
import { messageLimiter } from "../middleware/auth";
import { messageSchema } from "../schemas";
import { parseBody } from "../lib/validate";

export const publicRouter = Router();

publicRouter.get("/site", async (_req, res) => {
  const [profile, projects, skills, hobbies, settingRows] = await Promise.all([
    prisma.profile.findUnique({ where: { id: "singleton" }, include: { foto: true } }),
    prisma.project.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: {
        images: { orderBy: { sortOrder: "asc" }, include: { media: true } },
      },
    }),
    prisma.skill.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true, nama: true },
    }),
    prisma.hobby.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: {
        images: { orderBy: { sortOrder: "asc" }, include: { media: true } },
      },
    }),
    prisma.setting.findMany(),
  ]);

  res.json({
    initialized: Boolean(profile),
    settings: settingsToObject(settingRows),
    profile: profile
      ? {
          nama: profile.nama,
          namaDepan: profile.namaDepan,
          namaBelakang: profile.namaBelakang,
          sekolah: profile.sekolah,
          alamat: profile.alamat,
          tempatLahir: profile.tempatLahir,
          tanggalLahir: profile.tanggalLahir,
          email: profile.email,
          githubUsername: profile.githubUsername,
          githubUrl: profile.githubUrl,
          instagramUsername: profile.instagramUsername,
          instagramUrl: profile.instagramUrl,
          labelProfil: profile.labelProfil,
          peranUtama: profile.peranUtama,
          peranSorot: profile.peranSorot,
          peranAkhir: profile.peranAkhir,
          deskripsi: profile.deskripsi,
          motto: profile.motto,
          about: profile.about,
          foto: profile.foto
            ? {
                url: profile.foto.url,
                alt: profile.foto.alt,
                width: profile.foto.width,
                height: profile.foto.height,
              }
            : null,
        }
      : null,
    projects: projects.map(publicProject),
    skills,
    hobbies: hobbies.map((hobby) => ({
      id: hobby.id,
      nama: hobby.nama,
      gambar: hobby.images.map((image) => ({
        url: image.media.url,
        alt: image.media.alt,
        width: image.media.width ?? 1000,
        height: image.media.height ?? 600,
      })),
    })),
  });
});

publicRouter.get("/projects/:slug", async (req, res) => {
  const project = await prisma.project.findFirst({
    where: { slug: req.params.slug, published: true },
    include: { images: { orderBy: { sortOrder: "asc" }, include: { media: true } } },
  });
  if (!project) throw new AppError(404, "NOT_FOUND", "Proyek tidak ditemukan");
  res.json({ project: publicProject(project) });
});

publicRouter.post("/messages", messageLimiter, async (req, res) => {
  const input = parseBody(messageSchema, req.body);
  const message = await prisma.contactMessage.create({
    data: {
      nama: input.nama,
      email: input.email,
      subjek: input.subjek,
      pesan: input.pesan,
    },
  });
  res.status(201).json({ id: message.id, createdAt: message.createdAt });
});
