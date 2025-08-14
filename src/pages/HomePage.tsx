import { Link } from 'react-router-dom'

export const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Welcome to Growth Tools</h1>
      <p>AI-powered content generation platform</p>
      
      <div className="tools-grid">
        <div className="tool-card">
          <h3>🎬 WhatsApp Mockup Generator</h3>
          <p>Create realistic WhatsApp chat mockups with custom conversations and export as videos.</p>
          <Link to="/whatsapp-mockup" className="tool-link">
            Get Started →
          </Link>
        </div>
        
        <div className="tool-card">
          <h3>🖼️ AI Slideshow Generator</h3>
          <p>Generate beautiful slideshow videos from text prompts using AI-powered image generation.</p>
          <Link to="/slideshow-generator" className="tool-link">
            Create Slideshow →
          </Link>
        </div>
      </div>
    </div>
  )
}