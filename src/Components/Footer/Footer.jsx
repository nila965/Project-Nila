import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-left">
          <img src={logo} alt="Nila Innovation" className="footer-logo" />
          <p className="footer-tagline">Building technical futures, one project at a time.</p>
        </div>
        
        <div className="footer-center">
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-right">
          <p className="footer-community-title">Join Our Community</p>
          <div className="footer-social-icons">
            <a href="https://chat.whatsapp.com/ENRaRi1L2DyGn9JsanUOjT" target="_blank" rel="noopener noreferrer" className="footer-icon whatsapp" title="WhatsApp Group">
              💬
            </a>
            <a href="https://www.youtube.com/@NilaTechz" target="_blank" rel="noopener noreferrer" className="footer-icon youtube" title="YouTube Channel">
              📺
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Nila Innovation. All academic rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
