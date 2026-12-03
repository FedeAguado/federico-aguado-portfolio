import { ArrowUp } from 'lucide-react'
import { AboutMe } from './components/AboutMe'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main className="container" id="main-content" tabIndex={-1}>
        <Hero />
        <AboutMe />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Federico Aguado</p>
          <a className="text-link" href="#top">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  )
}
