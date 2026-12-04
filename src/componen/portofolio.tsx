import { proyek } from '../data/proyek'

function Portofolio() {
  return (
    <section className="projects">
      <h2>Portofolio Website</h2>
      <p>Beberapa website yang pernah saya buat.</p>

      <div className="project-list">
        {proyek.map((item) => (
          <article className="project-card" key={item.nama}>
            <h3>{item.nama}</h3>
            <p>{item.deskripsi}</p>

            <div className="project-images">
              {item.gambar.map((gambar, indeks) => (
                <img
                  src={gambar}
                  alt={`Tampilan ${item.nama} ${indeks + 1}`}
                  key={gambar}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portofolio