import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Projects from './Components/Projects/Projects'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Services from './Components/Services/Services'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="containerprojects">
        <Title subtitle="Project Domains" title="Streams of Projects" />
        <Projects />
        
        <Title subtitle="Academic Support" title="Our Core Services" />
        <Services />
        
        <About />
        
        <Contact />
      </div>
      <Footer />
    </div>
  )
}

export default App
