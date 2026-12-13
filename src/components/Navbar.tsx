import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]

const navLinks = [
  { label: 'Hero', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goto = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6, ease }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 md:px-16 lg:px-20 py-5"
        style={{
          background: scrolled ? 'rgba(80,8,18,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(245,240,235,0.07)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        {/* ── Logo — like "✕ PROTFIX" in reference ── */}
        <a
          href="#home"
          onClick={e => { e.preventDefault(); goto('#home') }}
          className="flex items-center gap-2"
        >
          {/* X mark */}
          <span style={{
            fontSize: '14px', color: '#F5F0EB',
            fontWeight: 700, fontFamily: 'Inter, sans-serif',
            lineHeight: 1,
          }}>✕</span>
          <span style={{
            fontSize: '11px', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: '#F5F0EB',
            fontFamily: 'Inter, sans-serif', fontWeight: 700,
          }}>
            JIRO YAP
          </span>
        </a>

        {/* ── Desktop nav — center ── */}
        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={e => { e.preventDefault(); goto(link.href) }}
              style={{
                fontSize: '10px', letterSpacing: '0.15em',
                textTransform: 'uppercase', fontWeight: 500,
                fontFamily: 'Inter, sans-serif',
                color: activeSection === link.href.replace('#', '')
                  ? '#F5F0EB'
                  : 'rgba(245,240,235,0.45)',
                transition: 'color 0.3s ease',
              }}
              className="hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── Right — arrow circle + pill button ── */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Arrow circle */}
          <div
            className="flex items-center justify-center rounded-full border"
            style={{
              width: '36px', height: '36px',
              borderColor: 'rgba(245,240,235,0.3)',
              color: 'rgba(245,240,235,0.6)',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {/* Pill button */}
          <a
            href="#projects"
            onClick={e => { e.preventDefault(); goto('#projects') }}
            className="pill-btn"
            style={{ padding: '0.55rem 1.4rem', fontSize: '10px', letterSpacing: '0.12em' }}
          >
            View My Work
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {[0, 1, 2].map(i => (
            <span key={i} className="block h-px transition-all duration-300" style={{
              width: i === 1 ? '12px' : '20px',
              background: '#F5F0EB',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(3px,3px)'
                  : i === 2 ? 'rotate(-45deg) translate(3px,-3px)' : 'none'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: '#3d0810' }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={e => { e.preventDefault(); goto(link.href) }}
                style={{
                  fontSize: '2.5rem', fontWeight: 700,
                  letterSpacing: '-0.02em', color: '#F5F0EB',
                  fontFamily: 'Georgia, serif',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
              className="pill-btn mt-4"
              onClick={() => goto('#projects')}
            >
              View My Work
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
