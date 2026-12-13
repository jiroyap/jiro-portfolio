import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  id?: string
}

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]

export default function AnimatedSection({ children, className = '', delay = 0, id }: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.12, margin: '0px 0px -8% 0px' })
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      id={id}
      initial={prefersReducedMotion ? false : 'hidden'}
      animate={prefersReducedMotion ? 'visible' : isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 42, scale: 0.985 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.85, delay, ease }}
      className={`section-reveal ${className}`}
    >
      {children}
    </motion.div>
  )
}
