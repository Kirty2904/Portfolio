/**
 * Main App Component
 * Composes all sections - single page portfolio layout
 * Sections: Hero, About, Skills, Projects, DSA, Contact
 */

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import DSA from './components/DSA'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <DSA />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
