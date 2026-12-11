import { useState } from "react";
import "./styles/global.css";
import Biodata from "./components/Biodata";
import AboutMe from "./components/AboutMe";
import Skill from "./components/Skill";
import Portofolio from "./components/Portofolio";
import Sertifikat from "./components/Sertifikat";
import Kontak from "./components/Kontak";
import PanduanSuara from "./components/PanduanSuara";
import { biodata } from "./data/biodata";

function App() {
  //ini menyimpan nilai awal tema dari local perangkat jika tidak ada maka defaultnya adalah dark
  const [theme, setTheme] = useState(
    localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark",
  );
  //ini menyimpan nilai awal menuOpen adalah false
  const [menuOpen, setMenuOpen] = useState(false);
  //ini adalah fungsi untuk mengubah tema dari dark ke light dan sebaliknya
  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  }
  const navLinks = [
    { label: "Profil", href: "#profile" },
    { label: "Tentang Saya", href: "#about" },
    { label: "Teknologi", href: "#skill" },
    { label: "Portofolio", href: "#projects" },
    { label: "Sertifikat", href: "#sertifikat" },
    { label: "Kontak", href: "#kontak" },
  ];

  const halaman = [Biodata, AboutMe, Skill, Portofolio, Sertifikat, Kontak];
  return (
    <div className="page" data-theme={theme}>
      <header className="site-header">
        <a className="site-brand" href="#profile">
          {biodata.nama}
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Tutup" : "Menu"}
        </button>

        <nav
          className={menuOpen ? "site-nav is-open" : "site-nav"}
          id="site-navigation"
          aria-label="Navigasi utama"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button className="theme-switch" type="button" onClick={toggleTheme}>
          {theme === "dark" ? "Mode terang" : "Mode gelap"}
        </button>
      </header>

      <main>
        {halaman.map((Komponen, index) => (
          <Komponen key={index} />
        ))}
      </main>

      <PanduanSuara />
    </div>
  );
}

export default App;
