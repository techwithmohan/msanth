import { useEffect, useRef, useState } from 'react'
import heroImage from '../assets/hero-image.png'

const stats = [
  { number: '21K+', label: 'Students Mentored' },
  { number: '300+', label: 'R&D Projects' },
  { number: '\u20B925L', label: 'Govt. Funding' },
  { number: '10+', label: 'Years as STEM Trainer' },
  { number: '5+', label: 'Years in R&D' },
  { number: '4+', label: 'Years in Software Dev' },
  { number: '200+', label: 'Events Hosted' },
  { number: '10K+', label: 'People Inspired' }
]

const roleTags = [
  'Entrepreneur',
  'CEO - EngineeringMonk',
  'COO - Vlog Innovations',
  'STEM Trainer - 10+ Yrs',
  'Public Speaker',
  'DST-NIDHI PRAYAS Recipient'
]

const parseStatNumber = (value) => {
  const sanitizedValue = value.replace(/[^0-9.]/g, '')
  const numericValue = Number.parseFloat(sanitizedValue)

  if (value.includes('K')) {
    return numericValue * 1000
  }

  if (value.includes('L')) {
    return numericValue * 100000
  }

  return numericValue
}

const formatStatNumber = (value, template) => {
  const roundedValue = Math.round(value)

  if (template.includes('K')) {
    return `${Math.round(roundedValue / 1000)}K+`
  }

  if (template.includes('L')) {
    return `\u20B9${Math.round(roundedValue / 100000)}L`
  }

  if (template.includes('+')) {
    return `${roundedValue}+`
  }

  return `${roundedValue}`
}

const Hero = () => {
  const statsRef = useRef(null)
  const animationFrameRefs = useRef([])
  const hasAnimatedRef = useRef(false)
  const [animatedStats, setAnimatedStats] = useState(() => stats.map(() => '0'))

  useEffect(() => {
    const animateStats = () => {
      const duration = 1800

      stats.forEach((stat, index) => {
        const targetValue = parseStatNumber(stat.number)
        const startTime = performance.now()

        const updateValue = (currentTime) => {
          const elapsed = currentTime - startTime
          const progress = Math.min(elapsed / duration, 1)
          const easedProgress = 1 - Math.pow(1 - progress, 3)
          const nextValue = targetValue * easedProgress

          setAnimatedStats((previousValues) => {
            const nextValues = [...previousValues]
            nextValues[index] = formatStatNumber(nextValue, stat.number)
            return nextValues
          })

          if (progress < 1) {
            animationFrameRefs.current[index] = requestAnimationFrame(updateValue)
          }
        }

        animationFrameRefs.current[index] = requestAnimationFrame(updateValue)
      })
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!hasAnimatedRef.current) {
            hasAnimatedRef.current = true
            animateStats()
          }

          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.5 })

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => {
      observer.disconnect()
      animationFrameRefs.current.forEach((frameId) => cancelAnimationFrame(frameId))
    }
  }, [])

  const scrollToSection = (sectionId) => {
    const targetElement = document.getElementById(sectionId)

    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 70
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">Engineer - Entrepreneur - Educator</div>
          <h1 className="hero-title">
            <span className="hero-initial">M</span><span className="hero-dot">.</span><span className="hero-name">Santhosh</span>
          </h1>
          <div className="hero-roles">
            {roleTags.map((tag, index) => (
              <span key={index} className="role-tag">{tag}</span>
            ))}
          </div>
          <p className="hero-description">
            At 27, a multi-disciplinary innovator with roots in electrical engineering, applied electronics, and human resource management, bridging academia, technology, and real-world impact across 21,000+ students and 300+ R&D projects.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('achievements')}>
              View Achievements
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </button>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-container">
            <img src={heroImage} alt="M. Santhosh" className="hero-image" />
            <div className="hero-image-glow"></div>
          </div>
        </div>
      </div>
      <div className="hero-stats" ref={statsRef}>
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <span className="stat-number">{animatedStats[index]}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="scroll-indicator" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="mouse-wheel">
          <div className="dot"></div>
        </div>
        <span className="scroll-text">Scroll to explore</span>
      </div>
    </section>
  )
}

export default Hero
