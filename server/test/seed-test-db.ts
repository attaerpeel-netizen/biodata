import { prisma } from "../src/db";
import { hashPassword } from "../src/lib/security";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@biodata.local";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "attabiodata";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

async function main() {
  if (!ADMIN_PASSWORD) {
    throw new Error("ADMIN_PASSWORD wajib diisi untuk seed database tes");
  }
  const passwordHash = await hashPassword(ADMIN_PASSWORD);

  await prisma.adminUser.create({
    data: {
      email: ADMIN_EMAIL,
      username: ADMIN_USERNAME,
      passwordHash,
      name: "Administrator",
      role: "ADMIN",
    },
  });

  const media1 = await prisma.media.create({
    data: {
      filename: "fixture-project.webp",
      originalName: "fixture-project.webp",
      mimeType: "image/webp",
      size: 1024,
      width: 1000,
      height: 600,
      url: "/uploads/fixture-project.webp",
      alt: "Gambar proyek",
    },
  });

  const media2 = await prisma.media.create({
    data: {
      filename: "fixture-hobby.webp",
      originalName: "fixture-hobby.webp",
      mimeType: "image/webp",
      size: 1024,
      width: 800,
      height: 1200,
      url: "/uploads/fixture-hobby.webp",
      alt: "Gambar hobi",
    },
  });

  const media3 = await prisma.media.create({
    data: {
      filename: "fixture-cert.webp",
      originalName: "fixture-cert.webp",
      mimeType: "image/webp",
      size: 1024,
      width: 640,
      height: 480,
      url: "/uploads/fixture-cert.webp",
      alt: "Gambar sertifikat",
    },
  });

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
      deskripsi: "Biodata dan portofolio saya.",
      motto: "Terus belajar dan berkarya.",
      about: "Saya pelajar SMK PGRI Wlingi jurusan RPL.",
      fotoMediaId: null,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "siteTitle", value: "Atta Alfarizi — Portofolio" },
      { key: "metaDescription", value: "Portofolio Atta Alfarizi, pelajar dan web developer." },
      { key: "themeColor", value: "#0b0b0d" },
    ],
  });

  await prisma.project.create({
    data: {
      slug: "proyek-publik",
      nama: "Proyek Publik",
      deskripsi: "Proyek contoh yang sudah terbit.",
      techStack: JSON.stringify(["Laravel", "MySQL"]),
      demoUrl: "https://example.com/demo",
      githubUrl: "https://github.com/example/proyek",
      published: true,
      sortOrder: 0,
      images: { create: [{ mediaId: media1.id, alt: "Tangkapan layar proyek", sortOrder: 0 }] },
    },
  });

  await prisma.project.create({
    data: {
      slug: "proyek-draft",
      nama: "Proyek Draft",
      deskripsi: "Proyek contoh yang belum terbit.",
      techStack: JSON.stringify(["React"]),
      published: false,
      sortOrder: 1,
    },
  });

  await prisma.skill.createMany({
    data: [
      { nama: "JavaScript", sortOrder: 0 },
      { nama: "Laravel", sortOrder: 1 },
      { nama: "MySQL", sortOrder: 2 },
    ],
  });

  await prisma.hobby.create({
    data: {
      nama: "Nonton Konser",
      sortOrder: 0,
      published: true,
      images: { create: [{ mediaId: media2.id, sortOrder: 0 }] },
    },
  });

  await prisma.experience.create({
    data: {
      posisi: "Ketua Panitia",
      organisasi: "OSIS SMK PGRI Wlingi",
      mulai: "2025",
      deskripsi: "Mengelola acara sekolah.",
      sortOrder: 0,
    },
  });

  await prisma.education.create({
    data: {
      institusi: "SMK PGRI Wlingi",
      jurusan: "Rekayasa Perangkat Lunak",
      mulai: "2023",
      sortOrder: 0,
    },
  });

  await prisma.certificate.create({
    data: {
      nama: "Sertifikat Web Development",
      penerbit: "Dicoding",
      tanggal: "2025-06-01",
      credentialUrl: "https://example.com/sertifikat",
      mediaId: media3.id,
      sortOrder: 0,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
