import { useState } from 'react'
import { CONTACT_EMAIL, CONTACT_EMAILS, CONTACT_FORM_ENDPOINT } from '../config/contact'

const FACTORY_ADDRESS = 'Kumarbagh Industrial Area, West Champaran, Bihar 845438'

const EMPTY_FORM = { name: '', email: '', phone: '', company: '', message: '', website: '' }

const noticeStyle = (ok) => ({
  padding: 'var(--sp-4)',
  background: ok ? 'rgba(92, 107, 63, 0.1)' : 'rgba(180, 77, 31, 0.08)',
  border: `1px solid ${ok ? 'var(--moss)' : 'var(--rust)'}`,
  borderRadius: '8px',
  marginBottom: 'var(--sp-5)',
  color: ok ? 'var(--moss-deep)' : 'var(--rust-deep)',
  fontWeight: 500,
})

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM)
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  // A specific reason from the server (e.g. invalid email), shown instead of
  // the generic failure message.
  const [serverError, setServerError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    if (!CONTACT_FORM_ENDPOINT) {
      setStatus('error')
      return
    }

    setStatus('sending')
    setServerError('')
    try {
      // text/plain keeps this a "simple" request, so the browser sends it
      // straight to Apps Script without a CORS preflight it can't answer.
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(formData),
      })
      const result = await res.json()
      if (!result.ok) {
        if (typeof result.error === 'string') setServerError(result.error.slice(0, 200))
        throw new Error(result.error || 'Submission failed')
      }
      setStatus('sent')
      setFormData(EMPTY_FORM)
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
    }
  }

  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>Contact us for quotes, information, or to discuss your fuel needs</p>
        </div>
      </header>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <div style={{display: 'grid', gap: 'var(--sp-8)', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
            {/* Contact Information */}
            <div>
              <h3 style={{marginBottom: 'var(--sp-5)'}}>Contact Information</h3>
              
              <div style={{marginBottom: 'var(--sp-6)'}}>
                <h4 style={{marginBottom: 'var(--sp-2)'}}>Factory</h4>
                <p style={{color: 'var(--ink-soft)'}}>Kumarbagh Industrial Area<br />West Champaran, Bihar 845438</p>
              </div>

              <div style={{marginBottom: 'var(--sp-6)'}}>
                <h4 style={{marginBottom: 'var(--sp-2)'}}>Office</h4>
                <p style={{color: 'var(--ink-soft)'}}>Harsidhi<br />East Champaran, Bihar 845422</p>
              </div>

              <div style={{marginBottom: 'var(--sp-6)'}}>
                <h4 style={{marginBottom: 'var(--sp-2)'}}>Phone</h4>
                <a href="tel:+917257081803" style={{color: 'var(--rust-deep)', fontWeight: 600}}>+91 72570 81803</a>
              </div>

              <div style={{marginBottom: 'var(--sp-6)'}}>
                <h4 style={{marginBottom: 'var(--sp-2)'}}>Email</h4>
                {CONTACT_EMAILS.map((email) => (
                  <a key={email} href={`mailto:${email}`} style={{display: 'block', color: 'var(--rust-deep)', fontWeight: 600, overflowWrap: 'anywhere', marginBottom: 'var(--sp-1)'}}>{email}</a>
                ))}
              </div>

              <div style={{marginBottom: 'var(--sp-6)'}}>
                <h4 style={{marginBottom: 'var(--sp-2)'}}>Hours</h4>
                <p style={{color: 'var(--ink-soft)'}}>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 2:00 PM<br />Sunday: Closed</p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 style={{marginBottom: 'var(--sp-5)'}}>Send us a Message</h3>
              
              {status === 'sent' && (
                <div role="status" style={noticeStyle(true)}>
                  ✓ Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div role="alert" style={noticeStyle(false)}>
                  {serverError ? `${serverError} ` : "Sorry, your message couldn't be sent. "}
                  You can also email us at{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} style={{color: 'inherit'}}>{CONTACT_EMAIL}</a>{' '}
                  or call <a href="tel:+917257081803" style={{color: 'inherit'}}>+91 72570 81803</a>.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                {/* Honeypot: hidden from people, filled by spam bots, and
                    rejected by the Apps Script. */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0}}
                />
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    autoComplete="name"
                    maxLength={100}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    autoComplete="email"
                    maxLength={150}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    autoComplete="tel"
                    pattern="[0-9+\(\)\-.\s]{6,30}"
                    title="Digits, spaces and + ( ) - only"
                    maxLength={30}
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXX XXX XXXX"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    autoComplete="organization"
                    maxLength={150}
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    maxLength={3000}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your needs and we'll get back to you with a quote."
                    required
                  />
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section on-cream">
        <div className="container">
          <h2 style={{marginBottom: 'var(--sp-5)', textAlign: 'center'}}>Our Location</h2>
          {/* Keyless Google Maps embed, searched by address. To pin an exact
              spot, swap the q= value for "lat,lng". */}
          <div style={{
            width: '100%',
            height: '400px',
            background: 'var(--parchment-deep)',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--line)',
          }}>
            <iframe
              title="Gayatri Green Energy factory location on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(FACTORY_ADDRESS)}&output=embed`}
              width="100%"
              height="100%"
              style={{border: 0, display: 'block'}}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p style={{textAlign: 'center', margin: 'var(--sp-4) auto 0', color: 'var(--ink-soft)'}}>
            📍 {FACTORY_ADDRESS} ·{' '}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FACTORY_ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{color: 'var(--rust-deep)', fontWeight: 600}}
            >
              Open in Google Maps →
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
