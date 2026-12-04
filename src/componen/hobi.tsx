import { daftarHobi } from '../data/hobi'

function Hobi() {
  return (
    <section className="hobby-card">
      <h2>Hobi</h2>

      <div className="hobby-list">
        {daftarHobi.map((hobi) => (
          <article className="hobby-item" key={hobi.nama}>
            <h3>{hobi.nama}</h3>

            <div className="concert-images">
              {hobi.gambar.map((gambar, indeks) => (
                <img
                  src={gambar}
                  alt={`Foto ${hobi.nama} ${indeks + 1}`}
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

export default Hobi