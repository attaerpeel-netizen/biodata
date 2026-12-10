import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import type { Media } from "@prisma/client";
import { env } from "../src/env";
import { prisma } from "../src/db";
import { hashPassword } from "../src/lib/security";
import { DEFAULT_SETTINGS } from "../src/lib/settings";
import { storeImage } from "../src/lib/storage";

const SERVER_ROOT = path.resolve(__dirname, "..");
const IMAGE_SOURCE_DIR = path.resolve(SERVER_ROOT, "..", "src", "assets", "images");

interface ImageSeed {
  source: string;
  stored: string;
  alt: string;
  width: number;
  height: number;
}

const IMAGES: Record<string, ImageSeed> = {
  profile: {
    source: "foto-profil-optimized.webp",
    stored: "foto-profil-optimized.webp",
    alt: "Foto Atta Alfarizi",
    width: 850,
    height: 1133,
  },
  adminBukuTamu: {
    source: "adminbukutamu.webp",
    stored: "adminbukutamu.webp",
    alt: "Dashboard admin Sistem Buku Tamu",
    width: 1000,
    height: 489,
  },
  formBukuTamu: {
    source: "pengisianbukutamu.webp",
    stored: "pengisianbukutamu.webp",
    alt: "Form pengisian Buku Tamu",
    width: 1000,
    height: 587,
  },
  kasirLaundry: {
    source: "adminlaundrykasir.webp",
    stored: "adminlaundrykasir.webp",
    alt: "Halaman kasir Aplikasi Kasir Laundry",
    width: 1000,
    height: 479,
  },
  dashboardTiket: {
    source: "admintiket.webp",
    stored: "admintiket.webp",
    alt: "Dashboard admin Sistem Tiket Konser",
    width: 1000,
    height: 485,
  },
  stokTiket: {
    source: "adminstoktiket.webp",
    stored: "adminstoktiket.webp",
    alt: "Halaman stok tiket",
    width: 1000,
    height: 487,
  },
  berandaKost: {
    source: "website nav.webp",
    stored: "website-nav.webp",
    alt: "Beranda Website Nav Kost",
    width: 1000,
    height: 484,
  },
  galeriKost: {
    source: "websitenavkost.webp",
    stored: "websitenavkost.webp",
    alt: "Galeri Website Nav Kost",
    width: 1000,
    height: 488,
  },
  topup: {
    source: "website-topup.webp",
    stored: "website-topup.webp",
    alt: "Website Top-up Game",
    width: 713,
    height: 440,
  },
  game: {
    source: "gameconstruct.webp",
    stored: "gameconstruct.webp",
    alt: "Game Construct 3",
    width: 1000,
    height: 510,
  },
  konser1: {
    source: "konser1.webp",
    stored: "konser1.webp",
    alt: "Foto menonton konser 1",
    width: 700,
    height: 990,
  },
  konser2: {
    source: "konser2.webp",
    stored: "konser2.webp",
    alt: "Foto menonton konser 2",
    width: 675,
    height: 1200,
  },
  mainGame: {
    source: "maingame.webp",
    stored: "maingame.webp",
    alt: "Foto bermain game",
    width: 1100,
    height: 619,
  },
};

async function ensureMedia(seed: ImageSeed): Promise<Media> {
  const existing = await prisma.media.findUnique({ where: { filename: seed.stored } });
  if (existing) return existing;

  const sourcePath = path.join(IMAGE_SOURCE_DIR, seed.source);
  const buffer = fs.readFileSync(sourcePath);
  const dimensions = imageSize(buffer);
  const url = await storeImage(seed.stored, buffer, "image/webp");

  return prisma.media.create({
    data: {
      filename: seed.stored,
      originalName: seed.source,
      mimeType: "image/webp",
      size: buffer.length,
      width: dimensions.width ?? seed.width,
      height: dimensions.height ?? seed.height,
      url,
      alt: seed.alt,
    },
  });
}

function requireAdminPassword(): string {
  if (env.adminPassword.length < 8) {
    throw new Error("ADMIN_PASSWORD wajib diisi (minimal 8 karakter) di server/.env");
  }
  return env.adminPassword;
}

