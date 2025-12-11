import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import DesignPortfolio from './components/DesignPortfolio'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import './index.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Services />
        <DesignPortfolio />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <About />
        <Contact />
      </main>
    </div>
  )
}

export default App
