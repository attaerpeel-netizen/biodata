import { aboutMe } from '../data/aboutme'

function AboutMe() {
  return (
    <section
      className="about-section"
      id="tentang-saya"
      aria-labelledby="about-title"
    >
      <p className="about-eyebrow">Tentang Saya</p>

      <div className="about-content">
        <h2 id="about-title">Mengenal Saya</h2>
        <p>{aboutMe.deskripsi}</p>
      </div>
    </section>
  )
}

export default AboutMe