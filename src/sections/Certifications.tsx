import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import DepthCarousel from '../components/DepthCarousel'
import { usePortfolio } from '../context/PortfolioContext'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Certifications() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.14, margin: '0px 0px -8% 0px' })
  const { certifications } = usePortfolio()
  const [entranceKey, setEntranceKey] = useState(0)
  const [entranceStage, setEntranceStage] = useState(0)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640)
  const [screenWidth, setScreenWidth] = useState(() => typeof window !== 'undefined' ? window.innerWidth : 375)

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 640)
      setScreenWidth(window.innerWidth)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!isInView) { setEntranceStage(0); return }
    setEntranceKey(key => key + 1)
    setEntranceStage(1)
    const headerTimer = window.setTimeout(() => setEntranceStage(2), 350)
    const cardsTimer = window.setTimeout(() => setEntranceStage(3), 700)
    return () => { window.clearTimeout(headerTimer); window.clearTimeout(cardsTimer) }
  }, [isInView])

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
  })), [certifications])

  return (
    <section id="certifications" ref={ref} className="certifications-showcase">
      <div className="certifications-showcase-inner">
        <motion.div
          key={`watermark-${entranceKey}`}
          className="certifications-watermark"
          aria-hidden="true"
          initial={{ opacity: 0, filter: 'blur(0px)' }}
          animate={
            entranceStage >= 1
              ? { opacity: entranceStage >= 3 ? 0.055 : 0.16, filter: entranceStage >= 3 ? 'blur(8px)' : 'blur(0px)' }
              : { opacity: 0, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.85, ease }}
        >
          LEARNING
        </motion.div>

        <motion.header
          key={`header-${entranceKey}`}
          className="certifications-showcase-header"
          initial={{ opacity: 0, y: 26 }}
          animate={entranceStage >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.72, ease }}
        >
          <div>
            <span>Learning Archive</span>
            <h2>Certifications.</h2>
          </div>
          <p>Focused learning across project delivery, IT risk, cybersecurity, and business analysis.</p>
        </motion.header>

        <motion.div
          key={`carousel-${entranceKey}`}
          className="certifications-carousel-wrap"
          initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
          animate={entranceStage >= 3 ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 34, filter: 'blur(8px)' }}
          transition={{ duration: 0.86, delay: 0.13, ease }}
        >
          <DepthCarousel items={items} cardWidth={340} cardHeight={390} depth={isMobile ? 0 : 170} spread={isMobile ? 0 : 96} tilt={isMobile ? 0 : 18} visibleCards={isMobile ? 1 : 4} loop showControls showIndicators />
        </motion.div>
      </div>
    </section>
  )
}
