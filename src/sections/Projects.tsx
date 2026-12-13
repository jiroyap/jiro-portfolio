import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Project } from '../data/portfolio'
import ProjectModal from '../components/ProjectModal'
import { usePortfolio } from '../context/PortfolioContext'

// Match the reveal rhythm used across the rest of the site.
const sectionEase: [number, number, number, number] = [0.76, 0, 0.24, 1]

function highlightLabel(value: string) {
  return value.replace(/^[^A-Za-z]+/, '').split(/[.:,;]/)[0].replace(/\s+/g, ' ').trim()
}

export default function Projects() {
  const { projects } = usePortfolio()
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const dragStart = useRef<number | null>(null)
  const dragLive = useRef<number>(0)
  const pressedProject = useRef<number | null>(null)
  const [active, setActive] = useState(0)
  const [prevActive, setPrevActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selected, setSelected] = useState<Project | null>(null)
  const [cardWidth, setCardWidth] = useState(() =>
    typeof window === 'undefined' ? 1040 : Math.min(1080, Math.max(760, Math.round(window.innerWidth * 0.82)))
  )
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [entranceKey, setEntranceKey] = useState(0)
  const [entranceStage, setEntranceStage] = useState(0)
  const inView = useInView(sectionRef, { once: false, amount: 0.12, margin: '0px 0px -8% 0px' })
  const step = cardWidth + 24

  // ── Entrance sequence ────────────────────────────────────────
  useEffect(() => {
    if (!inView) { setEntranceStage(0); return }
    setEntranceKey(k => k + 1)
    // 0ms watermark → 350ms header → 700ms card track.
    setEntranceStage(1)
    const t1 = window.setTimeout(() => setEntranceStage(2), 350)
    const t2 = window.setTimeout(() => setEntranceStage(3), 700)
    return () => { window.clearTimeout(t1); window.clearTimeout(t2) }
  }, [inView])

  // ── Card width sync ─────────────────────────────────────────
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const resize = () => {
      const w = viewport.clientWidth || window.innerWidth
      if (w < 100) return
      setCardWidth(w < 720 ? Math.max(280, w - 32) : Math.min(1080, Math.max(760, Math.round(w * 0.92))))
    }
    resize()
    const obs = new ResizeObserver(resize)
    obs.observe(viewport)
    return () => obs.disconnect()
  }, [])

  // ── Navigation ───────────────────────────────────────────────
  const goTo = useCallback((index: number) => {
    const next = ((index % projects.length) + projects.length) % projects.length
    setDirection(next > active ? 1 : -1)
    setPrevActive(active)
    setActive(next)
  }, [active])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inView || selected) return
      if (e.key === 'ArrowLeft') goTo(active - 1)
      if (e.key === 'ArrowRight') goTo(active + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, goTo, inView, selected])

  // ── Drag ─────────────────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent) => {
    const card = (e.target as Element).closest<HTMLElement>('[data-project-index]')
    dragStart.current = e.clientX
    dragLive.current = 0
    pressedProject.current = card ? Number(card.dataset.projectIndex) : null
    setIsDragging(false)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStart.current === null) return
    const delta = e.clientX - dragStart.current
    dragLive.current = delta
    if (Math.abs(delta) > 6) setIsDragging(true)
    setDragOffset(delta)
  }
  const finishDrag = (clientX: number) => {
    if (dragStart.current === null) return
    const delta = clientX - dragStart.current
    const projectIndex = pressedProject.current
    dragStart.current = null
    pressedProject.current = null
    setDragOffset(0)
    setIsDragging(false)
    if (Math.abs(delta) > 48) {
      goTo(active + (delta < 0 ? 1 : -1))
    } else if (Math.abs(delta) < 8 && projectIndex !== null) {
      // Pointer capture is required for smooth dragging, so resolve taps here as well.
      setSelected(projects[projectIndex])
    }
  }

  return (
    <motion.section
      ref={sectionRef}
      id="projects"
      className="projects-archive"
      aria-label="Projects"
      initial={{ opacity: 0, y: 42, scale: 0.985 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 42, scale: 0.985 }}
      transition={{ duration: 0.85, ease: sectionEase }}
    >
      <div className="projects-archive-inner">

        {/* ── Step 1: Header reveal ── */}
        <motion.header
          key={`header-${entranceKey}`}
          className="projects-archive-header"
          initial={{ opacity: 0, y: 22 }}
          animate={entranceStage >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.85, ease: sectionEase }}
        >
          <div>
            <span>Project Archive</span>
            <h2>PROJECTS</h2>
          </div>
          <p>Systems, research, and the work behind them.</p>
        </motion.header>

        {/* ── Step 2: Watermark ── */}
        <motion.div
          key={`watermark-${entranceKey}`}
          className="projects-watermark"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.08, filter: 'blur(0px)' }}
          animate={
            entranceStage >= 1
              ? { opacity: entranceStage >= 3 ? 0.06 : 0.18, scale: 1, filter: entranceStage >= 3 ? 'blur(8px)' : 'blur(0px)' }
              : { opacity: 0, scale: 1.08, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.85, ease: sectionEase }}
        >
          PROJECTS
        </motion.div>

        {/* ── Step 3: Slider ── */}
        <motion.div
          key={`track-${entranceKey}`}
          className="projects-track-wrap"
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          animate={
            entranceStage >= 3
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 50, filter: 'blur(10px)' }
          }
          transition={{ duration: 0.85, ease: sectionEase }}
        >
          {/* Viewport */}
          <div
            ref={viewportRef}
            className="projects-track-viewport"
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={e => finishDrag(e.clientX)}
            onPointerCancel={() => { dragStart.current = null; pressedProject.current = null; setDragOffset(0); setIsDragging(false) }}
          >
            <motion.div
              className="projects-track"
              animate={{ x: -active * step + dragOffset }}
              transition={
                isDragging
                  ? { duration: 0, ease: 'linear' }
                  : { duration: 0.85, ease: sectionEase }
              }
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  width={cardWidth}
                  isActive={index === active}
                  onOpen={() => setSelected(project)}
                />
              ))}
            </motion.div>
          </div>

          <button className="depth-carousel__arrow projects-carousel-arrow projects-carousel-arrow--prev" type="button" aria-label="Previous project" onClick={() => goTo(active - 1)}>←</button>
          <button className="depth-carousel__arrow projects-carousel-arrow projects-carousel-arrow--next" type="button" aria-label="Next project" onClick={() => goTo(active + 1)}>→</button>

        </motion.div>

        {/* ── Project navigation ── */}
        <motion.div
          className="depth-carousel__dots projects-carousel-dots"
          initial={{ opacity: 0, y: 10 }}
          animate={entranceStage >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.2, ease: sectionEase }}
          aria-label="Project slides"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={`depth-carousel__dot${active === index ? ' is-active' : ''}`}
              aria-label={`Show ${project.title}`}
              aria-pressed={active === index}
              onClick={() => goTo(index)}
            />
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </motion.section>
  )
}

