import { biodata } from "../data/biodata";

function Biodata() {
  return (
    <>
      <section className="profile-hero" id="profile">
        <div className="hero-image">
          <img
            src={biodata.fotoProfil}
            alt={`Foto ${biodata.nama}`}
            loading="eager"
            fetchPriority="high"
            width={850}
            height={1133}
          />
        </div>

        <div className="hero-content">
          <p className="hero-kicker">{biodata.labelProfil}</p>
          <h1 className="dot-name" aria-label={biodata.nama}>
            <span>{biodata.namaDepan}</span>
            <span>{biodata.namaBelakang}</span>
          </h1>

          <div className="hero-bottom">
            <h2>
              {biodata.peranUtama} <span>{biodata.peranSorot}</span>{" "}
              {biodata.peranAkhir}
            </h2>
            <p>{biodata.deskripsi}</p>
            <p className="hero-location">{biodata.lokasi}</p>
          </div>
        </div>

        <a className="scroll-cue" href="#about">
          Lihat profil
        </a>
      </section>

      <section className="profile-facts" aria-label="Ringkasan profesional">
        <dl>
          <div>
            <dt>Fokus</dt>
            <dd>Pengembangan aplikasi web</dd>
          </div>
          <div>
            <dt>Back-end</dt>
            <dd>PHP / Laravel / MySQL</dd>
          </div>
          <div>
            <dt>Front-end</dt>
            <dd>React / TypeScript / CSS</dd>
          </div>
        </dl>
      </section>
    </>
  );
}

export default Biodata;
