export interface KelompokSkill {
  kategori: string;
  teknologi: string[];
}

export const kelompokSkill: KelompokSkill[] = [
  {
    kategori: "Front-end",
    teknologi: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
  },
  {
    kategori: "Back-end",
    teknologi: ["PHP", "Laravel"],
  },
  {
    kategori: "Database",
    teknologi: ["MySQL"],
  },
  {
    kategori: "Tambahan",
    teknologi: ["Python"],
  },
];
