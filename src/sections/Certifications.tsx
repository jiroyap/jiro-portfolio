import { useMemo, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import DepthCarousel from '../components/DepthCarousel'
import { certifications } from '../data/portfolio'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Certifications() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.14, margin: '0px 0px -8% 0px' })

  const items = useMemo(() => certifications.map((cert, index) => ({
    label: cert.title,
    content: (
      <article className="certificate-carousel-card">
        <div className="certificate-carousel-topline">
          <span>Credential {String(index + 1).padStart(2, '0')}</span>
          <b>{cert.date}</b>
        </div>
        <div className="certificate-carousel-main">
          <span className="certificate-carousel-mark">{String(index + 1).padStart(2, '0')}</span>
          <h3>{cert.title}</h3>
          <p>{cert.issuer}</p>
        </div>
        <div className="certificate-carousel-footer">
          <span>Verified learning</span>
          <i>Jiro Yap</i>
        </div>
      </article>
    ),
  })), [])

  return (
    <section id="certifications" ref={ref} className="certifications-showcase">
      <div className="certifications-showcase-inner">
        <motion.header
          className="certifications-showcase-header"
          initial={{ opacity: 0, y: 26 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.72, ease }}
        >
          <div>
            <span>Learning Archive</span>
            <h2>Certifications.</h2>
          </div>
          <p>Focused learning across project delivery, IT risk, cybersecurity, and business analysis.</p>
        </motion.header>

        <motion.div
          className="certifications-carousel-wrap"
          initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 34, filter: 'blur(8px)' }}
          transition={{ duration: 0.86, delay: 0.13, ease }}
        >
          <DepthCarousel items={items} cardWidth={340} cardHeight={390} depth={170} spread={96} tilt={18} visibleCards={4} loop showControls showIndicators />
        </motion.div>

        <p className="certifications-showcase-hint">Drag, swipe, or use the controls to browse credentials.</p>
      </div>
    </section>
  )
}
