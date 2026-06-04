import React from 'react'
import './Projects.css'

const Projects = () => {
  const streams = [
    {
      id: 'ece',
      title: 'ECE Projects',
      image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=600&q=80',
      badge: 'Electronics & Hardware',
      tags: ['Robotics', 'Embedded Systems', 'VLSI', 'Signal Processing'],
      description: 'Advanced robotics, microcontroller integration, and smart hardware design.'
    },
    {
      id: 'cs',
      title: 'CSE Projects',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
      badge: 'Software & Networks',
      tags: ['Web Tech', 'Cloud Dev', 'Cyber Security', 'Blockchain'],
      description: 'Web development, secure software architectures, and cloud networking.'
    },
    {
      id: 'eee',
      title: 'EEE Projects',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80',
      badge: 'Electrical & Automation',
      tags: ['Electric Vehicles', 'Power Electronics', 'Smart Grids'],
      description: 'Electric vehicles, renewable energy systems, and smart grid automation.'
    },
    {
      id: 'ai',
      title: 'AI Projects',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
      badge: 'Intelligent Systems',
      tags: ['Machine Learning', 'Computer Vision', 'Generative AI', 'NLP'],
      description: 'Machine learning models, computer vision, and neural network applications.'
    },
    {
      id: 'iot',
      title: 'IoT Projects',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
      badge: 'Connected Systems',
      tags: ['Smart Agriculture', 'Smart Home', 'Industrial IoT', 'Sensors'],
      description: 'Connected smart devices, sensor telemetry, and automation systems.'
    },
    {
      id: 'game',
      title: 'Game Projects',
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80',
      badge: 'Interactive Media',
      tags: ['Unity 3D', 'Unreal Engine', 'AR/VR Simulation', '3D Graphics'],
      description: '3D game development, simulations, and interactive virtual realities.'
    }
  ];

  return (
    <section className='projects-section' id="projects">
      <div className="projects-grid">
        {streams.map((stream) => (
          <div className="project-card" key={stream.id}>
            <div className="project-image-wrapper">
              <img src={stream.image} alt={stream.title} className="project-img" />
              <div className="project-overlay-gradient"></div>
              <span className="project-badge">{stream.badge}</span>
            </div>
            
            <div className="project-content">
              <h3 className="project-title">{stream.title}</h3>
              <p className="project-desc">{stream.description}</p>
              
              <div className="project-tags">
                {stream.tags.map((tag, i) => (
                  <span key={i} className="project-tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects