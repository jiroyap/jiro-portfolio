import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import ArrowUpRightIcon from '../components/ArrowUpRightIcon'
import { usePortfolio } from '../context/PortfolioContext'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Contact() {
  const { personalInfo, contactEyebrow, contactSummary, contactText } = usePortfolio()
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.12, margin: '0px 0px -8% 0px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const contactLinks = [
    { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { label: 'LinkedIn', value: 'linkedin.com/in/jiro-yap-4a1244394', href: personalInfo.linkedin },
    { label: 'GitHub', value: 'github.com/jiroyap', href: personalInfo.github },
  ]

  const onChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(current => ({ ...current, [event.target.name]: event.target.value }))
  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    window.setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" ref={ref} className="contact-editorial">
      <div className="contact-editorial-inner">
        <motion.header
          className="contact-editorial-header"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.72, ease }}
        >
          <span>{contactEyebrow}</span>
          <p>{contactSummary}</p>
        </motion.header>

        <div className="contact-editorial-grid">
          <motion.div
            className="contact-editorial-intro"
            initial={{ opacity: 0, y: 34 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
            transition={{ duration: 0.78, delay: 0.1, ease }}
          >
            <h2>Let&apos;s<br /><em>connect.</em></h2>
            <p>{contactText}</p>

            <div className="contact-editorial-links">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.label === 'LinkedIn' || link.label === 'GitHub' ? '_blank' : undefined}
                  rel={link.label === 'LinkedIn' || link.label === 'GitHub' ? 'noreferrer' : undefined}
                  initial={{ opacity: 0, x: -14 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
                  transition={{ duration: 0.48, delay: 0.24 + index * 0.07, ease }}
                  data-cursor-hover
                >
                  <span>{link.label}</span>
                  <strong>{link.value}</strong>
                  <i aria-hidden="true"><ArrowUpRightIcon /></i>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="contact-editorial-form-card"
            initial={{ opacity: 0, y: 38, scale: 0.98 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 38, scale: 0.98 }}
            transition={{ duration: 0.82, delay: 0.2, ease }}
          >
            <div className="contact-editorial-form-heading">
              <span>Send a message</span>
              <b>01</b>
            </div>
            <form onSubmit={onSubmit}>
              <label>
                <span>Your name</span>
                <input required name="name" value={form.name} onChange={onChange} placeholder="How should I call you?" />
              </label>
              <label>
                <span>Email address</span>
                <input required type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
              </label>
              <label>
                <span>Your message</span>
                <textarea required name="message" value={form.message} onChange={onChange} rows={4} placeholder="Tell me about the opportunity or project." />
              </label>
              {sent ? <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="contact-editorial-success">Message ready — thank you.</motion.p> : <button type="submit" data-cursor-hover>Send message <b><ArrowUpRightIcon /></b></button>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
