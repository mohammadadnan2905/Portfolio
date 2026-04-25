import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '', email: '', service: '', message: ''
  })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-tag reveal-left">Get in Touch</span>
            <h2 className="section-title reveal-left" style={{ '--delay': '0.1s' }}>
              Let's start your <span className="gradient-text">next project</span>
            </h2>
            <p className="section-desc reveal-left" style={{ '--delay': '0.2s' }}>
              Whether you need a website, an app, or a full digital strategy—we'd love to hear about it. Fill out the form and we'll get back to you within 24 hours.
            </p>

            <div className="contact-details reveal-left" style={{ '--delay': '0.3s' }}>
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:hello@nexabyte.com">hello@nexabyte.com</a>
                </div>
              </div>
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+1234567890">+1 (234) 567-890</a>
                </div>
              </div>
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4>Location</h4>
                  <span>Available Worldwide — Remote First</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap reveal-right" style={{ '--delay': '0.2s' }}>
            {submitted ? (
              <div className="form-success">
                <div className="form-success-icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    id="contactName"
                    name="name"
                    required
                    placeholder=" "
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <label htmlFor="contactName">Your Name</label>
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    required
                    placeholder=" "
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <label htmlFor="contactEmail">Email Address</label>
                </div>
                <div className="form-group">
                  <select
                    id="contactService"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select a Service</option>
                    <option value="web-development">Custom Website Development</option>
                    <option value="no-code">No-Code Website</option>
                    <option value="seo">SEO Optimization</option>
                    <option value="automation">Automation Workflows</option>
                    <option value="social-media">Social Media Management</option>
                    <option value="ads">Ads & Performance Reports</option>
                    <option value="software">Software Development</option>
                    <option value="other">Other / Multiple Services</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea
                    id="contactMessage"
                    name="message"
                    rows="4"
                    required
                    placeholder=" "
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                  <label htmlFor="contactMessage">Tell us about your project</label>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  <span>Send Message</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
