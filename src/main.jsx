
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Congrats1 from './pages/Congrats1.jsx'
import Quiz1 from './pages/Quiz1.jsx'
import Gift1 from './pages/Gift1.jsx'
import Congrats2 from './pages/Congrats2.jsx'
import Quiz2 from './pages/Quiz2.jsx'
import Gift2 from './pages/Gift2.jsx'

import './style.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Congrats1" element={<Congrats1 />} />
        <Route path="/Quiz1" element={<Quiz1 />} />
        <Route path="/Gift1" element={<Gift1 />} />
        <Route path="/Congrats2" element={<Congrats2 />} />
        <Route path="/Quiz2" element={<Quiz2 />} />
        <Route path="/Gift2" element={<Gift2 />} />
      </Routes>
    </HashRouter>
  )
}

createRoot(document.getElementById('app')).render(<App />)
