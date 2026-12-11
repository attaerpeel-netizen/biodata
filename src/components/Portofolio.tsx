import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaravel } from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";
import { proyek } from "../data/proyek";

function Portofolio() {
  const [filterAktif, setFilterAktif] = useState("Semua");
  const kategori = useMemo(
    () => ["Semua", ...new Set(proyek.flatMap((item) => item.techStack))],
    [],
  );
  const proyekTampil = proyek.filter(
    (item) => filterAktif === "Semua" || item.techStack.includes(filterAktif),
  );

  return (
    <section className="editorial-section projects" id="projects">
      <p className="section-index">03 / PROYEK</p>
      <div className="editorial-grid project-heading">
        <h2 className="editorial-title">Proyek Pilihan</h2>
        <p className="editorial-copy">
          Aplikasi web yang saya kembangkan untuk kebutuhan pencatatan,
          operasional, dan penyajian informasi. Buka proyek untuk melihat
          tangkapan layar, teknologi, dan tautan yang tersedia.
        </p>
      </div>

      <div
        className="project-filters"
        role="group"
        aria-label="Filter proyek berdasarkan teknologi"
      >
        {kategori.map((item) => (
          <button
            className="project-filter"
            type="button"
            key={item}
            aria-pressed={filterAktif === item}
            onClick={() => setFilterAktif(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="project-list">
        {proyekTampil.map((item) => {
          const nomorAsli = proyek.indexOf(item) + 1;
          const tautan = [
            ...(item.linkDemo ? [{ label: "Demo", url: item.linkDemo }] : []),
            ...(item.linkGithub
              ? [{ label: "GitHub", url: item.linkGithub }]
              : []),
          ];

          return (
            <details className="project-row" key={item.nama}>
              <summary>
                <span className="project-number">
                  {String(nomorAsli).padStart(2, "0")}
                </span>
                <span className="project-summary">
                  <strong>{item.nama}</strong>
                  <span>{item.deskripsi}</span>
                </span>
                <span className="project-indicator" aria-hidden="true">
                  +
                </span>
              </summary>

              <div className="project-gallery">
                {item.gambar.map((gambar, indeks) => (
                  <img
                    src={gambar.src}
                    alt={`Tampilan ${item.nama} ${indeks + 1}`}
                    key={gambar.src}
                    loading="lazy"
                    decoding="async"
                    width={gambar.width}
                    height={gambar.height}
                  />
                ))}
              </div>

              <p className="project-tech-stack">
                <span>Teknologi:</span>
                {item.techStack.map((tech) => (
                  <span className="project-tech-item" key={tech}>
                    {tech === "Laravel" && (
                      <FontAwesomeIcon icon={faLaravel} aria-hidden="true" />
                    )}
                    {tech === "MySQL" && (
                      <FontAwesomeIcon icon={faDatabase} aria-hidden="true" />
                    )}
                    {tech}
                  </span>
                ))}
              </p>

              <div className="project-details">
                <div>
                  <h3>Tantangan</h3>
                  <p>{item.tantangan}</p>
                </div>
                <div>
                  <h3>Pendekatan</h3>
                  <p>{item.pendekatan}</p>
                </div>
              </div>

              {tautan.length > 0 && (
                <div
                  className="project-links"
                  aria-label={`Tautan ${item.nama}`}
                >
                  {tautan.map(({ label, url }) => (
                    <a
                      className="project-link"
                      href={url}
                      key={`${label}-${url}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </details>
          );
        })}
      </div>
    </section>
  );
}

export default Portofolio;
