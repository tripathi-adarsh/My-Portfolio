import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ResumeSection from './components/ResumeSection'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'
import ParticleBackground from './components/ParticleBackground'
import BackToTop from './components/BackToTop'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <SplashScreen done={splashDone} />
      <ParticleBackground />
      <div className="relative z-10 min-h-screen bg-transparent text-white">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ResumeSection />
        <Contact />
        <Footer />
      </div>
      <BackToTop />
    </>
  )
}
