import { z } from "zod";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((value) => value === "" || /^https?:\/\//i.test(value), {
    message: "URL harus diawali http:// atau https://",
  })
  .optional()
  .default("");

const sortOrder = z.number().int().min(0).max(9999).optional();

const imageInput = z.object({
  mediaId: z.string().min(1),
  alt: z.string().trim().max(200).optional().default(""),
});

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Username atau email wajib diisi").max(190),
  password: z.string().min(1, "Password wajib diisi").max(200),
});

export const passwordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, "Password minimal 8 karakter").max(200),
});

export const profileSchema = z.object({
  nama: z.string().trim().min(1).max(120),
  namaDepan: z.string().trim().min(1).max(60),
  namaBelakang: z.string().trim().min(1).max(60),
  sekolah: z.string().trim().max(160),
  alamat: z.string().trim().max(200),
  tempatLahir: z.string().trim().max(80),
  tanggalLahir: z.string().trim().max(80),
  email: z.string().trim().max(190).regex(emailPattern, "Email tidak valid"),
  githubUsername: z.string().trim().max(80),
  githubUrl: optionalUrl,
  instagramUsername: z.string().trim().max(80),
  instagramUrl: optionalUrl,
  labelProfil: z.string().trim().max(80),
  peranUtama: z.string().trim().max(80),
  peranSorot: z.string().trim().max(80),
  peranAkhir: z.string().trim().max(80),
  deskripsi: z.string().trim().max(500),
  motto: z.string().trim().max(300),
  about: z.string().trim().max(2000).optional().default(""),
  fotoMediaId: z.string().trim().max(40).optional().nullable().default(null),
});

export const projectSchema = z.object({
  nama: z.string().trim().min(1, "Nama proyek wajib diisi").max(120),
  slug: z.string().trim().max(140).optional().default(""),
  deskripsi: z.string().trim().max(2000).optional().default(""),
  techStack: z.array(z.string().trim().min(1).max(40)).max(20).optional().default([]),
  demoUrl: optionalUrl,
  githubUrl: optionalUrl,
  published: z.boolean().optional().default(false),
  sortOrder,
  images: z.array(imageInput).max(20).optional().default([]),
});

export const publishSchema = z.object({
  published: z.boolean(),
});

export const skillSchema = z.object({
  nama: z.string().trim().min(1, "Nama skill wajib diisi").max(80),
  sortOrder,
  published: z.boolean().optional().default(true),
});

export const experienceSchema = z.object({
  posisi: z.string().trim().min(1, "Posisi wajib diisi").max(120),
  organisasi: z.string().trim().min(1, "Organisasi wajib diisi").max(120),
  lokasi: z.string().trim().max(120).optional().default(""),
  mulai: z.string().trim().min(1, "Tanggal mulai wajib diisi").max(30),
  selesai: z.string().trim().max(30).optional().default(""),
  deskripsi: z.string().trim().max(2000).optional().default(""),
  sortOrder,
  published: z.boolean().optional().default(true),
});

export const educationSchema = z.object({
  institusi: z.string().trim().min(1, "Institusi wajib diisi").max(160),
  jurusan: z.string().trim().max(120).optional().default(""),
  mulai: z.string().trim().min(1, "Tanggal mulai wajib diisi").max(30),
  selesai: z.string().trim().max(30).optional().default(""),
  deskripsi: z.string().trim().max(2000).optional().default(""),
  sortOrder,
  published: z.boolean().optional().default(true),
});

export const certificateSchema = z.object({
  nama: z.string().trim().min(1, "Nama sertifikat wajib diisi").max(160),
  penerbit: z.string().trim().max(160).optional().default(""),
  tanggal: z.string().trim().max(30).optional().default(""),
  credentialUrl: optionalUrl,
  mediaId: z.string().trim().max(40).optional().nullable().default(null),
  sortOrder,
  published: z.boolean().optional().default(true),
});

export const hobbySchema = z.object({
  nama: z.string().trim().min(1, "Nama hobi wajib diisi").max(120),
  sortOrder,
  published: z.boolean().optional().default(true),
  images: z
    .array(z.object({ mediaId: z.string().min(1) }))
    .max(10)
    .optional()
    .default([]),
});

export const messageSchema = z.object({
  nama: z.string().trim().min(1, "Nama wajib diisi").max(120),
  email: z.string().trim().max(190).regex(emailPattern, "Email tidak valid"),
  subjek: z.string().trim().max(160).optional().default(""),
  pesan: z.string().trim().min(10, "Pesan minimal 10 karakter").max(5000),
});

export const settingsSchema = z.object({
  siteTitle: z.string().trim().min(1).max(120),
  metaDescription: z.string().trim().max(300).optional().default(""),
  themeColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Warna harus format #RRGGBB")
    .optional()
    .default("#0b0b0d"),
});

export const mediaAltSchema = z.object({
  alt: z.string().trim().max(200).optional().default(""),
});
