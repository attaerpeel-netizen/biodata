import fotoKonser1 from "../assets/images/konser1.webp";
import fotoKonser2 from "../assets/images/konser2.webp";
import fotoMainGame from "../assets/images/maingame.webp";

interface Hobi {
  nama: string;
  gambar: string[];
}

export const daftarHobi: Hobi[] = [
  {
    nama: "Nonton Konser",
    gambar: [fotoKonser1, fotoKonser2],
  },
  {
    nama: "Bermain Game",
    gambar: [fotoMainGame],
  },
];
