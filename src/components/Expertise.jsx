import { useEffect, useRef } from 'react'

const Expertise = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    })

    const elements = sectionRef.current?.querySelectorAll('.expertise-card')
    elements?.forEach((el, index) => {
      el.classList.add('animate-on-scroll')
      el.style.transitionDelay = `${index * 0.1}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const domains = [
    {
      title: 'Leadership & Strategy',
      icon: 'fa-rocket',
      skills: ['Entrepreneurship', 'R&D Leadership', 'HR Management', 'Mentorship']
    },
    {
      title: 'Technical & Innovation',
      icon: 'fa-microchip',
      skills: ['Medical Diagnostics', 'Deep-Tech Innovation', 'Electrical Engineering', 'Applied Electronics']
    },
    {
      title: 'Education & Impact',
      icon: 'fa-lightbulb',
      skills: ['STEM Education', 'EdTech', 'Public Speaking', 'Counseling']
    },
    {
      title: 'Research & Development',
      icon: 'fa-code',
      skills: ['Software Development', 'STEM Training', 'Product Prototyping', 'R&D Projects']
    }
  ]

  return (
    <section className="expertise" id="expertise">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Core Domains</span>
          <h2 className="section-title">Expertise across horizons.</h2>
        </div>
        <div className="expertise-grid" ref={sectionRef}>
          {domains.map((domain, index) => (
            <div key={index} className="expertise-card">
              <div className="expertise-icon">
                <i className={`fas ${domain.icon}`}></i>
              </div>
              <h3>{domain.title}</h3>
              <div className="expertise-skill-tags">
                {domain.skills.map((skill, sIndex) => (
                  <span key={sIndex} className="expertise-skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
