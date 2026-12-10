import type { DataBiodata } from "../data/biodata";
import type { DataKontak } from "../data/kontak";
import type { DataSkill } from "../data/skill";
import type { Hobi } from "../data/hobi";
import type { Proyek } from "../data/proyek";

export interface SiteSettings {
  siteTitle: string;
  metaDescription: string;
  themeColor: string;
}

export interface SiteImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteProfile {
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
  about: string;
  foto: SiteImage | null;
}

export interface SiteProject {
  id: string;
  slug: string;
  nama: string;
  deskripsi: string;
  techStack: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  published: boolean;
  sortOrder: number;
  updatedAt?: string;
  gambar: (SiteImage & { id?: string })[];
}

export interface SiteHobby {
  id: string;
  nama: string;
  gambar: SiteImage[];
}

export interface PublicSite {
  initialized: boolean;
  settings: SiteSettings;
  profile: SiteProfile | null;
  projects: SiteProject[];
  skills: { id: string; nama: string }[];
  hobbies: SiteHobby[];
}

export interface ContentState {
  biodata: DataBiodata;
  aboutMe: { deskripsi: string };
  daftarSkill: DataSkill[];
  proyek: Proyek[];
  daftarHobi: Hobi[];
  kontak: DataKontak[];
}
