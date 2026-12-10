import { useMemo, useState } from "react";
import { useContent } from "../content/useContent";
import { faLaravel } from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Portofolio() {
  const { proyek } = useContent();
  const [filterAktif, setFilterAktif] = useState("Semua");
  const kategori = useMemo(
    () => ["Semua", ...new Set(proyek.flatMap((item) => item.techStack))],
    [proyek],
  );
  const proyekTampil = proyek.filter(
    (item) => filterAktif === "Semua" || item.techStack.includes(filterAktif),
  );

  return (
    <section className="editorial-section projects" id="projects">
      <p className="section-index">03 / PROJECT</p>
      <div className="editorial-grid project-heading">
        <h2 className="editorial-title">Portofolio Website</h2>
        <p className="editorial-copy">
          Beberapa website yang pernah saya buat.
        </p>
      </div>

      <div className="project-filters" role="group" aria-label="Filter proyek berdasarkan teknologi">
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
        {proyekTampil.length === 0 && (
          <p className="editorial-copy">Belum ada proyek untuk ditampilkan.</p>
        )}
        {proyekTampil.map((item) => {
          const nomorAsli = proyek.indexOf(item) + 1;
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
              <span>Tech stack:</span>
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

            <div className="project-links" aria-label={`Link ${item.nama}`}>
              {[...item.linkDemo.map((url) => ({ label: "Demo", url })),
                ...item.linkGithub.map((url) => ({ label: "GitHub", url }))]
                .filter(({ url }) => /^https?:\/\//i.test(url))
                .map(({ label, url }) => (
                  <a
                    className="project-link"
                    href={url}
                    key={`${label}-${url}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
            </div>
          </details>
          );
        })}
      </div>
    </section>
  );
}

export default Portofolio;
