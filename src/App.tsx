import './styles/global.css'
import Biodata from './componen/biodata'
import Portofolio from './componen/portofolio'
import Hobi from './componen/hobi'

function App() {
  return (
    <main className="page">
      <Biodata />
      <Portofolio />
      <Hobi />
    </main>
  )
}

export default App
