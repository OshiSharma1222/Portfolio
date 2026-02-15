import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Reel from './components/Reel'
import About from './components/About'
import Projects from './components/Projects'
import Services from './components/Services'
import Achievements from './components/Achievements'
import ClientsMarquee from './components/ClientsMarquee'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import GrainOverlay from './components/GrainOverlay'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <>
      <CustomCursor />
      <GrainOverlay />
      <Navbar />
      <main>
        <Hero />
        <Reel />
        <About />
        <Projects />
        <Services />
        <Achievements />
        <ClientsMarquee />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}

export default App
