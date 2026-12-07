import { biodata } from '../data/biodata'

function Biodata() {
  return (
    <>
      <section className="profile-hero" id="profile">
        <div className="hero-image">
          <img src={biodata.fotoProfil} alt={`Foto ${biodata.nama}`} />
        </div>

        <div className="hero-content">
          <p className="hero-kicker">PORTOFOLIO PRIBADI / BLITAR</p>
          <h1 className="dot-name" aria-label={biodata.nama}>
            <span>ATTA</span>
            <span>ALFARIZI</span>
          </h1>

          <div className="hero-bottom">
            <h2>
              PELAJAR RPL YANG <span>TERTARIK</span> PADA PEMROGRAMAN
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
            <dd>{biodata.tempatLahir}, {biodata.tanggalLahir}</dd>
          </div>
          <div>
            <dt>Motto</dt>
            <dd>{biodata.motto}</dd>
          </div>
        </dl>
      </section>
    </>
  )
}

export default Biodata