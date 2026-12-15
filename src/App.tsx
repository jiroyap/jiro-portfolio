import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import AnimatedSection from './components/AnimatedSection'
import { PortfolioProvider } from './context/PortfolioContext'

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
    <PortfolioProvider>
      <div className="min-h-screen" style={{ background: '#3D0200' }}>
        <Loader isLoading={loading} />
        <div
        className="w-full"
        style={{
          opacity: loading ? 0 : 1,
          visibility: loading ? 'hidden' : 'visible',
          transition: 'opacity 0.5s ease 0.3s',
        }}
      >
        <Navbar />
        <main className="w-full">
          <AnimatedSection><Hero /></AnimatedSection>
          <Marquee />
          <AnimatedSection delay={0.06}><About /></AnimatedSection>
          <Marquee />
          <Skills />
          <Marquee />
          <Projects />
          <Marquee />
          <Certifications />
          <Marquee />
          <AnimatedSection delay={0.06}><Contact /></AnimatedSection>
        </main>
          <Footer />
        </div>
      </div>
    </PortfolioProvider>
  )
}
