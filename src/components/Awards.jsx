import { useEffect, useRef } from 'react'

const Awards = () => {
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

    const elements = sectionRef.current?.querySelectorAll('.award-card')
    elements?.forEach((el, index) => {
      el.classList.add('animate-on-scroll')
      el.style.transitionDelay = `${index * 0.1}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const awards = [
    {
      number: '01',
      icon: 'fa-trophy',
      title: 'Best Entrepreneur Award',
      presented: 'Presented by IAS Officer Thiru K. S. Kandasamy',
      tag: 'Entrepreneurship'
    },
    {
      number: '02',
      icon: 'fa-microphone-lines',
      title: 'Best Speaker Award',
      presented: 'Jawaharlal Nehru Stadium \u2014 Motivational Address to 10,000 Students',
      tag: 'Public Speaking'
    },
    {
      number: '03',
      icon: 'fa-handshake-angle',
      title: 'Best Traffic Serviced Person Award',
      presented: 'Conferred by IPS Officer Mr. Sandeep Rathore',
      tag: 'Community Service'
    },
    {
      number: '04',
      icon: 'fa-microchip',
      title: 'DST\u2013NIDHI PRAYAS Recognition',
      presented: 'Government of India \u2014 \u20B915 Lakhs for Medical Diagnostic Innovation',
      tag: 'Innovation'
    }
  ]

  return (
    <section id="awards" className="awards">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Recognitions</span>
          <h2 className="section-title">Honored for excellence.</h2>
        </div>
        <div className="awards-grid" ref={sectionRef}>
          {awards.map((award, index) => (
            <div key={index} className="award-card">
              <div className="card-shine"></div>
              <div className="award-header">
                <div className="award-icon-box">
                  <i className={`fas ${award.icon}`}></i>
                </div>
                <span className="award-tag">{award.tag}</span>
              </div>
              <div className="award-content">
                <h4>{award.title}</h4>
                <p className="award-presented">{award.presented}</p>
              </div>
              <div className="award-footer">
                <span className="award-number">#{award.number}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Awards
