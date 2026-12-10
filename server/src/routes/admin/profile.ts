import { Router } from "express";
import type { Media, Profile } from "@prisma/client";
import { prisma } from "../../db";
import { AppError } from "../../lib/errors";
import { parseBody } from "../../lib/validate";
import { profileSchema } from "../../schemas";
import { assertMediaExists } from "./media-helpers";

export const profileRouter = Router();

type ProfileWithPhoto = Profile & { foto: Media | null };

function serializeProfile(profile: ProfileWithPhoto | null) {
  if (!profile) return null;
  const { foto, ...rest } = profile;
  return {
    ...rest,
    fotoUrl: foto?.url ?? null,
    foto: foto
      ? { id: foto.id, url: foto.url, alt: foto.alt, width: foto.width, height: foto.height }
      : null,
  };
}

profileRouter.get("/", async (_req, res) => {
  const profile = await prisma.profile.findUnique({
    where: { id: "singleton" },
    include: { foto: true },
  });
  res.json({ profile: serializeProfile(profile) });
});

profileRouter.put("/", async (req, res) => {
  const input = parseBody(profileSchema, req.body);
  const fotoMediaId = input.fotoMediaId?.trim() ? input.fotoMediaId.trim() : null;
  if (fotoMediaId) {
    await assertMediaExists([fotoMediaId]);
  }

  const data = {
    nama: input.nama,
    namaDepan: input.namaDepan,
    namaBelakang: input.namaBelakang,
    sekolah: input.sekolah,
    alamat: input.alamat,
    tempatLahir: input.tempatLahir,
    tanggalLahir: input.tanggalLahir,
    email: input.email,
    githubUsername: input.githubUsername,
    githubUrl: input.githubUrl,
    instagramUsername: input.instagramUsername,
    instagramUrl: input.instagramUrl,
    labelProfil: input.labelProfil,
    peranUtama: input.peranUtama,
    peranSorot: input.peranSorot,
    peranAkhir: input.peranAkhir,
    deskripsi: input.deskripsi,
    motto: input.motto,
    about: input.about,
    fotoMediaId,
  };

  const profile = await prisma.profile.upsert({
    where: { id: "singleton" },
    create: { id: "singleton", ...data },
    update: data,
    include: { foto: true },
  });

  if (!profile) throw new AppError(500, "INTERNAL_ERROR", "Profil gagal disimpan");
  res.json({ profile: serializeProfile(profile) });
});
