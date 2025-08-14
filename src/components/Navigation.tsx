import { Link, useLocation } from 'react-router-dom'

export const Navigation = () => {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <h1>Growth Tools</h1>
      </div>
      <div className="nav-links">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
        >
          Home
        </Link>
        <Link 
          to="/whatsapp-mockup" 
          className={location.pathname === '/whatsapp-mockup' ? 'nav-link active' : 'nav-link'}
        >
          WhatsApp Mockup
        </Link>
        <Link 
          to="/slideshow-generator" 
          className={location.pathname === '/slideshow-generator' ? 'nav-link active' : 'nav-link'}
        >
          Slideshow Generator
        </Link>
      </div>
    </nav>
  )
}