import { proyek } from "../data/proyek";
import { faLaravel } from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Portofolio() {
  return (
    <section className="editorial-section projects" id="projects">
      <p className="section-index">03 / PROJECT</p>
      <div className="editorial-grid project-heading">
        <h2 className="editorial-title">Portofolio Website</h2>
        <p className="editorial-copy">
          Beberapa website yang pernah saya buat.
        </p>
      </div>

      <div className="project-list">
        {proyek.map((item, index) => (
          <details className="project-row" key={item.nama}>
            <summary>
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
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
                  src={gambar}
                  alt={`Tampilan ${item.nama} ${indeks + 1}`}
                  key={gambar}
                  loading="lazy"
                  decoding="async"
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
          </details>
        ))}
      </div>
    </section>
  );
}

export default Portofolio;
