import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo } from '../data/portfolio'
import SpecularButton from '../components/SpecularButton'

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]

const GithubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)
const LinkedinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.12, margin: '0px 0px -8% 0px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 px-8 md:px-16 lg:px-24 overflow-hidden"
      style={{ background: '#6B0F1A' }}
    >
      <div className="max-w-6xl mx-auto relative">
        <div className="thin-rule mb-16" />

        <div className="overflow-hidden mb-16">
          <motion.h2
            initial={{ y: '100%' }}
            animate={isInView ? { y: 0 } : { y: '100%' }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="font-serif leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', color: '#F5F0EB', fontWeight: 400 }}
          >
            Let's Connect.
          </motion.h2>
        </div>

        {/* Split layout: info left, form right */}
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
          >
            <p
              style={{
                fontSize: '14px',
                lineHeight: 2,
                color: 'rgba(245,240,235,0.5)',
                fontFamily: 'Georgia, serif',
                marginBottom: '3rem',
                maxWidth: '28rem',
              }}
            >
              I'm open to learning opportunities, collaborations, and internship positions. Feel free to reach out.
            </p>

            <div className="space-y-0">
              {[
                { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, Icon: null },
                { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, Icon: null },
                { label: 'LinkedIn', value: 'linkedin.com/in/jiroyap', href: personalInfo.linkedin, Icon: LinkedinIcon },
                { label: 'GitHub', value: 'github.com/jiroyap', href: personalInfo.github, Icon: GithubIcon },
              ].map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.label !== 'Email' && c.label !== 'Phone' ? '_blank' : undefined}
                  rel={c.label !== 'Email' && c.label !== 'Phone' ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.09 }}
                  className="group flex items-center justify-between py-5 transition-all duration-300"
                  style={{ borderBottom: '1px solid rgba(245,240,235,0.08)' }}
                  data-cursor-hover
                >
                  <div>
                    <p
                      style={{
                        fontSize: '8px',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'rgba(245,240,235,0.25)',
                        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                        marginBottom: '4px',
                      }}
                    >
                      {c.label}
                    </p>
                    <p
                      className="transition-colors duration-300 group-hover:text-[#F5F0EB]"
                      style={{
                        fontSize: '12px',
                        color: 'rgba(245,240,235,0.55)',
                        fontFamily: 'Georgia, serif',
                      }}
                    >
                      {c.value}
                    </p>
                  </div>
                  <div
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ color: '#F5F0EB' }}
                  >
                    {c.Icon ? (
                      <c.Icon />
                    ) : (
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M2 11L11 2M11 2H5M11 2V8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
          >
            <form onSubmit={onSubmit} className="space-y-7">
              {[
                { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
              ].map(field => (
                <div key={field.name}>
                  <label
                    className="block mb-3"
                    style={{
                      fontSize: '8px',
                      letterSpacing: '0.3em',
                      textTransform: 'uppercase',
                      color: focused === field.name ? '#F5F0EB' : 'rgba(245,240,235,0.25)',
                      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name as keyof typeof form]}
                    onChange={onChange}
                    required
                    placeholder={field.placeholder}
                    onFocus={() => setFocused(field.name)}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent border-b py-3 text-sm outline-none transition-all duration-300"
                    style={{
                      borderColor: focused === field.name ? 'rgba(245,240,235,0.6)' : 'rgba(245,240,235,0.12)',
                      color: '#F5F0EB',
                      fontFamily: 'Georgia, serif',
                    }}
                  />
                </div>
              ))}

              <div>
                <label
                  className="block mb-3"
                  style={{
                    fontSize: '8px',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: focused === 'message' ? '#F5F0EB' : 'rgba(245,240,235,0.25)',
                    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                    transition: 'color 0.2s ease',
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={4}
                  placeholder="Tell me about your project or opportunity..."
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b py-3 text-sm outline-none transition-all duration-300 resize-none"
                  style={{
                    borderColor: focused === 'message' ? 'rgba(245,240,235,0.6)' : 'rgba(245,240,235,0.12)',
                    color: '#F5F0EB',
                    fontFamily: 'Georgia, serif',
                  }}
                />
              </div>

              <div className="pt-2">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-4 text-center rounded-full"
                    style={{
                      fontSize: '10px',
                      letterSpacing: '0.3em',
                      textTransform: 'uppercase',
                      color: '#F5F0EB',
                      background: 'rgba(245,240,235,0.08)',
                      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                    }}
                  >
                    Message Sent ✓
                  </motion.div>
                ) : (
                  <SpecularButton
                    size="md"
                    radius={999}
                    tint="#F5F0EB"
                    tintOpacity={0.08}
                    textColor="#F5F0EB"
                    lineColor="#F5F0EB"
                    baseColor="#8B1A1A"
                    intensity={1.1}
                    idleIntensity={0.35}
                    shineSize={14}
                    shineFade={30}
                    thickness={1.2}
                    glow={1.0}
                    followMouse
                    proximity={280}
                    type="submit"
                    className="w-full"
                  >
                    Send Message
                  </SpecularButton>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
