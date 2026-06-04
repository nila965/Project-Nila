import React from 'react'
import './About.css'

import play_icon from '../../assets/play-icon.png'

const About = () => {
  return (
    <section className='about-section' id="about">
      <div className='about-container'>
        <div className='about-left'>
          <div className='about-image-card'>
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80" alt="About Us" className='about-image' />
            <div className='play-icon-pulse-wrapper'>
              <div className='pulse-ring ring-1'></div>
              <div className='pulse-ring ring-2'></div>
              <img src={play_icon} alt="Play Video" className='play-icon' />
            </div>
          </div>
        </div>
        
        <div className='about-right'>
          <span className="about-subtitle">About Nila Innovation</span>
          <h2 className="about-title">Transforming Student Ideas into <span className="gradient-text">Innovative</span> Projects</h2>
          <p className="about-para">Nila Innovation is a leading platform dedicated to helping engineering and technology students successfully complete academic projects with hands-on learning.</p>
          <p className="about-para">With over 100+ successful project setups spanning 50+ technology domains, we provide customized development, reports support, and complete technical mentoring.</p>
          <p className="about-para">We bridge the gap between classroom theory and real-world application, delivering impactful solutions aligned with current industry trends.</p>
        </div>
      </div>
    </section>
  )
}

export default About
