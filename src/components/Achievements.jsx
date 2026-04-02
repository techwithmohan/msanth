import { useEffect, useRef } from 'react'

const Achievements = () => {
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

    const elements = sectionRef.current?.querySelectorAll('.achievement-card')
    elements?.forEach((el, index) => {
      el.classList.add('animate-on-scroll')
      el.style.transitionDelay = `${index * 0.1}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const achievements = [
    {
      number: '01',
      icon: 'fa-award',
      category: 'Government Grant',
      title: 'DST\u2013NIDHI PRAYAS Recipient',
      description: 'Received a \u20B915 Lakhs Government of India grant for developing a medical diagnostic equipment in collaboration with IITDM, NIRT, and ICMR.'
    },
    {
      number: '02',
      icon: 'fa-indian-rupee-sign',
      category: 'Government Grant',
      title: 'DST\u2013NIDHI SEED Fund',
      description: 'Awarded \u20B910 Lakhs seed funding for scaling and commercialization of the medical innovation \u2014 total government backing of \u20B925 Lakhs.'
    },
    {
      number: '03',
      icon: 'fa-user-graduate',
      category: 'Education Impact',
      title: '21,000+ Students Transformed',
      description: 'Over 10 years of STEM training, mentoring over 21,000 students, bridging the gap between academic learning and real-world problem solving.'
    },
    {
      number: '04',
      icon: 'fa-microphone',
      category: 'Public Speaking',
      title: 'Best Speaker \u2013 Jawaharlal Nehru Stadium',
      description: 'Honored with the Best Speaker Award for delivering a powerful motivational address to 10,000 students at the Jawaharlal Nehru Stadium.'
    },
    {
      number: '05',
      icon: 'fa-microscope',
      category: 'Research',
      title: '300+ R&D Projects Completed',
      description: 'Successfully led and completed over 300 research and development projects across STEM, software, medical diagnostics, and deep-tech domains.'
    },
    {
      number: '06',
      icon: 'fa-users',
      category: 'Community',
      title: '200+ Events Hosted',
      description: 'Hosted over 200 events and reached 10,000+ individuals through elocution and keynote sessions as a dynamic public speaker and motivator.'
    }
  ]

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Key Milestones</span>
          <h2 className="section-title">Milestones that matter.</h2>
        </div>
        <div className="achievements-grid" ref={sectionRef}>
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="card-bg"></div>
              <div className="achievement-top">
                <div className="achievement-icon">
                  <i className={`fas ${achievement.icon}`}></i>
                </div>
                <span className="achievement-number">{achievement.number}</span>
              </div>
              <div className="achievement-content">
                <span className="achievement-category">{achievement.category}</span>
                <h4>{achievement.title}</h4>
                <p>{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
