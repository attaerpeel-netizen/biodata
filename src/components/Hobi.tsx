import { daftarHobi } from "../data/hobi";

function Hobi() {
  return (
    <section className="editorial-section hobby-section" id="hobi">
      <p className="section-index">04 / DI LUAR KODE</p>
      <h2 className="editorial-title">Hobi</h2>

      <div className="hobby-list">
        {daftarHobi.map((hobi) => (
          <article className="hobby-entry" key={hobi.nama}>
            <h3>{hobi.nama}</h3>

            <div className="hobby-gallery">
              {hobi.gambar.map((gambar, indeks) => (
                <img
                  src={gambar.src}
                  alt={`Foto ${hobi.nama} ${indeks + 1}`}
                  key={gambar.src}
                  loading="lazy"
                  decoding="async"
                  width={gambar.width}
                  height={gambar.height}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Hobi;
