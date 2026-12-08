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
  gambar: string[];
  techStack: string[];
  linkDemo:string[];
  linkGithub:string[];
}
export const proyek: Proyek[] = [
  {
    nama: "Sistem Buku Tamu",
    deskripsi: "Website untuk mencatat kunjungan dan melihat data tamu.",
    gambar: [fotoAdminBukuTamu, fotoFormBukuTamu],
    techStack: ["Laravel", "MySQL"],
    linkDemo : ["https://buku-tamu-perusahaan-ten.vercel.app/"],
    linkGithub:["https://github.com/attaerpeel-netizen/bukutamu.git"]
  },
  {
    nama: "Aplikasi Kasir Laundry",
    deskripsi: "Website untuk mengelola transaksi laundry.",
    gambar: [fotoKasirLaundry],
    techStack: ["Laravel", "MySQL"],
    linkDemo : ["belum ada"],
    linkGithub :["https://github.com/attaerpeel-netizen/laundry.git"],
  },
  {
    nama: "Sistem Tiket Konser",
    deskripsi: "Website untuk mengelola penjualan dan stok tiket.",
    gambar: [fotoDashboardTiket, fotoStokTiket],
    techStack: ["Laravel", "MySQL"],
    linkDemo :["belum ada"],
    linkGithub : ["https://github.com/attaerpeel-netizen/tiket-konser.git"]
  },
  {
    nama: "Website Nav Kost",
    deskripsi: "Website informasi kamar dan fasilitas kost.",
    gambar: [fotoBerandaKost, fotoGaleriKost],
    techStack: ["Laravel"],
    linkDemo :["https://nav-kost.vercel.app/"],
    linkGithub :["https://github.com/attaerpeel-netizen/nav-kost.git"]
  },
  {
    nama: "Website Top-up Game",
    deskripsi: "Website untuk melakukan top-up game.",
    gambar: [fotoTopup],
     techStack: ["Laravel", "MySQL"],
     linkDemo: ["belum ada"],
     linkGithub:["https://github.com/attaerpeel-netizen/topupgame.git"]
  },
  {
    nama: "Game Construct 3",
    deskripsi: "Game yang dibuat menggunakan Construct 3.",
    gambar: [fotoGame],
    techStack: ["Construct 3"],
    linkDemo : ["ga ada"],
    linkGithub:["belumm ada"]
  },
];
