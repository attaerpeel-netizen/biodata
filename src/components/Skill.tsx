import { kelompokSkill } from "../data/skill";

function Skill() {
  return (
    <section className="skill-section" id="skill" aria-labelledby="skill-title">
      <p className="section-index">02 / TEKNOLOGI</p>
      <div className="editorial-grid skill-heading">
        <h2 className="editorial-title" id="skill-title">
          Teknologi
        </h2>
        <p className="editorial-copy">
          Teknologi yang saya gunakan dan pelajari. Stack setiap proyek
          tercantum pada detail masing-masing.
        </p>
      </div>

      <div className="skill-groups">
        {kelompokSkill.map((kelompok) => (
          <article className="skill-group" key={kelompok.kategori}>
            <h3>{kelompok.kategori}</h3>
            <ul className="skill-list">
              {kelompok.teknologi.map((teknologi) => (
                <li key={teknologi}>{teknologi}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skill;
