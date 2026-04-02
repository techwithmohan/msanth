import { useEffect, useRef } from 'react'

const About = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    })

    const elements = sectionRef.current?.querySelectorAll('.education-item, .about-highlight')
    elements?.forEach((element, index) => {
      element.classList.add('animate-on-scroll')
      element.style.transitionDelay = `${index * 0.1}s`
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const education = [
    {
      icon: 'fa-bolt',
      degree: 'B.E. - Electrical & Electronics Engineering',
      institution: 'Anna University',
      tag: 'Engineering Foundation'
    },
    {
      icon: 'fa-microchip',
      degree: 'M.E. - Applied Electronics',
      institution: 'Saveetha Engineering College',
      tag: 'Advanced Research'
    },
    {
      icon: 'fa-users',
      degree: 'MBA - Human Resource Management',
      institution: 'Loyola College',
      tag: 'Leadership & People Management'
    }
  ]

  const highlights = [
    '10+ years mentoring and training students',
    '21,000+ learners impacted across India',
    'Deep-tech, software, and leadership experience',
    'Bridging engineering, education, and entrepreneurship'
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">About Me</span>
          <h2 className="section-title">Passion meets purpose.</h2>
        </div>
        <div className="about-content" ref={sectionRef}>
          <div className="about-story">
            <div className="about-intro-card">
              <span className="about-kicker">Engineer. Builder. Mentor.</span>
              <h3>Creating real-world impact through education, innovation, and leadership.</h3>
              <p>
                Mr. M. Santhosh is an engineer, entrepreneur, educator, and public speaker who began training and mentoring students in 2016. His work blends technical depth with practical leadership, helping learners and teams turn ideas into action.
              </p>
            </div>

            <div className="about-text">
              <p>
                He leads EngineeringMonk as CEO, building an EdTech ecosystem focused on future-ready engineers, and also serves as COO of Vlog Innovations Ltd. and Co-Innovator at Vlog Medi Tech Solutions Pvt. Ltd., contributing across STEM education, R&D, and software innovation.
              </p>
              <p>
                Through GrowWithSanthosh, he shares insights on growth, mindset, business, and innovation to inspire aspiring engineers, founders, and professionals to build with clarity and confidence.
              </p>
            </div>

            <div className="about-highlights">
              {highlights.map((highlight, index) => (
                <div key={index} className="about-highlight">
                  <span className="about-highlight-dot"></span>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-education">
            <div className="about-panel-head">
              <span className="about-panel-label">Academic Journey</span>
              <h3>Education that shaped a multi-disciplinary path.</h3>
            </div>
            <div>
              {education.map((edu, index) => (
                <div key={index} className="education-item">
                  <div className="edu-icon">
                    <i className={`fas ${edu.icon}`}></i>
                  </div>
                  <div className="edu-details">
                    <h4>{edu.degree}</h4>
                    <p>{edu.institution}</p>
                    <span className="edu-tag">{edu.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
