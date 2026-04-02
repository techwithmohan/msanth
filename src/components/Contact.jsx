import { useEffect, useRef, useState } from 'react'

const Contact = () => {
  const sectionRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  const [expandedContacts, setExpandedContacts] = useState(false)

  useEffect(() => {
    const updateView = () => {
      setIsMobile(window.innerWidth <= 1024)
    }

    updateView()
    window.addEventListener('resize', updateView)

    return () => window.removeEventListener('resize', updateView)
  }, [])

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

    const elements = sectionRef.current?.querySelectorAll('.contact-item')
    elements?.forEach((el, index) => {
      el.classList.add('animate-on-scroll')
      el.style.transitionDelay = `${index * 0.1}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const contactLinks = [
    {
      icon: 'fa-envelope',
      label: 'growwithsanthosh@gmail.com',
      href: 'mailto:growwithsanthosh@gmail.com'
    },
    {
      icon: 'fa-globe',
      label: '+91 8190055290',
      href: 'tel:+918190055290'
    },
    {
      icon: 'fab fa-linkedin-in',
      label: 'LinkedIn — M. Santhosh',
      href: 'https://www.linkedin.com/in/santhosh-m-5997241b7?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      target: '_blank'
    },
    {
      icon: 'fab fa-youtube',
      label: 'GrowWithSanthosh — YouTube',
      href: 'https://youtube.com/@engineeringmonk4169?si=jIyzV8KYhIO1o3ka',
      target: '_blank'
    }
  ]

  const visibleLinks = isMobile && !expandedContacts ? contactLinks.slice(0, 2) : contactLinks
  const canExpand = isMobile && contactLinks.length > 2

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Let's Connect</span>
          <h2 className="section-title">Start a conversation.</h2>
          <p className="contact-description">
            Whether you're looking for a speaker, a mentor, a collaborator, or simply want to connect — I'm always open to meaningful conversations. Reach out and let's create something impactful together.
          </p>
          <p className="contact-responsive-note">Current view: {isMobile ? 'Mobile' : 'Desktop'}</p>
        </div>
        <div className="contact-content">
          <div className="contact-platform-card">
            <div className="platform-icon">
              <i className="fas fa-layer-group"></i>
            </div>
            <div className="platform-info">
              <h3>Primary Platform</h3>
              <h4>GrowWithSanthosh</h4>
              <p>Fostering <span>Business Innovation</span> through a <span>Growth Mindset</span>. Bridging the gap between theory and real-world execution.</p>
              <div className="platform-stats">
              <div className="p-stat"><strong>21K+</strong> <span>Students</span></div>
              <div className="p-stat"><strong>300+</strong> <span>Projects</span></div>
              </div>
            </div>
          </div>
          <div className="contact-links" ref={sectionRef}>
            {visibleLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="contact-card"
                target={link.target}
                rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
              >
                <div className="contact-icon-box">
                  <i className={`fas ${link.icon}`}></i>
                </div>
                <div className="contact-info">
                  <span className="contact-label">{link.label}</span>
                  <span className="contact-action">Reach out <i className="fas fa-arrow-right"></i></span>
                </div>
              </a>
            ))}
          </div>
          {canExpand && (
            <div className="contact-show-more">
              <button
                type="button"
                className="contact-show-more-btn"
                onClick={() => setExpandedContacts(!expandedContacts)}
              >
                {expandedContacts ? 'Show less' : `Show all ${contactLinks.length} contacts`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
