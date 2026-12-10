import { useEffect, useState, type ReactNode } from "react";
import { ContentContext } from "./content-context";
import { biodata as staticBiodata } from "../data/biodata";
import { aboutMe as staticAboutMe } from "../data/aboutme";
import { daftarSkill as staticSkills } from "../data/skill";
import { proyek as staticProjects } from "../data/proyek";
import { daftarHobi as staticHobbies } from "../data/hobi";
import { kontak as staticContacts } from "../data/kontak";
import { publicApi } from "../lib/api/public";
import type {
  ContentState,
  PublicSite,
  SiteSettings,
} from "../types/content";
import type { DataBiodata } from "../data/biodata";
import type { DataKontak } from "../data/kontak";
import type { Proyek } from "../data/proyek";
import type { Hobi } from "../data/hobi";

const fallbackContent: ContentState = {
  biodata: staticBiodata,
  aboutMe: staticAboutMe,
  daftarSkill: staticSkills,
  proyek: staticProjects,
  daftarHobi: staticHobbies,
  kontak: staticContacts,
};

function mapBiodata(site: PublicSite): DataBiodata {
  const profile = site.profile;
  if (!profile) return staticBiodata;

  return {
    fotoProfil: profile.foto?.url ?? staticBiodata.fotoProfil,
    nama: profile.nama,
    namaDepan: profile.namaDepan,
    namaBelakang: profile.namaBelakang,
    sekolah: profile.sekolah,
    alamat: profile.alamat,
    tempatLahir: profile.tempatLahir,
    tanggalLahir: profile.tanggalLahir,
    email: profile.email,
    githubUsername: profile.githubUsername,
    githubUrl: profile.githubUrl,
    instagramUsername: profile.instagramUsername,
    instagramUrl: profile.instagramUrl,
    labelProfil: profile.labelProfil,
    peranUtama: profile.peranUtama,
    peranSorot: profile.peranSorot,
    peranAkhir: profile.peranAkhir,
    deskripsi: profile.deskripsi,
    motto: profile.motto,
  };
}

function mapContacts(biodata: DataBiodata): DataKontak[] {
  return [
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
}

function mapSite(site: PublicSite): ContentState {
  const biodata = mapBiodata(site);

  const proyek: Proyek[] = site.projects.map((project) => ({
    nama: project.nama,
    deskripsi: project.deskripsi,
    gambar: project.gambar.map((image) => ({
      src: image.url,
      width: image.width,
      height: image.height,
    })),
    techStack: project.techStack,
    linkDemo: project.demoUrl ? [project.demoUrl] : [],
    linkGithub: project.githubUrl ? [project.githubUrl] : [],
  }));

  const daftarHobi: Hobi[] = site.hobbies.map((hobby) => ({
    nama: hobby.nama,
    gambar: hobby.gambar.map((image) => ({
      src: image.url,
      width: image.width,
      height: image.height,
    })),
  }));

  return {
    biodata,
    aboutMe: site.profile?.about?.trim()
      ? { deskripsi: site.profile.about }
      : staticAboutMe,
    daftarSkill: site.skills.map((skill) => ({ nama: skill.nama })),
    proyek,
    daftarHobi,
    kontak: mapContacts(biodata),
  };
}

function applySettings(settings: SiteSettings) {
  document.title = settings.siteTitle;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", settings.metaDescription);

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content", settings.themeColor);
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentState>(fallbackContent);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    publicApi
      .getSite()
      .then((site) => {
        if (cancelled) return;
        if (site.initialized) {
          setContent(mapSite(site));
          setSettings(site.settings);
          applySettings(site.settings);
        }
      })
      .catch(() => {
        // Konten statis tetap tampil agar situs publik tidak pernah kosong.
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ContentContext.Provider value={{ ...content, ready, settings }}>
      {children}
    </ContentContext.Provider>
  );
}
