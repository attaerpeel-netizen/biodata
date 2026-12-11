import fotoAdminBukuTamu from "../assets/images/adminbukutamu.webp";
import fotoFormBukuTamu from "../assets/images/pengisianbukutamu.webp";
import fotoKasirLaundry from "../assets/images/adminlaundrykasir.webp";
import fotoDashboardTiket from "../assets/images/admintiket.webp";
import fotoStokTiket from "../assets/images/adminstoktiket.webp";
import fotoBerandaKost from "../assets/images/website nav.webp";
import fotoGaleriKost from "../assets/images/websitenavkost.webp";
import fotoTopup from "../assets/images/website-topup.webp";

export interface Proyek {
  nama: string;
  deskripsi: string;
  tantangan: string;
  pendekatan: string;
  gambar: { src: string; width: number; height: number }[];
  techStack: string[];
  linkDemo?: string;
  linkGithub?: string;
}

export const proyek: Proyek[] = [
  {
    nama: "Sistem Buku Tamu",
    deskripsi:
      "Aplikasi pencatatan kunjungan dengan formulir tamu dan dashboard admin yang merangkum jumlah serta tren kunjungan.",
    tantangan:
      "Membuat proses pengisian data kunjungan tetap sederhana, sementara admin perlu melihat ringkasan dan tren kunjungan.",
    pendekatan:
      "Memisahkan alur formulir tamu dan dashboard admin, lalu menyajikan data kunjungan dalam kartu ringkasan dan grafik.",
    gambar: [
      { src: fotoAdminBukuTamu, width: 1000, height: 489 },
      { src: fotoFormBukuTamu, width: 1000, height: 587 },
    ],
    techStack: ["Laravel", "MySQL"],
    linkDemo: "https://buku-tamu-perusahaan-ten.vercel.app/",
    linkGithub: "https://github.com/attaerpeel-netizen/bukutamu",
  },
  {
    nama: "Aplikasi Kasir Laundry",
    deskripsi:
      "Dashboard operasional laundry dengan ringkasan transaksi serta bagian untuk mengelola pelanggan, karyawan, layanan, dan laporan.",
    tantangan:
      "Mengelompokkan data operasional laundry agar transaksi, pelanggan, karyawan, dan layanan mudah ditemukan.",
    pendekatan:
      "Menyusun dashboard sebagai pusat ringkasan dan menyediakan bagian pengelolaan terpisah untuk kebutuhan operasional.",
    gambar: [{ src: fotoKasirLaundry, width: 1000, height: 479 }],
    techStack: ["Laravel", "MySQL"],
    linkGithub: "https://github.com/attaerpeel-netizen/laundry",
  },
  {
    nama: "Sistem Tiket Konser",
    deskripsi:
      "Dashboard penjualan dan pengelolaan stok tiket, dengan ringkasan kapasitas, jumlah tiket terjual, dan sisa stok.",
    tantangan:
      "Membuat informasi kapasitas, tiket terjual, dan stok tersisa mudah dipantau dalam satu alur pengelolaan.",
    pendekatan:
      "Menampilkan metrik penjualan dan stok pada dashboard, dengan tampilan terpisah untuk pengelolaan persediaan tiket.",
    gambar: [
      { src: fotoDashboardTiket, width: 1000, height: 485 },
      { src: fotoStokTiket, width: 1000, height: 487 },
    ],
    techStack: ["Laravel", "MySQL"],
    linkGithub: "https://github.com/attaerpeel-netizen/tiket-konser",
  },
  {
    nama: "Website Nav Kost",
    deskripsi:
      "Website informasi kost yang menampilkan kamar, fasilitas, galeri, lokasi, dan jalur kontak bagi calon penghuni.",
    tantangan:
      "Menyajikan informasi penting tentang kost secara ringkas agar calon penghuni mudah membandingkan dan menghubungi pengelola.",
    pendekatan:
      "Mengatur konten ke bagian kamar, fasilitas, galeri, lokasi, dan kontak dengan navigasi yang jelas.",
    gambar: [
      { src: fotoBerandaKost, width: 1000, height: 484 },
      { src: fotoGaleriKost, width: 1000, height: 488 },
    ],
    techStack: ["Laravel"],
    linkDemo: "https://nav-kost.vercel.app/",
    linkGithub: "https://github.com/attaerpeel-netizen/nav-kost",
  },
  {
    nama: "Website Top-up Game",
    deskripsi:
      "Halaman layanan top-up game dengan pencarian katalog, informasi promo, panduan, dan pelacakan pesanan.",
    tantangan:
      "Mengumpulkan katalog, promo, panduan, dan pelacakan pesanan dalam satu halaman layanan yang mudah dijelajahi.",
    pendekatan:
      "Menyusun informasi layanan dalam bagian-bagian yang terarah dan menyediakan pencarian katalog serta akses pelacakan pesanan.",
    gambar: [{ src: fotoTopup, width: 713, height: 440 }],
    techStack: ["Laravel", "MySQL"],
    linkGithub: "https://github.com/attaerpeel-netizen/topupgame",
  },
];
