const fotoProfil = "/foto-profil.webp";

export interface DataBiodata {
  fotoProfil: string;
  nama: string;
  namaDepan: string;
  namaBelakang: string;
  lokasi: string;
  email: string;
  githubUsername: string;
  githubUrl: string;
  labelProfil: string;
  peranUtama: string;
  peranSorot: string;
  peranAkhir: string;
  deskripsi: string;
}

export const biodata: DataBiodata = {
  fotoProfil: fotoProfil,
  nama: "Atta Alfarizi",
  namaDepan: "ATTA",
  namaBelakang: "ALFARIZI",
  lokasi: "Blitar, Indonesia",
  email: "attaerpeel@gmail.com",
  githubUsername: "attaerpeel-netizen",
  githubUrl: "https://github.com/attaerpeel-netizen",
  labelProfil: "PORTOFOLIO PENGEMBANGAN WEB",
  peranUtama: "JUNIOR",
  peranSorot: "WEB",
  peranAkhir: "DEVELOPER",
  deskripsi:
    "Membangun aplikasi web untuk kebutuhan pencatatan, operasional, dan informasi. Proyek pilihan menggunakan Laravel dan MySQL; situs portofolio ini dibuat dengan React dan TypeScript.",
};