function ProjectCard({
  project, index, width, isActive, onOpen,
}: {
  project: Project; index: number; width: number; isActive: boolean; onOpen: () => void
}) {
  const highlights = project.features.slice(0, 4).map(highlightLabel)

  return (
    <motion.article
      className="project-archive-card"
      style={{ width }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } }}
      data-project-index={index}
      data-cursor-hover
      /* Subtle scale + opacity on inactive cards */
      animate={{
        opacity: isActive ? 1 : 0.9,
        scale: isActive ? 1 : 0.97,
        filter: 'none',
      }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: isActive ? 1.012 : 1, opacity: 1, transition: { duration: 0.2 } }}
    >
      <div className="project-archive-copy">
        <div className="project-archive-meta">
          PROJECT {String(index + 1).padStart(2, '0')} · {project.category}
        </div>
        <h3>{project.title}</h3>
        <strong>{project.subtitle}</strong>
        <p>{project.description}</p>
        <div className="project-archive-highlights">
          <span>HIGHLIGHTS</span>
          <div>
            {highlights.map((highlight, i) => (
              <div key={highlight}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <em>{highlight}</em>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="project-archive-visual">
        {project.images[0] && <img className="project-archive-image" src={project.images[0]} alt="" />}
        <span className="project-archive-index">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-archive-vertical">{project.category}</span>
        <span className="project-archive-bottom">{project.tech.slice(0, 3).join(' · ')}</span>
        {!project.images[0] && <div className="project-archive-mark">{project.category.split(/[ /]/)[0]}</div>}
      </div>
    </motion.article>
  )
}
