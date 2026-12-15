import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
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
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i])
          return
        }
      }
      setActiveSection(sections[0])
    }
    onScroll()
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
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-end lg:justify-center px-10 md:px-16 lg:px-20 py-5"
        style={{
          background: scrolled ? 'rgba(80,8,18,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
          transition: 'all 0.4s ease',
          willChange: 'opacity, transform',
        }}
      >
        {/* ── Desktop nav — center ── */}
        <motion.nav
          className="hidden lg:flex items-center gap-9"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.075, delayChildren: 1.85 } } }}
        >
          {navLinks.map(link => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); goto(link.href) }}
                variants={{ hidden: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.45, ease }}
                whileHover={{ y: -2 }}
                style={{
                  fontSize: '12px', letterSpacing: '0.16em',
                  textTransform: 'uppercase', fontWeight: 500,
                  fontFamily: 'Inter, sans-serif',
                  color: '#FFFFFF',
                  transition: 'color 0.3s ease',
                }}
                className={`nav-link text-white transition-colors duration-300${isActive ? ' active' : ''}`}
              >
                {link.label}
              </motion.a>
            )
          })}
        </motion.nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {[0, 1, 2].map(i => (
            <span key={i} className="block h-px transition-all duration-300" style={{
              width: i === 1 ? '12px' : '20px',
              background: '#FFFFFF',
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
            style={{ background: '#3D0200' }}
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
                  letterSpacing: '-0.02em', color: '#FFFFFF',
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
