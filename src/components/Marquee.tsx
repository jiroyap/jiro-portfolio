import { useRef, useState } from 'react'
import { useAnimationFrame } from 'framer-motion'

const text = 'JIRO YAP · ADAMSON UNIVERSITY · SYSTEM DEVELOPMENT · CYBERSECURITY · PROJECT MANAGEMENT · '
const repeated = text.repeat(3)

const spanStyle: React.CSSProperties = {
  fontSize: '11px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#EEDCC8',
  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
  fontWeight: 500,
  whiteSpace: 'nowrap',
  display: 'inline-block',
  userSelect: 'none',
}

export default function Marquee() {
  const [x, setX] = useState(0)
  const spanRef = useRef<HTMLSpanElement>(null)

  useAnimationFrame(() => {
    setX(prev => {
      const spanWidth = spanRef.current?.offsetWidth
      if (!spanWidth) return prev
      const next = prev - 0.55
      // Reset by exactly one span width for seamless loop
      return next <= -spanWidth ? 0 : next
    })
  })

  return (
    <div
      style={{ background: '#5D0703', overflow: 'hidden', position: 'relative', padding: '0.9rem 0' }}
      aria-hidden="true"
    >
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          transform: `translateX(${x}px)`,
          willChange: 'transform',
        }}
      >
        {/* First span measured for loop reset */}
        <span ref={spanRef} style={spanStyle}>{repeated}</span>
        {/* Second span seamlessly continues */}
        <span style={spanStyle}>{repeated}</span>
      </div>
    </div>
  )
}
