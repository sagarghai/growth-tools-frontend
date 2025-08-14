import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { HomePage } from './pages/HomePage'
import { WhatsAppMockupPage } from './pages/WhatsAppMockupPage'  
import { SlideshowGeneratorPage } from './pages/SlideshowGeneratorPage'
import './styles/App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/whatsapp-mockup" element={<WhatsAppMockupPage />} />
            <Route path="/slideshow-generator" element={<SlideshowGeneratorPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App