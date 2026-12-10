import { useContent } from "../content/useContent";

function Biodata() {
  const { biodata } = useContent();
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
            <p className="hero-location">{biodata.alamat}</p>
          </div>
        </div>

        <a className="scroll-cue" href="#about">
          Scroll <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="profile-facts" aria-label="Informasi profil">
        <dl>
          <div>
            <dt>Sekolah</dt>
            <dd>{biodata.sekolah}</dd>
          </div>
          <div>
            <dt>Tempat, tanggal lahir</dt>
            <dd>
              {biodata.tempatLahir}, {biodata.tanggalLahir}
            </dd>
          </div>
          <div>
            <dt>Motto</dt>
            <dd>{biodata.motto}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}

export default Biodata;
