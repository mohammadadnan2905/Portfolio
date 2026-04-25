import { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { href: '#hero', label: 'Home', section: 'hero' },
  { href: '#about', label: 'About', section: 'about' },
  { href: '#services', label: 'Services', section: 'services' },
  { href: '#process', label: 'Process', section: 'process' },
  { href: '#portfolio', label: 'Work', section: 'portfolio' },
  { href: '#team', label: 'Team', section: 'team' },
  { href: '#testimonials', label: 'Testimonials', section: 'testimonials' },
  { href: '#contact', label: 'Contact', section: 'contact' },
]

function LogoSVG({ id = 'logoGrad' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" stroke={`url(#${id})`} strokeWidth="2" fill="none" />
      <path d="M20 10L30 16V26L20 32L10 26V16L20 10Z" fill={`url(#${id})`} opacity="0.3" />
      <path d="M14 18L20 14L26 18V26L20 30L14 26V18Z" fill={`url(#${id})`} />
      <defs>
        <linearGradient id={id} x1="4" y1="4" x2="36" y2="36">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export { LogoSVG }

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      // Determine active section
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.section)).filter(Boolean)
      for (let i = sections.length - 1; i >= 0; i--) {
        const rect = sections[i].getBoundingClientRect()
        if (rect.top <= 150) {
          setActiveSection(sections[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleNavClick = (e, href) => {
    e.preventDefault()
    closeMenu()
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="nav-container">
          <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
            <div className="logo-icon">
              <LogoSVG id="navLogoGrad" />
            </div>
            <span className="logo-text">NexaByte</span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.section}
                href={item.href}
                className={`nav-link ${activeSection === item.section ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, '#contact')}>
            Get Started
          </a>

          <button
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.section}
              href={item.href}
              className="mobile-link"
              style={{ '--index': i }}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
