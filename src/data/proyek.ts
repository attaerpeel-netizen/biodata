import fotoAdminBukuTamu from "../assets/images/adminbukutamu.webp";
import fotoFormBukuTamu from "../assets/images/pengisianbukutamu.webp";
import fotoKasirLaundry from "../assets/images/adminlaundrykasir.webp";
import fotoDashboardTiket from "../assets/images/admintiket.webp";
import fotoStokTiket from "../assets/images/adminstoktiket.webp";
import fotoBerandaKost from "../assets/images/website nav.webp";
import fotoGaleriKost from "../assets/images/websitenavkost.webp";
import fotoTopup from "../assets/images/website-topup.webp";
import fotoGame from "../assets/images/gameconstruct.webp";

export interface Proyek {
  nama: string;
  deskripsi: string;
  gambar: { src: string; width: number; height: number }[];
  techStack: string[];
  linkDemo:string[];
  linkGithub:string[];
}
export const proyek: Proyek[] = [
  {
    nama: "Sistem Buku Tamu",
    deskripsi: "Website untuk mencatat kunjungan dan melihat data tamu.",
    gambar: [
      { src: fotoAdminBukuTamu, width: 1000, height: 489 },
      { src: fotoFormBukuTamu, width: 1000, height: 587 },
    ],
    techStack: ["Laravel", "MySQL"],
    linkDemo : ["https://buku-tamu-perusahaan-ten.vercel.app/"],
    linkGithub:["https://github.com/attaerpeel-netizen/bukutamu.git"]
  },
  {
    nama: "Aplikasi Kasir Laundry",
    deskripsi: "Website untuk mengelola transaksi laundry.",
    gambar: [{ src: fotoKasirLaundry, width: 1000, height: 479 }],
    techStack: ["Laravel", "MySQL"],
    linkDemo : ["belum ada"],
    linkGithub :["https://github.com/attaerpeel-netizen/laundry.git"],
  },
  {
    nama: "Sistem Tiket Konser",
    deskripsi: "Website untuk mengelola penjualan dan stok tiket.",
    gambar: [
      { src: fotoDashboardTiket, width: 1000, height: 485 },
      { src: fotoStokTiket, width: 1000, height: 487 },
    ],
    techStack: ["Laravel", "MySQL"],
    linkDemo :["belum ada"],
    linkGithub : ["https://github.com/attaerpeel-netizen/tiket-konser.git"]
  },
  {
    nama: "Website Nav Kost",
    deskripsi: "Website informasi kamar dan fasilitas kost.",
    gambar: [
      { src: fotoBerandaKost, width: 1000, height: 484 },
      { src: fotoGaleriKost, width: 1000, height: 488 },
    ],
    techStack: ["Laravel"],
    linkDemo :["https://nav-kost.vercel.app/"],
    linkGithub :["https://github.com/attaerpeel-netizen/nav-kost.git"]
  },
  {
    nama: "Website Top-up Game",
    deskripsi: "Website untuk melakukan top-up game.",
    gambar: [{ src: fotoTopup, width: 713, height: 440 }],
     techStack: ["Laravel", "MySQL"],
     linkDemo: ["belum ada"],
     linkGithub:["https://github.com/attaerpeel-netizen/topupgame.git"]
  },
  {
    nama: "Game Construct 3",
    deskripsi: "Game yang dibuat menggunakan Construct 3.",
    gambar: [{ src: fotoGame, width: 1000, height: 510 }],
    techStack: ["Construct 3"],
    linkDemo : ["ga ada"],
    linkGithub:["belumm ada"]
  },
];
