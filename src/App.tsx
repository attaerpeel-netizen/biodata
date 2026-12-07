import './styles/global.css'
import Biodata from './componen/biodata'
import Portofolio from './componen/portofolio'
import Hobi from './componen/hobi'
import aboutMe from './componen/aboutme'
import AboutMe from './componen/aboutme'


function App() {
  return (
    <main className="page">
      <Biodata />
      <AboutMe />
      <Portofolio />
      <Hobi />
    </main>
  )
}

export default App
