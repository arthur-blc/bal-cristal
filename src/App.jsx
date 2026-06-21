import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import Programme from './pages/Programme'
import Billetterie from './pages/Billetterie'
import InfosPratiques from './pages/InfosPratiques'
import Confirmation from './pages/Confirmation'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/billetterie" element={<Billetterie />} />
          <Route path="/infos" element={<InfosPratiques />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App