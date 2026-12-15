import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ArrowUpRightIcon from '../components/ArrowUpRightIcon'
import { usePortfolio } from '../context/PortfolioContext'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]
const sectionEase: [number, number, number, number] = [0.76, 0, 0.24, 1]

export default function Contact() {
  const { personalInfo, contactEyebrow, contactSummary, contactText } = usePortfolio()
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.12, margin: '0px 0px -8% 0px' })

  const contactLinks = [
    { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { label: 'LinkedIn', value: 'linkedin.com/in/jiro-yap', href: personalInfo.linkedin },
    { label: 'GitHub', value: 'github.com/jiroyap', href: personalInfo.github },
  ]

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="contact-editorial"
      initial={{ opacity: 0, y: 42, scale: 0.985 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 42, scale: 0.985 }}
      transition={{ duration: 0.85, ease: sectionEase }}
    >
      <div className="contact-editorial-inner">

        {/* Header */}
        <motion.header
          className="contact-editorial-header"
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.72, delay: 0.1, ease }}
        >
          <div>
            <span>{contactEyebrow}</span>
            <h2>Let's<br /><em>connect.</em></h2>
          </div>
          <p>{contactSummary}</p>
        </motion.header>

        {/* Body — two columns */}
        <div className="contact-editorial-body">

          {/* Left — intro text */}
          <motion.div
            className="contact-editorial-left"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.65, delay: 0.18, ease }}
          >
            <p>{contactText}</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="contact-cta-btn"
              data-cursor-hover
            >
              Send me an email
              <ArrowUpRightIcon size="1.1em" />
            </a>
          </motion.div>

          {/* Right — contact links */}
          <div className="contact-editorial-links">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label === 'LinkedIn' || link.label === 'GitHub' ? '_blank' : undefined}
                rel={link.label === 'LinkedIn' || link.label === 'GitHub' ? 'noreferrer' : undefined}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.22 + index * 0.08, ease }}
                data-cursor-hover
              >
                <span>{link.label}</span>
                <strong>{link.value}</strong>
                <i aria-hidden="true"><ArrowUpRightIcon /></i>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </motion.section>
  )
}
