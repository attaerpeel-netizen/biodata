import { useState } from 'react'
import './styles/global.css'
import Biodata from './componen/biodata'
import Portofolio from './componen/portofolio'
import Hobi from './componen/hobi'
import Kontak from './componen/kontak'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark',
  )
  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem('portfolio-theme', nextTheme)
  }

  const themeButtonLabel = theme === 'dark' ? 'Mode terang' : 'Mode gelap'

  return (
    <main className="page" data-theme={theme}>
      <div className="theme-controls">
        <button
          className="theme-switch"
          type="button"
          onClick={toggleTheme}
          aria-pressed={theme === 'dark'}
          aria-label={themeButtonLabel}
        >
          {themeButtonLabel}
        </button>
      </div>

      <Biodata />
      <Portofolio />
      <Hobi />
      <Kontak />
    </main>
  )
}

export default App