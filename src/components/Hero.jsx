import { useEffect, useRef } from 'react'

function CountUpNumber({ target, suffix }) {
  const numberRef = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = numberRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          let current = 0
          const duration = 2000
          const increment = target / (duration / 16)
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              current = target
              clearInterval(timer)
            }
            el.textContent = Math.floor(current)
          }, 16)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <>
      <span className="stat-number" ref={numberRef}>0</span>
      <span className="stat-suffix">{suffix}</span>
    </>
  )
}

export default function Hero() {
  const handleClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-shapes">
        <div className="hero-shape shape-1"></div>
        <div className="hero-shape shape-2"></div>
        <div className="hero-shape shape-3"></div>
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        <div className="hero-orb orb-3"></div>
      </div>

      <div className="hero-content">
        <div className="hero-badge reveal-up">
          <span className="badge-dot"></span>
          <span>We Build Digital Futures</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line reveal-up" style={{ '--delay': '0.1s' }}>We Craft</span>
          <span className="hero-title-line reveal-up gradient-text" style={{ '--delay': '0.2s' }}>Digital Experiences</span>
          <span className="hero-title-line reveal-up" style={{ '--delay': '0.3s' }}>That Perform</span>
        </h1>

        <p className="hero-subtitle reveal-up" style={{ '--delay': '0.4s' }}>
          From stunning websites to intelligent automation — we're your full-stack digital partner. 
          We design, develop, optimize, and grow your online presence with cutting-edge technology.
        </p>

        <div className="hero-actions reveal-up" style={{ '--delay': '0.5s' }}>
          <a href="#services" className="btn btn-primary" onClick={(e) => handleClick(e, '#services')}>
            <span>Explore Services</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#portfolio" className="btn btn-outline" onClick={(e) => handleClick(e, '#portfolio')}>
            <span>View Our Work</span>
          </a>
        </div>

        <div className="hero-stats reveal-up" style={{ '--delay': '0.6s' }}>
          <div className="hero-stat">
            <CountUpNumber target={150} suffix="+" />
            <span className="stat-label">Projects Delivered</span>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <CountUpNumber target={98} suffix="%" />
            <span className="stat-label">Client Satisfaction</span>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <CountUpNumber target={50} suffix="+" />
            <span className="stat-label">Active Clients</span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
