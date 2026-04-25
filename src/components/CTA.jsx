export default function CTA() {
  const handleClick = (e) => {
    e.preventDefault()
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section cta-section">
      <div className="cta-bg-effects">
        <div className="cta-orb cta-orb-1"></div>
        <div className="cta-orb cta-orb-2"></div>
        <div className="cta-grid-overlay"></div>
      </div>
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title reveal-up">
            Ready to build something <span className="gradient-text">extraordinary</span>?
          </h2>
          <p className="cta-desc reveal-up" style={{ '--delay': '0.1s' }}>
            Let's transform your ideas into powerful digital solutions. Book a free strategy call and see how NexaByte can elevate your business.
          </p>
          <div className="cta-actions reveal-up" style={{ '--delay': '0.2s' }}>
            <a href="#contact" className="btn btn-primary btn-large" onClick={handleClick}>
              <span>Book Free Consultation</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
