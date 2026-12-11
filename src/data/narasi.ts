import { aboutMe } from "./aboutme";
import { biodata } from "./biodata";
import { kontak } from "./kontak";
import { proyek } from "./proyek";
import { kelompokSkill } from "./skill";
import { sertifikat } from "./sertifikat";

export interface BagianNarasi {
  id: string;
  judul: string;
  teks: string;
}

const ringkasanTeknologi = kelompokSkill
  .map(
    (kelompok) =>
      `${kelompok.kategori.replace("-", " ")}: ${kelompok.teknologi.join(", ")}.`,
  )
  .join(" ");

const ringkasanProyek = proyek
  .map(
    (item, index) =>
      `Proyek ${index + 1}, ${item.nama}. ${item.deskripsi} Teknologi yang digunakan: ${item.techStack.join(", ")}.`,
  )
  .join(" ");

const ringkasanSertifikat = sertifikat
  .map(
    (item) =>
      `${item.nama}, diterbitkan oleh ${item.penerbit} pada tahun ${item.tahun}. ${item.keterangan}`,
  )
  .join(" ");

const ringkasanKontak = kontak
  .map((item) => `${item.label}: ${item.teks}.`)
  .join(" ");

export const narasiBagian: BagianNarasi[] = [
  {
    id: "profile",
    judul: "Profil",
    teks: `Bagian ini memperkenalkan ${biodata.nama}, seorang junior web developer dari ${biodata.lokasi}. Fokusnya adalah membangun aplikasi web untuk pencatatan, operasional, dan penyajian informasi. Beberapa proyek menggunakan Laravel dan MySQL, sedangkan situs portofolio ini dibuat dengan React dan TypeScript.`,
  },
  {
    id: "about",
    judul: "Tentang Saya",
    teks: `${aboutMe.deskripsi} Portofolio ini merangkum fokus profesional dan contoh pekerjaan tersebut.`,
  },
  {
    id: "skill",
    judul: "Teknologi",
    teks: `Bagian ini merangkum teknologi yang digunakan dan dipelajari. ${ringkasanTeknologi} Teknologi yang dipakai dapat berbeda di setiap proyek; detailnya tersedia pada bagian portofolio.`,
  },
  {
    id: "projects",
    judul: "Portofolio",
    teks: `Bagian portofolio berisi lima contoh aplikasi dan website. ${ringkasanProyek} Gunakan filter teknologi untuk menyaring proyek. Buka setiap proyek untuk melihat gambar, tantangan, pendekatan, dan tautan demo atau GitHub yang tersedia.`,
  },
  {
    id: "sertifikat",
    judul: "Sertifikat",
    teks: `Bagian ini menampilkan sertifikat kelulusan dan partisipasi. ${ringkasanSertifikat} Jika tersedia, tautan verifikasi dapat dibuka dari kartu sertifikat.`,
  },
  {
    id: "kontak",
    judul: "Kontak",
    teks: `Bagian ini berisi cara untuk menghubungi ${biodata.nama}. ${ringkasanKontak} Tautan GitHub akan membuka profil di tab baru, sementara alamat email dapat digunakan untuk mengirim pesan.`,
  },
];
