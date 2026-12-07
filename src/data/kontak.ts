import { biodata } from "./biodata";

export interface DataKontak {
  label: string;
  teks: string;
  url: string;
  eksternal: boolean;
}

export const kontak: DataKontak[] = [
  {
    label: "Email",
    teks: biodata.email,
    url: `mailto:${biodata.email}`,
    eksternal: false,
  },
  {
    label: "GitHub",
    teks: biodata.githubUsername,
    url: biodata.githubUrl,
    eksternal: true,
  },
  {
    label: "Instagram",
    teks: biodata.instagramUsername,
    url: biodata.instagramUrl,
    eksternal: true,
  },
];
