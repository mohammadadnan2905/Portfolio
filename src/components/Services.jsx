const SERVICES = [
  {
    number: '01',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    title: 'Custom Website Development',
    desc: 'Hand-crafted, pixel-perfect websites built with modern frameworks. Responsive, fast, and designed to convert visitors into customers.',
    tags: ['React / Next.js', 'Responsive Design', 'CMS Integration'],
  },
  {
    number: '02',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zm12 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>,
    title: 'No-Code Websites',
    desc: 'Beautiful, functional websites built on Webflow, Framer, or WordPress—perfect for fast launches with full creative control and easy updates.',
    tags: ['Webflow', 'Framer', 'WordPress'],
  },
  {
    number: '03',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zm-4 0a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    title: 'SEO Optimization',
    desc: 'Data-driven SEO strategies that boost your rankings, increase organic traffic, and put you ahead of competitors on search engines.',
    tags: ['Technical SEO', 'Content Strategy', 'Link Building'],
  },
  {
    number: '04',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
    title: 'Automation Workflows',
    desc: 'Eliminate repetitive tasks with smart automation. We build custom workflows using Zapier, Make, n8n, and Python bots to save you time and money.',
    tags: ['Zapier / Make', 'Custom Bots', 'API Integration'],
  },
  {
    number: '05',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>,
    title: 'Social Media Management',
    desc: 'Strategic content creation, scheduling, and community management across all platforms. We grow your brand presence and engagement organically.',
    tags: ['Content Creation', 'Community Mgmt', 'Growth Strategy'],
  },
  {
    number: '06',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>,
    title: 'Ads & Performance',
    desc: 'ROI-driven ad campaigns on Google, Meta, and LinkedIn. Monthly performance reports with actionable insights to maximize your marketing spend.',
    tags: ['Google & Meta Ads', 'Monthly Reports', 'ROI Tracking'],
  },
]

const FEATURED = {
  number: '07',
  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  title: 'Software Development',
  desc: 'Full-cycle software engineering — from MVPs and SaaS platforms to enterprise-grade applications. We architect, build, and ship software that scales.',
  tags: ['SaaS / MVP', 'Full Stack', 'Cloud Native', 'AI Integration'],
}

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal-up">Our Services</span>
          <h2 className="section-title reveal-up" style={{ '--delay': '0.1s' }}>
            Everything you need to <span className="gradient-text">dominate digital</span>
          </h2>
          <p className="section-subtitle reveal-up" style={{ '--delay': '0.2s' }}>
            We offer end-to-end digital solutions that cover every touchpoint in your online journey.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="service-card reveal-up"
              style={{ '--delay': `${((i % 3) + 1) * 0.1}s` }}
            >
              <div className="service-card-glow"></div>
              <div className="service-number">{service.number}</div>
              <div className="service-icon-wrap">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul className="service-tags">
                {service.tags.map((tag, j) => (
                  <li key={j}>{tag}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* Featured - Software Development */}
          <div className="service-card service-card-featured reveal-up" style={{ '--delay': '0.15s' }}>
            <div className="service-card-glow"></div>
            <div className="service-featured-badge">⭐ Our Specialty</div>
            <div className="service-number">{FEATURED.number}</div>
            <div className="service-icon-wrap">{FEATURED.icon}</div>
            <h3>{FEATURED.title}</h3>
            <p>{FEATURED.desc}</p>
            <ul className="service-tags">
              {FEATURED.tags.map((tag, j) => (
                <li key={j}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}



