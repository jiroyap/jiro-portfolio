import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SpecularButton from '../components/SpecularButton'
import { usePortfolio } from '../context/PortfolioContext'

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]

// ── Typewriter component ─────────────────────────────────────────
function Typewriter({
  text, delay = 0, speed = 40, style,
}: {
  text: string; delay?: number; speed?: number; style?: React.CSSProperties
}) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setStarted(true), delay * 1000)
    return () => window.clearTimeout(t)
  }, [delay])

  useEffect(() => {
    if (!started) return
    if (displayed.length >= text.length) { setDone(true); return }
    const t = window.setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1))
    }, speed)
    return () => window.clearTimeout(t)
  }, [started, displayed, text, speed])

  return (
    <span style={style}>
      {displayed}
      {!done && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          style={{
            display: 'inline-block', width: '1px', height: '0.9em',
            marginLeft: '2px', verticalAlign: '-0.12em',
            background: 'currentColor',
          }}
        />
      )}
    </span>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const frameY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const { personalInfo, heroText } = usePortfolio()
  const socials = [
    { label: 'LI', href: personalInfo.linkedin }, { label: 'GH', href: personalInfo.github },
    { label: 'FB', href: personalInfo.facebook }, { label: 'IG', href: personalInfo.instagram },
  ]

  const goto = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#6B0F1A' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 40% 50%, rgba(160,40,40,0.3) 0%, transparent 60%)',
          zIndex: 0,
        }}
      />

      {/* ── Social links — far left ── */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 2.2, ease }}
        className="absolute left-5 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-5"
        style={{ zIndex: 10 }}
      >
        {socials.map((s, i) => (
          <motion.a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.2 + i * 0.08, ease }}
            className="transition-colors duration-300 hover:text-[#C41E3A]"
            style={{
              fontSize: '8px', letterSpacing: '0.2em',
              textTransform: 'uppercase', color: '#F5F0EB',
              fontFamily: 'Inter, sans-serif', fontWeight: 600,
            }}
          >
            {s.label}
          </motion.a>
        ))}
      </motion.div>

      {/* ── Main two-column layout ── */}
      <div className="relative flex flex-col min-h-screen" style={{ zIndex: 3 }}>

        {/* Navbar spacer */}
        <div style={{ height: '90px', flexShrink: 0 }} />

        {/* ── CENTER — two columns, vertically centered ── */}
        <div className="flex-1 flex items-center px-6 sm:px-10 md:px-20 lg:px-28">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* ── LEFT — animated circle ── */}
            <motion.div
              className="flex items-center justify-center"
              style={{ y: frameY }}
            >
              {/* Circle container — fixed size */}
              <div style={{ position: 'relative', width: '340px', height: '340px' }}>

                {/* Outermost dashed ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  style={{ border: '1px dashed rgba(245,240,235,0.15)' }}
                />

                {/* Orbiting dots ring */}
                <motion.div
                  className="absolute rounded-full"
                  style={{ inset: '-16px' }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                >
                  {[0, 90, 180, 270].map(deg => (
                    <div
                      key={deg}
                      style={{
                        position: 'absolute',
                        width: '5px', height: '5px',
                        borderRadius: '50%',
                        background: 'rgba(245,240,235,0.45)',
                        top: '50%', left: '50%',
                        transform: `rotate(${deg}deg) translateY(-${170 + 16}px) translateX(-50%)`,
                      }}
                    />
                  ))}
                </motion.div>

                {/* Outer solid ring */}
                <motion.div
                  className="absolute rounded-full"
                  style={{ inset: '-30px', border: '1px solid rgba(245,240,235,0.06)' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                />

                {/* Rotating text ring */}
                <motion.div
                  className="absolute"
                  style={{ inset: '-56px' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <svg viewBox="0 0 500 500" style={{ width: '100%', height: '100%' }}>
                    <defs>
                      <path id="textRing" d="M 250,250 m -195,0 a 195,195 0 1,1 390,0 a 195,195 0 1,1 -390,0" />
                    </defs>
                    <text style={{
                      fontSize: '9.5px', fill: 'rgba(245,240,235,1)',
                      letterSpacing: '2px', fontFamily: 'Inter, sans-serif', fontWeight: 500,
                    }}>
                      <textPath href="#textRing">
                        JIRO YAP · ADAMSON UNIVERSITY · PHILIPPINES · JIRO YAP · ADAMSON UNIVERSITY · PHILIPPINES · JIRO YAP · ADAMSON UNIVERSITY · PHILIPPINES · JIRO YAP · ADAMSON UNIVERSITY · PHILIPPINES · JIRO YAP · ADAMSON UNIVERSITY · PHILIPPINES ·
                      </textPath>
                    </text>
                  </svg>
                </motion.div>

                {/* Inner glow ring */}
                <div
                  className="absolute rounded-full"
                  style={{
                    inset: '10px',
                    border: '1px solid rgba(245,240,235,0.1)',
                    boxShadow: 'inset 0 0 50px rgba(196,30,58,0.12), 0 0 50px rgba(196,30,58,0.08)',
                  }}
                />

                {/* Pulsing glow */}
                <motion.div
                  className="absolute rounded-full"
                  style={{ inset: '10px', background: 'radial-gradient(circle, rgba(196,30,58,0.18) 0%, transparent 70%)' }}
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Photo */}
                <motion.div
                  className="absolute rounded-full overflow-hidden"
                  style={{ inset: '10px' }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 1.9, ease }}
                >
                  <img
                    src="/figure.jpg"
                    alt="Jiro Yap"
                    style={{
                      width: '100%', height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%',
                      position: 'relative', zIndex: 2,
                    }}
                  />
                  {/* Inner vignette */}
                  <div
                    style={{
                      position: 'absolute', inset: 0,
                      borderRadius: '50%',
                      boxShadow: 'inset 0 0 50px rgba(26,0,5,0.45)',
                      zIndex: 3, pointerEvents: 'none',
                    }}
                  />
                </motion.div>

                {/* Tick marks N/S/E/W */}
                {[0, 90, 180, 270].map(deg => (
                  <motion.div
                    key={deg}
                    style={{
                      position: 'absolute',
                      width: '18px', height: '1px',
                      background: 'rgba(245,240,235,0.3)',
                      top: '50%', left: '50%',
                      transformOrigin: 'left center',
                      transform: `rotate(${deg}deg) translateX(calc(170px + 2px))`,
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 2.1, ease }}
                  />
                ))}
              </div>
            </motion.div>

            {/* ── RIGHT — name + description + buttons ── */}
            <div className="flex flex-col justify-center">

              {/* Label */}
              <div className="overflow-hidden mb-4">
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 1.7, ease }}
                  className="flex items-center gap-3"
                >
                  <span style={{ display: 'block', width: '24px', height: '1px', background: '#F5F0EB' }} />
                  <span style={{
                    fontSize: '9px', letterSpacing: '0.3em',
                    textTransform: 'uppercase', color: '#F5F0EB',
                    fontFamily: 'Inter, sans-serif', fontWeight: 500,
                  }}>
                    Adamson University
                  </span>
                </motion.div>
              </div>

              {/* Name */}
              {['© JIRO', 'YAP.'].map((word, i) => (
                <div key={word} className="overflow-hidden" style={i === 0 ? { paddingBottom: '0.12em' } : undefined}>
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 1.78 + i * 0.1, ease }}
                  >
                    <h1
                      className="font-serif leading-[0.9]"
                      style={{
                        fontSize: 'clamp(3rem, 7vw, 7.5rem)',
                        color: i === 0 ? 'rgba(245,240,235,0.35)' : '#F5F0EB',
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {word}
                    </h1>
                  </motion.div>
                </div>
              ))}

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 2.05, ease }}
                style={{
                  height: '1px', width: '48px',
                  background: 'rgba(245,240,235,0.2)',
                  transformOrigin: 'left',
                  margin: '20px 0',
                }}
              />

              {/* Description — typewriter */}
              <div className="mb-8" style={{ minHeight: '52px' }}>
                <Typewriter
                  text={heroText}
                  delay={2.2}
                  speed={38}
                  style={{
                    fontSize: '12px', lineHeight: 1.9,
                    color: '#F5F0EB',
                    fontFamily: 'Inter, sans-serif',
                    maxWidth: '300px',
                    display: 'block',
                  }}
                />
              </div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.3, ease }}
                className="hero-actions flex flex-wrap items-center gap-3"
              >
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
                  onClick={() => goto('#projects')}
                >
                  View My Work
                </SpecularButton>

                {/* Download CV — white pill button */}
                <a
                  href={personalInfo.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full transition-all duration-300"
                  style={{
                    padding: '0.72rem 1.6rem',
                    background: '#F5F0EB',
                    color: '#2a0a0a',
                    fontSize: '11px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#F5F0EB' }}
                >
                  Download CV
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path d="M5.5 1v7M2 5.5l3.5 3.5L9 5.5M1 10h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <button
                  onClick={() => goto('#about')}
                  className="flex items-center justify-center rounded-full border transition-all duration-300"
                  style={{
                    width: '44px', height: '44px',
                    borderColor: 'rgba(245,240,235,0.25)',
                    color: 'rgba(245,240,235,0.5)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#F5F0EB'
                    e.currentTarget.style.color = '#F5F0EB'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(245,240,235,0.25)'
                    e.currentTarget.style.color = 'rgba(245,240,235,0.5)'
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ── Bottom status bar ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.6, ease }}
          className="flex items-center justify-between px-16 md:px-20 lg:px-28 py-5"
          style={{ borderTop: '1px solid rgba(245,240,235,0.07)', flexShrink: 0 }}
        >
          {/* Availability */}
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ background: '#C41E3A' }} />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5"
                style={{ background: '#C41E3A' }} />
            </span>
            <span style={{
              fontSize: '8px', letterSpacing: '0.28em', textTransform: 'uppercase',
              color: '#F5F0EB', fontFamily: 'Inter, sans-serif', fontWeight: 600,
              background: 'rgba(196,30,58,0.25)',
              padding: '3px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(196,30,58,0.5)',
            }}>
              Available for Internship
            </span>
          </div>

          {/* Scroll cue */}
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: '1px', height: '26px',
                background: 'linear-gradient(to bottom, rgba(245,240,235,0.35), transparent)',
              }}
            />
            <span style={{
              fontSize: '7px', letterSpacing: '0.3em', textTransform: 'uppercase',
              color: 'rgba(245,240,235,0.16)', fontFamily: 'Inter, sans-serif',
            }}>Scroll</span>
          </div>

          {/* Year label */}
          <span style={{
            fontSize: '8px', letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'rgba(245,240,235,0.16)', fontFamily: 'Inter, sans-serif',
          }}>
            4th Year · CS
          </span>
        </motion.div>
      </div>
    </section>
  )
}
