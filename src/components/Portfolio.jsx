const PROJECTS = [
  {
    size: 'large',
    gradient: 'linear-gradient(135deg, #1e1b4b, #312e81, #6366f1)',
    accent: '#6366f1',
    category: 'E-Commerce Platform',
    title: 'LuxeCart — Premium Shopping Experience',
    desc: 'Full-stack e-commerce platform with AI-powered recommendations and seamless checkout flow.',
    tech: ['Next.js', 'Stripe', 'AI/ML'],
    mockup: 'ecommerce',
  },
  {
    size: 'regular',
    gradient: 'linear-gradient(135deg, #3b0764, #6b21a8, #a855f7)',
    accent: '#a855f7',
    category: 'SaaS Dashboard',
    title: 'MetricFlow Analytics',
    desc: 'Real-time analytics dashboard with custom reporting engine.',
    tech: ['React', 'D3.js', 'Node.js'],
    mockup: 'dashboard',
  },
  {
    size: 'regular',
    gradient: 'linear-gradient(135deg, #500724, #9d174d, #ec4899)',
    accent: '#ec4899',
    category: 'Mobile App',
    title: 'FitPulse Health Tracker',
    desc: 'Cross-platform fitness app with real-time health monitoring.',
    tech: ['React Native', 'Firebase'],
    mockup: 'mobile',
  },
  {
    size: 'regular',
    gradient: 'linear-gradient(135deg, #083344, #155e75, #06b6d4)',
    accent: '#06b6d4',
    category: 'Corporate Website',
    title: 'FinVest Capital Redesign',
    desc: 'Modern rebrand with Webflow CMS and SEO optimization.',
    tech: ['Webflow', 'SEO', 'Copywriting'],
    mockup: 'corporate',
  },
  {
    size: 'large',
    gradient: 'linear-gradient(135deg, #451a03, #92400e, #f59e0b)',
    accent: '#f59e0b',
    category: 'Automation',
    title: 'SmartOps — Workflow Automation Suite',
    desc: 'End-to-end business automation reducing manual operations by 75% with intelligent workflow orchestration.',
    tech: ['n8n', 'Python', 'REST APIs', 'AI Agents'],
    mockup: 'automation',
  },
]

function MockupContent({ type }) {
  switch (type) {
    case 'ecommerce':
      return (
        <div className="mockup-content">
          <div className="mockup-nav"></div>
          <div className="mockup-hero-block"></div>
          <div className="mockup-grid-blocks"><div></div><div></div><div></div></div>
        </div>
      )
    case 'dashboard':
      return (
        <div className="mockup-content mockup-dashboard">
          <div className="mockup-sidebar"></div>
          <div className="mockup-main">
            <div className="mockup-chart"></div>
            <div className="mockup-cards"><div></div><div></div></div>
          </div>
        </div>
      )
    case 'mobile':
      return (
        <div className="mockup-content mockup-mobile-app">
          <div className="mockup-phone">
            <div className="mockup-phone-nav"></div>
            <div className="mockup-phone-content"><div></div><div></div><div></div></div>
            <div className="mockup-phone-tab"></div>
          </div>
        </div>
      )
    case 'corporate':
      return (
        <div className="mockup-content">
          <div className="mockup-hero-block" style={{ height: '40%' }}></div>
          <div className="mockup-text-lines"><div></div><div></div><div style={{ width: '60%' }}></div></div>
        </div>
      )
    case 'automation':
      return (
        <div className="mockup-content mockup-automation">
          <div className="mockup-flow-nodes">
            <div className="flow-node"></div>
            <div className="flow-line"></div>
            <div className="flow-node"></div>
            <div className="flow-line"></div>
            <div className="flow-node"></div>
            <div className="flow-line"></div>
            <div className="flow-node"></div>
          </div>
        </div>
      )
    default:
      return null
  }
}

export default function Portfolio() {
  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal-up">Our Work</span>
          <h2 className="section-title reveal-up" style={{ '--delay': '0.1s' }}>
            Projects that <span className="gradient-text">speak volumes</span>
          </h2>
          <p className="section-subtitle reveal-up" style={{ '--delay': '0.2s' }}>
            A glimpse of the digital experiences we've crafted for our clients.
          </p>
        </div>

        <div className="portfolio-grid">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className={`portfolio-item ${project.size === 'large' ? 'portfolio-large' : ''} reveal-up`}
              style={{ '--delay': `${(i + 1) * 0.1}s` }}
            >
              <div className="portfolio-item-inner" style={{ '--accent': project.accent }}>
                <div className="portfolio-image" style={{ background: project.gradient }}>
                  <div className="portfolio-mockup">
                    <div className="mockup-browser">
                      <div className="mockup-dots"><span></span><span></span><span></span></div>
                      <MockupContent type={project.mockup} />
                    </div>
                  </div>
                </div>
                <div className="portfolio-info">
                  <span className="portfolio-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="portfolio-tech">
                    {project.tech.map((t, j) => <span key={j}>{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