async function seedAdmin() {
  const existing = await prisma.adminUser.findFirst({
    where: { OR: [{ email: env.adminEmail }, { username: env.adminUsername }] },
  });
  if (existing) {
    await prisma.adminUser.update({
      where: { id: existing.id },
      data: { email: env.adminEmail, username: env.adminUsername },
    });
    console.log(`Admin sudah ada: ${env.adminUsername}`);
    return;
  }
  const passwordHash = await hashPassword(requireAdminPassword());
  await prisma.adminUser.create({
    data: {
      email: env.adminEmail,
      username: env.adminUsername,
      passwordHash,
      name: "Administrator",
      role: "ADMIN",
    },
  });
  console.log(`Admin dibuat: ${env.adminUsername}`);
}

async function seedProfile(profileMedia: Media) {
  const existing = await prisma.profile.findUnique({ where: { id: "singleton" } });
  if (existing) return;

  await prisma.profile.create({
    data: {
      id: "singleton",
      nama: "Atta Alfarizi",
      namaDepan: "ATTA",
      namaBelakang: "ALFARIZI",
      sekolah: "SMK PGRI Wlingi",
      alamat: "Tulungrejo, Gandusari, Blitar",
      tempatLahir: "Blitar",
      tanggalLahir: "09 April 2010",
      email: "attaerpeel@gmail.com",
      githubUsername: "attaerpeel-netizen",
      githubUrl: "https://github.com/attaerpeel-netizen",
      instagramUsername: "@attaaa_024",
      instagramUrl: "https://www.instagram.com/attaaa_024/",
      labelProfil: "PORTOFOLIO PRIBADI",
      peranUtama: "PELAJAR RPL YANG",
      peranSorot: "TERTARIK",
      peranAkhir: "PADA PEMROGRAMAN",
      deskripsi:
        "Ini adalah biodata dan portofolio saya yang dibuat berdasarkan pengalaman proyek saya.",
      motto:
        "Hiduplah seolah ini hari terakhirmu, syukuri hidupmu, dan terus berjuang.",
      about:
        "Saya Atta Alfarizi, seorang pelajar di SMK PGRI Wlingi yang mengambil jurusan Rekayasa Perangkat Lunak (RPL). Saya tertarik pada pemrograman dan dunia teknologi informasi.",
      fotoMediaId: profileMedia.id,
    },
  });
}

interface ProjectSeed {
  slug: string;
  nama: string;
  deskripsi: string;
  techStack: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  sortOrder: number;
  images: { key: keyof typeof IMAGES; alt: string }[];
}

const PROJECTS: ProjectSeed[] = [
  {
    slug: "sistem-buku-tamu",
    nama: "Sistem Buku Tamu",
    deskripsi: "Website untuk mencatat kunjungan dan melihat data tamu.",
    techStack: ["Laravel", "MySQL"],
    demoUrl: "https://buku-tamu-perusahaan-ten.vercel.app/",
    githubUrl: "https://github.com/attaerpeel-netizen/bukutamu.git",
    sortOrder: 0,
    images: [
      { key: "adminBukuTamu", alt: "Tampilan Sistem Buku Tamu 1" },
      { key: "formBukuTamu", alt: "Tampilan Sistem Buku Tamu 2" },
    ],
  },
  {
    slug: "aplikasi-kasir-laundry",
    nama: "Aplikasi Kasir Laundry",
    deskripsi: "Website untuk mengelola transaksi laundry.",
    techStack: ["Laravel", "MySQL"],
    demoUrl: null,
    githubUrl: "https://github.com/attaerpeel-netizen/laundry.git",
    sortOrder: 1,
    images: [{ key: "kasirLaundry", alt: "Tampilan Aplikasi Kasir Laundry 1" }],
  },
  {
    slug: "sistem-tiket-konser",
    nama: "Sistem Tiket Konser",
    deskripsi: "Website untuk mengelola penjualan dan stok tiket.",
    techStack: ["Laravel", "MySQL"],
    demoUrl: null,
    githubUrl: "https://github.com/attaerpeel-netizen/tiket-konser.git",
    sortOrder: 2,
    images: [
      { key: "dashboardTiket", alt: "Tampilan Sistem Tiket Konser 1" },
      { key: "stokTiket", alt: "Tampilan Sistem Tiket Konser 2" },
    ],
  },
  {
    slug: "website-nav-kost",
    nama: "Website Nav Kost",
    deskripsi: "Website informasi kamar dan fasilitas kost.",
    techStack: ["Laravel"],
    demoUrl: "https://nav-kost.vercel.app/",
    githubUrl: "https://github.com/attaerpeel-netizen/nav-kost.git",
    sortOrder: 3,
    images: [
      { key: "berandaKost", alt: "Tampilan Website Nav Kost 1" },
      { key: "galeriKost", alt: "Tampilan Website Nav Kost 2" },
    ],
  },
  {
    slug: "website-top-up-game",
    nama: "Website Top-up Game",
    deskripsi: "Website untuk melakukan top-up game.",
    techStack: ["Laravel", "MySQL"],
    demoUrl: null,
    githubUrl: "https://github.com/attaerpeel-netizen/topupgame.git",
    sortOrder: 4,
    images: [{ key: "topup", alt: "Tampilan Website Top-up Game 1" }],
  },
  {
    slug: "game-construct-3",
    nama: "Game Construct 3",
    deskripsi: "Game yang dibuat menggunakan Construct 3.",
    techStack: ["Construct 3"],
    demoUrl: null,
    githubUrl: null,
    sortOrder: 5,
    images: [{ key: "game", alt: "Tampilan Game Construct 3 1" }],
  },
];

