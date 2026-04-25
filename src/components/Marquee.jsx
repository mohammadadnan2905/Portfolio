const ITEMS = [
  'Web Development', 'No-Code Solutions', 'SEO Optimization',
  'Automation Workflows', 'Social Media', 'Ads Management',
  'Performance Reports', 'Software Solutions'
]

export default function Marquee() {
  // Duplicate for seamless loop
  const allItems = [...ITEMS, ...ITEMS]

  return (
    <section className="marquee-section">
      <div className="marquee-track">
        <div className="marquee-content">
          {allItems.map((item, i) => (
            <span key={i}>
              <span className="marquee-item">{item}</span>
              <span className="marquee-dot"> ◆ </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
