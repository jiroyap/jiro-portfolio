import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ArrowUpRightIcon from './ArrowUpRightIcon'
import type { Project } from '../data/portfolio'

// Smooth deceleration curve
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface Props {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [project])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          className="project-detail-backdrop"
          initial={{ opacity: 0, backgroundColor: 'rgba(10, 10, 10, 0)', backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backgroundColor: 'rgba(10, 10, 10, 0.88)', backdropFilter: 'blur(16px)' }}
          exit={{ opacity: 0, backgroundColor: 'rgba(10, 10, 10, 0)', backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.46, ease }}
          onClick={onClose}
          role="presentation"
        >
          <motion.article
            className="project-detail-modal"
            initial={{ opacity: 0, y: 44, scale: 0.955 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.975 }}
            transition={{ duration: 0.58, delay: 0.06, ease }}
            onClick={e => e.stopPropagation()}
            aria-modal="true"
            aria-label={`${project.title} project details`}
            role="dialog"
          >
            <header className="project-detail-hero">
              <div className="project-detail-hero-copy">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.4, ease }}
                >
                  PROJECT ARCHIVE · {project.category}
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24, duration: 0.5, ease }}
                >
                  {project.title}
                </motion.h2>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4, ease }}
                >
                  {project.subtitle}
                </motion.span>
              </div>
              <div className="project-detail-hero-mark" aria-hidden="true">
                <b>{project.title.charAt(0)}</b>
                <i>{project.category}</i>
              </div>
              <button
                type="button"
                className="project-detail-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <span>Close</span><strong>×</strong>
              </button>
            </header>

            <motion.div
              className="project-detail-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5, ease }}
            >
              <section className="project-detail-intro">
                <div><span>01</span><h3>Overview</h3></div>
                <p>{project.longDescription}</p>
              </section>
              <section className="project-detail-intro">
                <div><span>02</span><h3>The Challenge</h3></div>
                <p>{project.problem}</p>
              </section>

              <section className="project-detail-features">
                <div className="project-detail-section-heading"><span>03</span><h3>Key Highlights</h3></div>
                <div className="project-detail-feature-grid">
                  {project.features.map((feature, index) => (
                    <div key={feature}><b>{String(index + 1).padStart(2, '0')}</b><p>{feature}</p></div>
                  ))}
                </div>
              </section>

              <footer className="project-detail-footer">
                <div><span>Technologies</span><ul>{project.tech.map(t => <li key={t}>{t}</li>)}</ul></div>
                <div><span>My Contribution</span><p>{project.role}</p></div>
                <div className="project-detail-action">
                  {project.github
                    ? <a href={project.github} target="_blank" rel="noopener noreferrer">View on GitHub <ArrowUpRightIcon size="1.25em" /></a>
                    : <em>Academic project · Private repository</em>}
                </div>
              </footer>
            </motion.div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
