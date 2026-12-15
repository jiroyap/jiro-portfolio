import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import ArrowUpRightIcon from '../components/ArrowUpRightIcon'
import { usePortfolio } from '../context/PortfolioContext'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

function Typewriter({ text, active, delay = 0.55, speed = 55 }: { text: string; active: boolean; delay?: number; speed?: number }) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!active) { setDisplayed(''); setStarted(false); setDone(false); return }
    const timer = window.setTimeout(() => setStarted(true), delay * 1000)
    return () => window.clearTimeout(timer)
  }, [active, delay])

  useEffect(() => {
    if (!started) return
    if (displayed.length >= text.length) { setDone(true); return }
    const timer = window.setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed)
    return () => window.clearTimeout(timer)
  }, [displayed, started, text, speed])

  return <em>{displayed}{!done && <motion.span aria-hidden="true" animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} style={{ display: 'inline-block', width: '2px', height: '0.8em', marginLeft: '0.08em', verticalAlign: '-0.04em', background: '#5D0703' }} />}</em>
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.16, margin: '0px 0px -8% 0px' })
  const { aboutHeading, aboutAccentHeading, aboutText, focusAreas, portraitUrl } = usePortfolio()

  return (
    <section id="about" ref={ref} className="about-editorial">
      <div className="about-editorial-inner">
        <div className="about-editorial-copy">
          <motion.p
            className="about-editorial-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease }}
          >
            ABOUT JIRO YAP
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0.08, ease }}
          >
            {aboutHeading}<br /><Typewriter text={aboutAccentHeading} active={isInView} />
          </motion.h2>

          <div className="about-editorial-narrative">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.65, delay: 0.2, ease }}
            >
              {aboutText}
            </motion.p>
          </div>

          <motion.div
            className="about-editorial-footer"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.5, ease }}
          >
            <div className="about-editorial-pills">
              {focusAreas.map((area) => <span key={area}>{area}</span>)}
            </div>
            <a href="#contact" className="about-editorial-cta" data-cursor-hover>Get in Touch <b><ArrowUpRightIcon /></b></a>
          </motion.div>
        </div>

        <motion.div
          className="about-editorial-portrait"
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.96 }}
          transition={{ duration: 0.85, delay: 0.24, ease }}
        >
          <div className="about-editorial-photo-wrap">
            <img src={portraitUrl} alt="Jiro Yap" />
            <span className="about-editorial-photo-label">JY · 2026</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
