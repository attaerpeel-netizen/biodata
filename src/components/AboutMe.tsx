import { aboutMe } from "../data/aboutme";

function AboutMe() {
  return (
    <section className="editorial-section about-section" id="about">
      <p className="section-index">01 / TENTANG SAYA</p>
      <div className="editorial-grid">
        <h2 className="editorial-title">Fokus Profesional</h2>
        <p className="editorial-copy">{aboutMe.deskripsi}</p>
      </div>
    </section>
  );
}

export default AboutMe;
