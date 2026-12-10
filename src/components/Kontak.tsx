import { useContent } from "../content/useContent";

function Kontak() {
  const { kontak } = useContent();
  return (
    <section
      className="contact-section"
      id="kontak"
      aria-labelledby="contact-title"
    >
      <p className="contact-eyebrow">Kontak</p>
      <h2 id="contact-title">Hubungi Saya</h2>

      <ul className="contact-list">
        {kontak.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            <a
              className="contact-link"
              href={item.url}
              target={item.eksternal ? "_blank" : undefined}
              rel={item.eksternal ? "noreferrer" : undefined}
            >
              {item.teks}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Kontak;