async function seedProjects(mediaByKey: Record<string, Media>) {
  for (const project of PROJECTS) {
    const existing = await prisma.project.findUnique({ where: { slug: project.slug } });
    if (existing) continue;

    await prisma.project.create({
      data: {
        slug: project.slug,
        nama: project.nama,
        deskripsi: project.deskripsi,
        techStack: JSON.stringify(project.techStack),
        demoUrl: project.demoUrl,
        githubUrl: project.githubUrl,
        published: true,
        sortOrder: project.sortOrder,
        images: {
          create: project.images.map((image, index) => ({
            mediaId: mediaByKey[image.key].id,
            alt: image.alt,
            width: IMAGES[image.key].width,
            height: IMAGES[image.key].height,
            sortOrder: index,
          })),
        },
      },
    });
  }
}

async function seedSkills() {
  if ((await prisma.skill.count()) > 0) return;
  const names = ["JavaScript", "HTML", "CSS", "Python", "Laravel", "PHP", "Database"];
  await prisma.skill.createMany({
    data: names.map((nama, index) => ({ nama, sortOrder: index, published: true })),
  });
}

async function seedHobbies(mediaByKey: Record<string, Media>) {
  if ((await prisma.hobby.count()) > 0) return;

  const hobbies = [
    {
      nama: "Nonton Konser",
      images: [
        { key: "konser1" as const, width: 700, height: 990 },
        { key: "konser2" as const, width: 675, height: 1200 },
      ],
    },
    {
      nama: "Bermain Game",
      images: [{ key: "mainGame" as const, width: 1100, height: 619 }],
    },
  ];

  for (const [index, hobby] of hobbies.entries()) {
    await prisma.hobby.create({
      data: {
        nama: hobby.nama,
        sortOrder: index,
        published: true,
        images: {
          create: hobby.images.map((image, imageIndex) => ({
            mediaId: mediaByKey[image.key].id,
            sortOrder: imageIndex,
          })),
        },
      },
    });
  }
}

async function seedSettings() {
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await prisma.setting.upsert({
      where: { key },
      create: { key, value },
      update: {},
    });
  }
}

async function main() {
  console.log("Menjalankan seed database...");
  await seedAdmin();

  const mediaByKey: Record<string, Media> = {};
  for (const [key, seed] of Object.entries(IMAGES)) {
    mediaByKey[key] = await ensureMedia(seed);
  }

  await seedProfile(mediaByKey.profile);
  await seedProjects(mediaByKey);
  await seedSkills();
  await seedHobbies(mediaByKey);
  await seedSettings();

  console.log("Seed selesai.");
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
