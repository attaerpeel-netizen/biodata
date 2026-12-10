import fotoKonser1 from "../assets/images/konser1.webp";
import fotoKonser2 from "../assets/images/konser2.webp";
import fotoMainGame from "../assets/images/maingame.webp";

export interface Hobi {
  nama: string;
  gambar: { src: string; width: number; height: number }[];
}

export const daftarHobi: Hobi[] = [
  {
    nama: "Nonton Konser",
    gambar: [
      { src: fotoKonser1, width: 700, height: 990 },
      { src: fotoKonser2, width: 675, height: 1200 },
    ],
  },
  {
    nama: "Bermain Game",
    gambar: [{ src: fotoMainGame, width: 1100, height: 619 }],
  },
];
