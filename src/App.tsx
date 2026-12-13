import { useState, useEffect } from 'react'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import AnimatedSection from './components/AnimatedSection'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const previousRestoration = 'scrollRestoration' in window.history ? window.history.scrollRestoration : undefined
    if (previousRestoration !== undefined) window.history.scrollRestoration = 'manual'

    const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }))
    return () => {
      cancelAnimationFrame(frame)
      if (previousRestoration !== undefined) window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen" style={{ background: '#1a0005', cursor: 'none' }}>
      <CustomCursor />
      <Loader isLoading={loading} />
      <div
        className="w-full"
        style={{
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.4s ease',
        }}
      >
        <Navbar />
        <main className="w-full">
          <AnimatedSection><Hero /></AnimatedSection>
          <AnimatedSection delay={0.04}><Marquee /></AnimatedSection>
          <AnimatedSection delay={0.06}><About /></AnimatedSection>
          <AnimatedSection delay={0.04}><Marquee /></AnimatedSection>
          <Projects />
          <AnimatedSection delay={0.04}><Marquee /></AnimatedSection>
          <AnimatedSection delay={0.06}><Certifications /></AnimatedSection>
          <AnimatedSection delay={0.04}><Marquee /></AnimatedSection>
          <AnimatedSection delay={0.06}><Contact /></AnimatedSection>
        </main>
        <Footer />
      </div>
    </div>
  )
}
