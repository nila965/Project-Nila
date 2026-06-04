import React from 'react'
import './Services.css'

const Services = () => {
  const servicesList = [
    {
      icon: '🎓',
      title: 'Final Year Projects',
      desc: 'Academic projects for Diploma, BE, BTech, ME, and MTech students.'
    },
    {
      icon: '💡',
      title: 'Mini Projects',
      desc: 'Innovative hands-on projects to boost technical skills.'
    },
    {
      icon: '📑',
      title: 'Seminar Support',
      desc: 'Guidance, reports, and presentations for academic seminars.'
    },
    {
      icon: '🛠️',
      title: 'Workshops',
      desc: 'Practical training in AI, IoT, Robotics, and Web Dev.'
    },
    {
      icon: '📚',
      title: 'Training Courses',
      desc: 'Industry-aligned courses to gain job-ready skills.'
    },
    {
      icon: '🚀',
      title: 'Hackathon Support',
      desc: 'Mentorship and prototyping for hackathon ideas.'
    },
    {
      icon: '🏆',
      title: 'Technical Events',
      desc: 'Support for symposiums, project expos, and fests.'
    },
    {
      icon: '💼',
      title: 'Virtual Internship',
      desc: 'Hands-on virtual internship programs with industry projects.'
    },
    {
      icon: '📄',
      title: 'Project Documentation & Reports',
      desc: 'IEEE format papers, abstracts, and complete reports.'
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        {servicesList.map((service, i) => (
          <div className="service-card" key={i}>
            <div className="service-icon-bg">
              <span className="service-icon">{service.icon}</span>
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-text">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services