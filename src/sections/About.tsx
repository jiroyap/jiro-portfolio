import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

const focusAreas = [
  'Systems Analysis', 'IT Project Management', 'QA & Testing', 'Cloud & Infrastructure',
  'Machine Learning / TFLite', 'Python', 'Kotlin', 'PHP/MySQL', 'Git',
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.16, margin: '0px 0px -8% 0px' })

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
            Built to scale.<br /><em>Led to deliver.</em>
          </motion.h2>

          <div className="about-editorial-narrative">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.65, delay: 0.2, ease }}
            >
              Hey! I&apos;m Jiro—a fourth-year Computer Science student based in Cavite with a strong interest in cloud infrastructure, cybersecurity, and IT project management. Most of my days are spent learning how to build secure, scalable systems and keeping technical projects moving smoothly from idea to deployment. When I step away from the screen, you&apos;ll usually find me at the gym or lost into a good book.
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
            <a href="#contact" className="about-editorial-cta" data-cursor-hover>Get in Touch <b>↗</b></a>
          </motion.div>
        </div>

        <motion.div
          className="about-editorial-portrait"
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.96 }}
          transition={{ duration: 0.85, delay: 0.24, ease }}
        >
          <div className="about-editorial-photo-wrap">
            <img src="/card-front.png" alt="Jiro Yap" />
            <span className="about-editorial-photo-label">JY · 2026</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
