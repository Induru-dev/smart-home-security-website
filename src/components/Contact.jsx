import { useState } from 'react'
import { useScrollRevealChildren } from '../hooks/useScrollReveal'
import { membersData } from '../data/team'

export default function Contact() {
  const containerRef = useScrollRevealChildren()

  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Placeholder — replace with Formspree or EmailJS endpoint
    setTimeout(() => setStatus('success'), 1200)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-primary">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        {/* Label */}
        <div className="fade-in-section mb-4">
          <p className="section-label">// 07 — CONTACT</p>
        </div>
        <h2 className="fade-in-section delay-100 font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          Get in Touch
        </h2>
        <p className="fade-in-section delay-200 font-sans text-text-muted text-base max-w-2xl mb-14 leading-relaxed">
          Have questions about the research? Reach out to us directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* Left — Contact info */}
          <div className="fade-in-section">
            <h3 className="font-sans font-semibold text-white text-sm mb-6">General Enquiries</h3>

            <div className="card-border rounded-lg p-5 mb-8">
              <p className="font-mono text-text-dim text-xs mb-2 uppercase tracking-wider">Project Email</p>
              <a
                href="mailto:indduru@gmail.com"
                className="font-sans text-accent-blue text-sm hover:underline no-underline transition-colors"
              >
                indduru@gmail.com
              </a>
            </div>

            <h3 className="font-sans font-semibold text-white text-sm mb-4">Research Group</h3>
            <div className="space-y-3">
              {membersData.map((member) => (
                <div key={member.id} className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <span className="font-sans text-white text-sm">{member.name}</span>
                    <span className="font-mono text-text-dim text-xs ml-2">{member.studentId}</span>
                  </div>
                  <a
                    href={`mailto:${member.email}`}
                    className="font-mono text-accent-blue/70 text-xs hover:text-accent-blue transition-colors no-underline"
                  >
                    {member.email === '#' ? 'contact@sliit.lk' : member.email}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Contact form */}
          <div className="fade-in-section delay-200">
            <div className="card-border rounded-xl p-8">
              <h3 className="font-sans font-semibold text-white text-sm mb-6">Send a Message</h3>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent-green/15 flex items-center justify-center">
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#00ff88" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-sans text-accent-green text-sm font-medium">Message sent!</p>
                  <p className="font-sans text-text-muted text-xs">We'll get back to you soon.</p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }) }}
                    className="font-mono text-xs text-accent-blue/70 hover:text-accent-blue transition-colors cursor-pointer bg-transparent border-0"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block font-mono text-xs text-text-muted mb-1.5 tracking-wide uppercase">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-text-muted mb-1.5 tracking-wide uppercase">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-text-muted mb-1.5 tracking-wide uppercase">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message..."
                      rows={5}
                      className="form-input resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-primary/40 border-t-primary rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
