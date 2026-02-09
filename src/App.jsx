import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const heroRef = useRef(null)
  const servicesRef = useRef(null)
  const projectsRef = useRef(null)
  const aboutRef = useRef(null)
  const contactRef = useRef(null)

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Navbar scrollToSection={scrollToSection} refs={{ heroRef, servicesRef, projectsRef, aboutRef, contactRef }} />
      <main>
        <section ref={heroRef}>
          <Hero scrollToSection={scrollToSection} contactRef={contactRef} />
        </section>
        <section ref={servicesRef}>
          <Services />
        </section>
        <section ref={projectsRef}>
          <Projects />
        </section>
        <section ref={aboutRef}>
          <About />
        </section>
        <section ref={contactRef}>
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
