import { useContent } from "../content/useContent";

function AboutMe() {
  const { aboutMe } = useContent();
  return (
    <section className="editorial-section about-section" id="about">
      <p className="section-index">01 / TENTANG SAYA</p>
      <div className="editorial-grid">
        <h2 className="editorial-title">Perjalanan Saya</h2>
        <p className="editorial-copy">{aboutMe.deskripsi}</p>
      </div>
    </section>
  );
}

export default AboutMe;
