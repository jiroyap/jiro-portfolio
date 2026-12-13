import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import './DepthCarousel.css'

export interface DepthCarouselItem { content: ReactNode; label: string }

interface DepthCarouselProps {
  items: DepthCarouselItem[]
  cardWidth?: number
  cardHeight?: number
  depth?: number
  spread?: number
  tilt?: number
  visibleCards?: number
  loop?: boolean
  showControls?: boolean
  showIndicators?: boolean
  onSelect?: (index: number) => void
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export default function DepthCarousel({ items, cardWidth = 340, cardHeight = 430, depth = 180, spread = 84, tilt = 18, visibleCards = 3, loop = true, showControls = true, showIndicators = true, onSelect }: DepthCarouselProps) {
  const [active, setActive] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [resolvedCardWidth, setResolvedCardWidth] = useState(() => typeof window === 'undefined' ? cardWidth : Math.min(cardWidth, window.innerWidth - 32))
  const startX = useRef(0)
  const count = items.length

  useEffect(() => {
    const resize = () => setResolvedCardWidth(Math.min(cardWidth, window.innerWidth - 32))
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [cardWidth])

  const normalize = useCallback((index: number) => {
    if (!count) return 0
    return loop ? ((index % count) + count) % count : clamp(index, 0, count - 1)
  }, [count, loop])

  const goTo = useCallback((index: number) => {
    const next = normalize(index)
    setActive(next)
    onSelect?.(next)
  }, [normalize, onSelect])

  const goBy = useCallback((step: number) => goTo(active + step), [active, goTo])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goBy(-1)
      if (event.key === 'ArrowRight') goBy(1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goBy])

  if (!count) return null

  return (
    <div
      className={`depth-carousel${dragging ? ' is-dragging' : ''}`}
      style={{ '--dc-perspective': '1400px', '--dc-card-width': `${cardWidth}px`, '--dc-card-height': `${cardHeight}px` } as CSSProperties}
      role="region"
      aria-label="Certifications carousel"
      onPointerDown={(event) => { startX.current = event.clientX; setDragging(true) }}
      onPointerUp={(event) => { const delta = event.clientX - startX.current; setDragging(false); if (Math.abs(delta) > 40) goBy(delta < 0 ? 1 : -1) }}
      onPointerCancel={() => setDragging(false)}
    >
      <div className="depth-carousel__stage">
        {items.map((item, index) => {
          let offset = index - active
          if (loop && count > 1) {
            offset = ((offset % count) + count) % count
            if (offset > count / 2) offset -= count
          }
          const distance = Math.abs(offset)
          const isVisible = distance <= visibleCards
          const behind = Math.max(0, offset)
          return (
            <motion.article
              key={item.label}
              className="depth-carousel__card"
              animate={{ x: offset * spread, z: -offset * depth, rotateY: offset > 0 ? tilt : 0, opacity: isVisible ? Math.max(0, 1 - Math.max(0, -offset)) : 0, filter: `brightness(${Math.max(0.58, 1 - behind * 0.12)}) blur(${Math.min(5, behind * 1.5)}px)`, scale: offset === 0 ? 1 : 0.97 }}
              transition={{ type: 'spring', stiffness: 240, damping: 26, mass: 0.8 }}
              style={{ zIndex: 100 - Math.round(distance), width: resolvedCardWidth, height: cardHeight, marginLeft: -resolvedCardWidth / 2, marginTop: -cardHeight / 2, pointerEvents: offset === 0 ? 'auto' : 'none' }}
              aria-label={item.label}
              aria-hidden={active !== index}
              onClick={() => goTo(index)}
              data-cursor-hover
            >
              {item.content}
            </motion.article>
          )
        })}
      </div>
      {showControls && count > 1 && <>
        <button className="depth-carousel__arrow depth-carousel__arrow--prev" type="button" aria-label="Previous certification" onClick={() => goBy(-1)}>←</button>
        <button className="depth-carousel__arrow depth-carousel__arrow--next" type="button" aria-label="Next certification" onClick={() => goBy(1)}>→</button>
      </>}
      {showIndicators && count > 1 && <div className="depth-carousel__dots" aria-label="Certification slides">
        {items.map((item, index) => <button key={item.label} type="button" className={`depth-carousel__dot${active === index ? ' is-active' : ''}`} aria-label={`Show ${item.label}`} aria-pressed={active === index} onClick={() => goTo(index)} />)}
      </div>}
    </div>
  )
}
