import { useEffect, useRef } from 'react'

const STEPS = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    desc: 'We dive deep into your business, understand your market, and craft a tailored digital strategy aligned with your goals.',
  },
  {
    number: '02',
    title: 'Design & Prototype',
    desc: 'Our designers create stunning, high-fidelity mockups and interactive prototypes for your approval before any code is written.',
  },
  {
    number: '03',
    title: 'Build & Develop',
    desc: 'Our engineers bring designs to life with clean, scalable code. Regular demos keep you in the loop at every milestone.',
  },
  {
    number: '04',
    title: 'Launch & Grow',
    desc: 'We handle deployment, SEO setup, and performance monitoring. Post-launch, we provide ongoing support, reports, and optimization.',
  },
]

export default function Process() {
  const lineRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('process')
      if (!section || !lineRef.current) return

      const rect = section.getBoundingClientRect()
      const sectionTop = rect.top
      const sectionHeight = rect.height
      const windowHeight = window.innerHeight

      // Progress from 0 to 1 as user scrolls through the section
      const progress = Math.max(0, Math.min(1,
        (windowHeight - sectionTop) / (sectionHeight + windowHeight * 0.3)
      ))

      lineRef.current.style.height = `${progress * 100}%`

      // Activate steps based on progress
      const steps = section.querySelectorAll('.process-step')
      steps.forEach((step, i) => {
        const stepProgress = (i + 1) / steps.length
        if (progress >= stepProgress * 0.6) {
          step.classList.add('in-view')
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal-up">Our Process</span>
          <h2 className="section-title reveal-up" style={{ '--delay': '0.1s' }}>
            How we bring your <span className="gradient-text">vision to life</span>
          </h2>
        </div>

        <div className="process-timeline">
          <div className="process-line">
            <div className="process-line-fill" ref={lineRef}></div>
          </div>

          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`process-step ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
              data-step={step.number}
            >
              <div className="process-step-marker">
                <span>{step.number}</span>
              </div>
              <div className="process-step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
