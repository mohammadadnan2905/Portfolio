import { LogoSVG } from './Navbar'

const SERVICE_LINKS = [
  'Web Development', 'No-Code Sites', 'SEO Optimization',
  'Automation', 'Social Media', 'Software Dev'
]

const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const SOCIAL_LINKS = ['LinkedIn', 'Twitter / X', 'Instagram', 'Dribbble', 'GitHub']

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#hero" className="nav-logo" onClick={(e) => handleClick(e, '#hero')}>
              <div className="logo-icon">
                <LogoSVG id="footerLogoGrad" />
              </div>
              <span className="logo-text">NexaByte</span>
            </a>
            <p>Your full-service digital partner. We build, optimize, and grow.</p>
          </div>

          <div className="footer-links-group">
            <h4>Services</h4>
            {SERVICE_LINKS.map((link, i) => (
              <a key={i} href="#services" onClick={(e) => handleClick(e, '#services')}>
                {link}
              </a>
            ))}
          </div>

          <div className="footer-links-group">
            <h4>Company</h4>
            {COMPANY_LINKS.map((link, i) => (
              <a key={i} href={link.href} onClick={(e) => handleClick(e, link.href)}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer-links-group">
            <h4>Connect</h4>
            {SOCIAL_LINKS.map((link, i) => (
              <a key={i} href="#">{link}</a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 NexaByte Solutions. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
