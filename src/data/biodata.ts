import fotoProfil from "../assets/images/foto-profil-optimized.webp";
console.log(
  "untuk yang ini saya ini tadi nama saya pecah jadi 2 karena saya ingin tetap tampilanya atas bawah jadinya pakai ketik manual ini sudah saya kasih nama depan dan nama belakangnya jadi bisa diatur sendiri tampilanya habis itu pesanya juga saya kasih kalo ga ditulis manual",
);

export interface DataBiodata {
  fotoProfil: string;
  nama: string;
  namaDepan: string;
  namaBelakang: string;
  sekolah: string;
  alamat: string;
  tempatLahir: string;
  tanggalLahir: string;
  email: string;
  githubUsername: string;
  githubUrl: string;
  instagramUsername: string;
  instagramUrl: string;
  labelProfil: string;
  peranUtama: string;
  peranSorot: string;
  peranAkhir: string;
  deskripsi: string;
  motto: string;
}

export const biodata: DataBiodata = {
  fotoProfil: fotoProfil,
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
};
