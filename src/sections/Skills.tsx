import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const sectionEase: [number, number, number, number] = [0.76, 0, 0.24, 1]
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

const categories = [
  {
    label: 'Languages',
    description: 'Core programming and markup languages',
    items: [
      { name: 'HTML',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'PHP',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Python',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Kotlin',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
    ],
  },
  {
    label: 'Databases',
    description: 'Data storage and query engines',
    items: [
      { name: 'MySQL',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'SQLite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    description: 'Platforms, frameworks, and ML libraries',
    items: [
      { name: 'TensorFlow',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'Android',         icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' },
      { name: 'Jetpack Compose', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jetpackcompose/jetpackcompose-original.svg' },
      { name: 'NumPy',           icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
      { name: 'Pandas',          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    ],
  },
  {
    label: 'Tools & Environments',
    description: 'Development tools and IDEs',
    items: [
      { name: 'Git',            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub',         icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'VS Code',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Android Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg' },
      { name: 'XAMPP',          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg' },
    ],
  },
]

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.08, margin: '0px 0px -8% 0px' })
  const [active, setActive] = useState<number | null>(null)

  const toggle = (i: number) => setActive(prev => prev === i ? null : i)

  return (
    <motion.section
      id="skills"
      ref={ref}
      className="skills-section"
      initial={{ opacity: 0, y: 42, scale: 0.985 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 42, scale: 0.985 }}
      transition={{ duration: 0.85, ease: sectionEase }}
    >
      <div className="skills-inner">

        {/* Header */}
        <motion.header
          className="skills-header"
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.72, delay: 0.1, ease }}
        >
          <div>
            <span>Technical Profile</span>
            <h2>SKILLS</h2>
          </div>
          <p>Click a category to see the stack.</p>
        </motion.header>

        {/* Accordion rows */}
        <div className="skills-accordion">
          {categories.map((cat, catIdx) => {
            const isOpen = active === catIdx
            return (
              <motion.div
                key={cat.label}
                className={`skills-row${isOpen ? ' is-open' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.55, delay: 0.15 + catIdx * 0.08, ease }}
              >
                {/* Row trigger */}
                <button
                  className="skills-row-trigger"
                  type="button"
                  onClick={() => toggle(catIdx)}
                  aria-expanded={isOpen}
                >
                  <span className="skills-row-index">{String(catIdx + 1).padStart(2, '0')}</span>
                  <span className="skills-row-label">{cat.label}</span>
                  <span className="skills-row-desc">{cat.description}</span>
                  <span className="skills-row-count">{cat.items.length} tools</span>
                  <span className="skills-row-chevron" aria-hidden="true">
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease }}
                    >+</motion.span>
                  </span>
                </button>

                {/* Icon grid — animated */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="skills-row-panel"
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="skills-icons-grid">
                        {cat.items.map((tech, i) => (
                          <motion.div
                            key={tech.name}
                            className="skills-tile"
                            initial={{ opacity: 0, scale: 0.8, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.05, ease }}
                            whileHover={{ y: -5, transition: { duration: 0.15 } }}
                          >
                            <div className="skills-tile-icon">
                              <img src={tech.icon} alt={tech.name} loading="lazy" draggable={false} />
                            </div>
                            <span>{tech.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

      </div>
    </motion.section>
  )
}
