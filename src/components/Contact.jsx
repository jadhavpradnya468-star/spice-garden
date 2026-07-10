import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sent

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    // No backend/database — forward straight to WhatsApp as a simple, working alternative.
    const text = `New enquiry from Spice Garden website%0AName: ${encodeURIComponent(form.name)}%0AEmail: ${encodeURIComponent(form.email)}%0AMessage: ${encodeURIComponent(form.message)}`
    window.open(`https://wa.me/919999999999?text=${text}`, '_blank')

    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="py-20 md:py-28 px-6 bg-cream">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-spice uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
            Contact Us
          </h2>
          <p className="text-charcoal/60 mt-3">
            For reservations, feedback, or questions — we'd love to hear from you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 md:p-10 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-charcoal/70 mb-2">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Ananya Rao"
                className="w-full px-4 py-3 rounded-lg border border-charcoal/15 focus:border-spice outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-charcoal/70 mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-charcoal/15 focus:border-spice outline-none transition-colors"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-charcoal/70 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your reservation or query..."
              className="w-full px-4 py-3 rounded-lg border border-charcoal/15 focus:border-spice outline-none transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full md:w-auto bg-spice hover:bg-brick transition-colors text-cream px-8 py-3 rounded-full font-semibold"
          >
            Send Message
          </button>
          {status === 'sent' && (
            <p className="text-herb text-sm font-medium">
              Opening WhatsApp with your message — thanks for reaching out!
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
