import { useRef } from 'react'
import { motion, useScroll, useVelocity, useTransform, useSpring, useAnimationFrame } from 'framer-motion'
import { useRef as useRefBase, useState } from 'react'

const text = 'JIRO YAP · ADAMSON UNIVERSITY · SYSTEM DEVELOPMENT · CYBERSECURITY · PROJECT MANAGEMENT · '

const spanStyle: React.CSSProperties = {
  fontSize: '11px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#F5F0EB',
  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
  fontWeight: 500,
  whiteSpace: 'nowrap',
  display: 'inline-block',
  paddingRight: '0',
}

export default function Marquee() {
  const [x, setX] = useState(0)
  const baseSpeed = -0.4 // px per frame — lower = slower

  useAnimationFrame(() => {
    setX(prev => {
      const trackEl = document.getElementById('marquee-inner')
      if (!trackEl) return prev
      const halfWidth = trackEl.scrollWidth / 2
      const next = prev + baseSpeed
      return next <= -halfWidth ? 0 : next
    })
  })

  const repeated = text.repeat(4)

  return (
    <div
      style={{ background: '#C41E3A', overflow: 'hidden', position: 'relative', padding: '1rem 0' }}
      aria-hidden="true"
    >
      <div
        id="marquee-inner"
        style={{
          display: 'flex',
          width: 'max-content',
          transform: `translateX(${x}px)`,
        }}
      >
        <span style={spanStyle}>{repeated}</span>
        <span style={spanStyle}>{repeated}</span>
      </div>
    </div>
  )
}
