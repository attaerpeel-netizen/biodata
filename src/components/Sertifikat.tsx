import { sertifikat } from "../data/sertifikat";

function Sertifikat() {
  return (
    <section
      className="editorial-section sertifikat-section"
      id="sertifikat"
      aria-labelledby="sertifikat-title"
    >
      <p className="section-index">04 / SERTIFIKAT</p>
      <div className="editorial-grid sertifikat-heading">
        <h2 className="editorial-title" id="sertifikat-title">
          Sertifikat
        </h2>
        <p className="editorial-copy">
          Sertifikat kelulusan dan partisipasi yang saya peroleh dari Dicoding
          dan Google pada tahun 2026.
        </p>
      </div>

      <div className="sertifikat-list">
        {sertifikat.map((item) => (
          <article
            className="sertifikat-card"
            key={`${item.penerbit}-${item.nama}`}
          >
            <figure className="sertifikat-figure">
              {item.linkVerifikasi ? (
                <a
                  href={item.linkVerifikasi}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka verifikasi sertifikat ${item.nama}`}
                >
                  <img
                    src={item.gambar}
                    alt={`Sertifikat ${item.nama} dari ${item.penerbit}`}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ) : (
                <img
                  src={item.gambar}
                  alt={`Sertifikat ${item.nama} dari ${item.penerbit}`}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </figure>

            <div className="sertifikat-body">
              <p className="sertifikat-penerbit">{item.penerbit}</p>
              <h3>{item.nama}</h3>
              <p className="sertifikat-keterangan">{item.keterangan}</p>

              <dl className="sertifikat-meta">
                <div>
                  <dt>Penerbit</dt>
                  <dd>{item.penerbit}</dd>
                </div>
                <div>
                  <dt>Tahun</dt>
                  <dd>{item.tahun}</dd>
                </div>
              </dl>

              {item.linkVerifikasi && (
                <a
                  className="sertifikat-link"
                  href={item.linkVerifikasi}
                  target="_blank"
                  rel="noreferrer"
                >
                  Verifikasi sertifikat
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Sertifikat;
