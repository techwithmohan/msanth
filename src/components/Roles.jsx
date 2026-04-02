import { useEffect, useRef } from 'react'

const Roles = () => {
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

    const elements = sectionRef.current?.querySelectorAll('.role-card')
    elements?.forEach((element, index) => {
      element.classList.add('animate-on-scroll')
      element.style.transitionDelay = `${index * 0.1}s`
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const roles = [
    {
      icon: 'fa-graduation-cap',
      title: 'Chief Executive Officer',
      company: 'EngineeringMonk',
      badge: 'EdTech Leadership',
      description: 'Shaping future-ready engineers through a STEM-first EdTech platform built on real-world mentorship, technical depth, and career readiness.'
    },
    {
      icon: 'fa-briefcase',
      title: 'Chief Operating Officer',
      company: 'Vlog Innovations Ltd. (LP)',
      badge: 'Operations & R&D',
      description: 'Driving operational strategy, product execution, and deep-tech R&D across software-led innovation initiatives and business growth programs.'
    },
    {
      icon: 'fa-flask-vial',
      title: 'Co-Innovator',
      company: 'Vlog Medi Tech Solutions Pvt. Ltd.',
      badge: 'Medical Innovation',
      description: 'Advancing diagnostics-focused innovation with research collaborators, translating engineering insight into healthcare solutions with real social value.'
    }
  ]

  return (
    <section id="roles" className="roles">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Current Roles</span>
          <h2 className="section-title">Leading across domains.</h2>
        </div>
        <div className="roles-grid" ref={sectionRef}>
          {roles.map((role, index) => (
            <article key={index} className="role-card">
              <div className="role-card-top">
                <div className="role-icon">
                  <i className={`fas ${role.icon}`}></i>
                </div>
                <span className="role-badge">{role.badge}</span>
              </div>
              <div className="role-copy">
                <h3>{role.title}</h3>
                <p className="role-company">{role.company}</p>
                <p className="role-description">{role.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Roles
