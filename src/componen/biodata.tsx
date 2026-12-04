import { biodata } from '../data/biodata'

function Biodata() {
  return (
    <div className="card">
      <img
        className="profile-photo"
        src={biodata.fotoProfil}
        alt={`Foto ${biodata.nama}`}
      />

      <h1>{biodata.nama}</h1>
      <p className="description">{biodata.deskripsi}</p>

      <section className="biodata">
        <h2>Biodata</h2>
        <dl>
          <dt>Sekolah</dt>
          <dd>{biodata.sekolah}</dd>

          <dt>Tempat, tanggal lahir</dt>
          <dd>{biodata.tempatLahir}, {biodata.tanggalLahir}</dd>

          <dt>Alamat</dt>
          <dd>{biodata.alamat}</dd>

          <dt>Motto</dt>
          <dd>{biodata.motto}</dd>

          <dt>Email</dt>
          <dd>
            <a href={`mailto:${biodata.email}`}>{biodata.email}</a>
          </dd>
        </dl>
      </section>
    </div>
  )
}

export default Biodata