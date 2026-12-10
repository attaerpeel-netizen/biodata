import { useContent } from "../content/useContent";

function Skill() {
  const { daftarSkill } = useContent();
  return (
    <section className="skill-section" id="skill" aria-labelledby="skill-title">
      <p className="section-index">02 / KEMAMPUAN</p>
      <h2 className="editorial-title" id="skill-title">
        Skill
      </h2>

      <ul className="skill-list">
        {daftarSkill.map((skill, index) => (
          <li key={skill.nama}>
            <span className="skill-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{skill.nama}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skill;
