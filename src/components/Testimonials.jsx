import { useState, useCallback } from 'react'

const TESTIMONIALS = [
  {
    stars: 5,
    text: '"NexaByte completely transformed our digital presence. Our new website loads 3x faster; organic traffic is up 200% in six months. They\'re not just developers—they\'re strategic partners."',
    name: 'James Davidson',
    role: 'CEO, FinVest Capital',
    initials: 'JD',
    hue: 200,
  },
  {
    stars: 5,
    text: '"The automation workflows they built saved us 30+ hours per week. What used to require a team of three now runs on autopilot. Absolutely game-changing for our operations."',
    name: 'Rachel Wong',
    role: 'Operations Director, SmartOps Inc.',
    initials: 'RW',
    hue: 140,
  },
  {
    stars: 5,
    text: '"From branding to our social media strategy, NexaByte handled it all. Our engagement tripled and our ad ROI increased by 180%. The monthly reports are incredibly detailed."',
    name: 'Lisa Monroe',
    role: 'Founder, Bloom Beauty Co.',
    initials: 'LM',
    hue: 340,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index) => {
    setCurrent(index)
  }, [])

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1))

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal-up">Testimonials</span>
          <h2 className="section-title reveal-up" style={{ '--delay': '0.1s' }}>
            What our <span className="gradient-text">clients say</span>
          </h2>
        </div>

        <div className="testimonials-carousel">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">
                  {'★'.repeat(t.stars)}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ '--hue': t.hue }}>
                    {t.initials}
                  </div>
                  <div>
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonial-nav">
            <button className="testimonial-btn" onClick={prev} aria-label="Previous testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="testimonial-dots">
              {TESTIMONIALS.map((_, i) => (
                <span
                  key={i}
                  className={`dot ${i === current ? 'active' : ''}`}
                  onClick={() => goTo(i)}
                ></span>
              ))}
            </div>
            <button className="testimonial-btn" onClick={next} aria-label="Next testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
