import { useEffect, useRef, useState } from "react";
import { narasiBagian } from "../data/narasi";

const idsBagian = narasiBagian.map((bagian) => bagian.id);

function PanduanSuara() {
  const [bagianAktif, setBagianAktif] = useState(() => {
    if (typeof window === "undefined") return "profile";
    const hashAwal = window.location.hash.slice(1);
    return idsBagian.includes(hashAwal) ? hashAwal : "profile";
  });
  const [panduanAktif, setPanduanAktif] = useState(false);
  const [sedangBicara, setSedangBicara] = useState(false);
  const [jumlahUlang, setJumlahUlang] = useState(0);
  const [didukung] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
  );
  const ucapanRef = useRef<SpeechSynthesisUtterance | null>(null);
  const bagian =
    narasiBagian.find((item) => item.id === bagianAktif) ?? narasiBagian[0];

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const rasioTerlihat = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) {
            rasioTerlihat.set(id, entry.intersectionRatio);
          } else {
            rasioTerlihat.delete(id);
          }
        }

        const bagianPalingTerlihat = [...rasioTerlihat.entries()].sort(
          (a, b) => b[1] - a[1],
        )[0];

        if (bagianPalingTerlihat) {
          setBagianAktif(bagianPalingTerlihat[0]);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const id of idsBagian) {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!panduanAktif || !didukung) return;

    const sintesis = window.speechSynthesis;
    sintesis.cancel();

    const ucapan = new SpeechSynthesisUtterance(bagian.teks);
    ucapan.lang = "id-ID";
    ucapan.rate = 0.95;
    ucapan.pitch = 1;

    const suaraIndonesia = sintesis
      .getVoices()
      .find((suara) => suara.lang.toLowerCase().startsWith("id"));
    if (suaraIndonesia) ucapan.voice = suaraIndonesia;

    ucapanRef.current = ucapan;
    ucapan.onstart = () => {
      if (ucapanRef.current === ucapan) setSedangBicara(true);
    };
    ucapan.onend = () => {
      if (ucapanRef.current === ucapan) {
        ucapanRef.current = null;
        setSedangBicara(false);
      }
    };
    ucapan.onerror = () => {
      if (ucapanRef.current === ucapan) {
        ucapanRef.current = null;
        setSedangBicara(false);
      }
    };

    sintesis.speak(ucapan);

    return () => {
      if (ucapanRef.current === ucapan) ucapanRef.current = null;
      sintesis.cancel();
    };
  }, [bagian, didukung, jumlahUlang, panduanAktif]);

  function hentikanPanduan() {
    window.speechSynthesis.cancel();
    ucapanRef.current = null;
    setSedangBicara(false);
    setPanduanAktif(false);
  }

  const status = !didukung
    ? "Fitur suara tidak tersedia di browser ini."
    : sedangBicara
      ? "Sedang membacakan bagian ini."
      : panduanAktif
        ? "Panduan aktif dan mengikuti bagian yang terlihat."
        : "Mulai sekali; suara akan mengikuti bagian yang dibuka.";

  return (
    <aside className="voice-guide" aria-label="Panduan suara portofolio">
      <p className="voice-guide__eyebrow">Suara browser gratis</p>
      <h2>{bagian.judul}</h2>
      <p className="voice-guide__status" aria-live="polite">
        {status}
      </p>

      <div className="voice-guide__actions">
        {panduanAktif ? (
          <>
            <button
              className="voice-guide__button voice-guide__button--primary"
              type="button"
              onClick={() => setJumlahUlang((jumlah) => jumlah + 1)}
            >
              Ulangi bagian
            </button>
            <button
              className="voice-guide__button"
              type="button"
              onClick={hentikanPanduan}
            >
              Hentikan
            </button>
          </>
        ) : (
          <button
            className="voice-guide__button voice-guide__button--primary"
            type="button"
            onClick={() => setPanduanAktif(true)}
            disabled={!didukung}
          >
            Mulai panduan suara
          </button>
        )}
      </div>
    </aside>
  );
}

export default PanduanSuara;
