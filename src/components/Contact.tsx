import { useState } from 'react'
import { motion } from 'framer-motion'
import { contactInfo } from '../data/portfolio'

const contactItems = [
  {
    icon: '📧',
    label: 'Email',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: '📱',
    label: 'Phone',
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'adarsh-kumar-608832213',
    href: contactInfo.linkedin,
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'tripathi-adarsh',
    href: contactInfo.github,
  },
  {
    icon: '🏢',
    label: 'Naukri',
    value: 'View Profile',
    href: contactInfo.naukri,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = `Hi Adarsh! 👋\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    const waUrl = `https://wa.me/919305173548?text=${encodeURIComponent(text)}`
    window.open(waUrl, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const inputClass =
    'w-full bg-white/[0.03] border border-white/10 focus:border-indigo-500 text-white placeholder-gray-600 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200'

  return (
    <section id="contact" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Contact Me</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Open to full-time roles and freelance projects. Let's build something great together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">

          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-white mb-2">Let's work together</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Currently open to new opportunities. Whether it's a full-time role or a freelance project — reach out anytime.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/30 hover:bg-white/[0.06] transition-all duration-200 group"
                >
                  <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-base flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500">{item.label}</div>
                    <div className="text-gray-200 text-sm font-medium truncate group-hover:text-indigo-300 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Open for locations */}
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5">
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3">📍 Open for opportunities in</p>
              <div className="flex flex-wrap gap-2">
                {contactInfo.openFor.map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded-full font-medium"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              className={inputClass}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              className={inputClass}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              rows={6}
              className={`${inputClass} resize-none`}
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                submitted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-500/25'
              }`}
            >
              {submitted ? '✓ Message Sent!' : 'Send Message →'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
