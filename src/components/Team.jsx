const MEMBERS = [
  {
    initials: 'AR',
    name: 'Alex Reynolds',
    role: 'Founder & CEO',
    desc: 'Full-stack visionary with 10+ years of experience in building scalable tech solutions.',
    hue: 240,
    socials: [{ label: 'LinkedIn', text: 'in' }, { label: 'Twitter', text: '𝕏' }],
  },
  {
    initials: 'SP',
    name: 'Sarah Park',
    role: 'Lead Designer',
    desc: 'Creative director who transforms brand visions into stunning digital interfaces.',
    hue: 280,
    socials: [{ label: 'LinkedIn', text: 'in' }, { label: 'Dribbble', text: 'Dr' }],
  },
  {
    initials: 'MK',
    name: 'Marcus Kim',
    role: 'Lead Developer',
    desc: 'Architect of robust, high-performance applications and automation systems.',
    hue: 320,
    socials: [{ label: 'LinkedIn', text: 'in' }, { label: 'GitHub', text: 'GH' }],
  },
  {
    initials: 'EM',
    name: 'Elena Martinez',
    role: 'SEO & Marketing Lead',
    desc: 'Data-driven strategist specializing in SEO, paid ads, and conversion optimization.',
    hue: 30,
    socials: [{ label: 'LinkedIn', text: 'in' }, { label: 'Twitter', text: '𝕏' }],
  },
]

export default function Team() {
  return (
    <section className="section team-section" id="team">
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal-up">Our Team</span>
          <h2 className="section-title reveal-up" style={{ '--delay': '0.1s' }}>
            Meet the <span className="gradient-text">minds behind the magic</span>
          </h2>
          <p className="section-subtitle reveal-up" style={{ '--delay': '0.2s' }}>
            A diverse team of designers, developers, strategists, and creatives united by a passion for technology.
          </p>
        </div>

        <div className="team-grid">
          {MEMBERS.map((member, i) => (
            <div key={i} className="team-card reveal-up" style={{ '--delay': `${(i + 1) * 0.1}s` }}>
              <div className="team-avatar" style={{ '--hue': member.hue }}>
                <div className="avatar-placeholder">{member.initials}</div>
              </div>
              <h4>{member.name}</h4>
              <span className="team-role">{member.role}</span>
              <p>{member.desc}</p>
              <div className="team-socials">
                {member.socials.map((s, j) => (
                  <a key={j} href="#" aria-label={s.label}>{s.text}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
