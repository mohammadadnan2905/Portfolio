export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-tag reveal-left">About Us</span>
            <h2 className="section-title reveal-left" style={{ '--delay': '0.1s' }}>
              We're a team of <span className="gradient-text">digital craftsmen</span> obsessed with results
            </h2>
            <p className="section-desc reveal-left" style={{ '--delay': '0.2s' }}>
              NexaByte Solutions is a full-service technology company built on the idea that every business—no matter the size—deserves premium digital experiences. We blend creativity with engineering to deliver websites, software, and marketing solutions that don't just look beautiful; they convert, scale, and outperform.
            </p>
            <p className="section-desc reveal-left" style={{ '--delay': '0.25s' }}>
              Our specialty lies in <strong>website and software development</strong>, but our capabilities span the entire digital spectrum—from SEO mastery and automation workflows to social media management and comprehensive performance analytics.
            </p>
            <div className="about-features reveal-left" style={{ '--delay': '0.3s' }}>
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  ),
                  title: 'Innovation First',
                  desc: 'We leverage cutting-edge tools and frameworks to build future-proof solutions.'
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: 'Speed & Performance',
                  desc: 'Every millisecond matters. We optimize for blazing-fast load times and SEO.'
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  title: 'Reliability & Trust',
                  desc: '98% client satisfaction rate. We build relationships, not just products.'
                }
              ].map((feature, i) => (
                <div className="about-feature" key={i}>
                  <div className="feature-icon">{feature.icon}</div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual reveal-right">
            <div className="about-image-stack">
              <div className="about-card about-card-1">
                <div className="about-card-icon">🚀</div>
                <h4>5+ Years</h4>
                <p>Industry Experience</p>
              </div>
              <div className="about-card about-card-2">
                <div className="about-card-icon">🌍</div>
                <h4>Global Reach</h4>
                <p>Clients Worldwide</p>
              </div>
              <div className="about-card about-card-3">
                <div className="about-card-icon">⚡</div>
                <h4>24/7 Support</h4>
                <p>Always Available</p>
              </div>
              <div className="about-floating-badge">
                <span className="pulse-dot"></span>
                <span>Currently accepting projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
