import sertifikatDicoding from "../assets/images/sertifikatt1.webp";
import sertifikatGoogle from "../assets/images/google.webp";

export interface Sertifikat {
  nama: string;
  penerbit: string;
  tahun: number;
  gambar: string;
  keterangan: string;
  linkVerifikasi?: string;
}

export const sertifikat: Sertifikat[] = [
  {
    nama: "Memulai Pemrograman Dengan Java",
    penerbit: "Dicoding Indonesia",
    tahun: 2026,
    gambar: sertifikatDicoding,
    keterangan: "Sertifikat kompetensi kelulusan kelas pemrograman Java.",
    linkVerifikasi: "https://www.dicoding.com/certificates/4EXG3W1QZRL",
  },
  {
    nama: "#JuaraVibeCoding Participant",
    penerbit: "Google Developer Groups",
    tahun: 2026,
    gambar: sertifikatGoogle,
    keterangan:
      "Certificate of Completion atas partisipasi dalam program #JuaraVibeCoding.",
    linkVerifikasi: "https://goo.gle/jvc-cert-verifier",
  },
];
