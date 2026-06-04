import React from 'react'
import './Hero.css'
import darkArrow from '../../assets/dark-arrow.png';

const Hero = () => {
  return (
    <section className='hero' id="home">
      <div className="hero-overlay"></div>
      <div className="hero-text container">
        <h1>Build the <span className="gradient-text">Future</span>, One Project at a Time</h1>

        <p>
            Explore hands-on Engineering, AI, IoT, and Robotics projects designed
            for student academic success.
        </p>

        <a href="#projects" className="hero-cta">
          <button className="btn">
              Explore Projects <img src={darkArrow} alt="Arrow" className="dark-arrow"/>
          </button>
        </a>
      </div>
    </section>
  )
}

export default Hero
