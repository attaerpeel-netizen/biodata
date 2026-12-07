import { useState } from 'react'
import './styles/global.css'
import Biodata from './componen/biodata'
import Portofolio from './componen/portofolio'
import Hobi from './componen/hobi'
import Kontak from './componen/kontak'
import Skill from './componen/skill'
import AboutMe from './componen/aboutme'
import { biodata } from './data/biodata'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark',
  )
  const [menuOpen, setMenuOpen] = useState(false)

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem('portfolio-theme', nextTheme)
  }

  const themeButtonLabel = theme === 'dark' ? 'Mode terang' : 'Mode gelap'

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
          {menuOpen ? 'Tutup' : 'Menu'}
        </button>

        <nav
          className={menuOpen ? 'site-nav is-open' : 'site-nav'}
          id="site-navigation"
          aria-label="Navigasi utama"
        >
          <a href="#profile" onClick={() => setMenuOpen(false)}>Profile</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Tentang Saya</a>
          <a href="#skill" onClick={() => setMenuOpen(false)}>Skill</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Project</a>
          <a href="#kontak" onClick={() => setMenuOpen(false)}>Kontak</a>
        </nav>

        <button
          className="theme-switch"
          type="button"
          onClick={toggleTheme}
          aria-pressed={theme === 'dark'}
          aria-label={themeButtonLabel}
        >
          {themeButtonLabel}
        </button>
      </header>

      <main>
        <Biodata />
        <AboutMe />
        <Skill />
        <Portofolio />
        <Hobi />
        <Kontak />
      </main>
    </div>
  )
}

export default App