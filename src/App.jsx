import { CursorGlow } from './components/CursorGlow.jsx'
import { Footer } from './components/Footer.jsx'
import { Loader } from './components/Loader.jsx'
import { Navbar } from './components/Navbar.jsx'
import { PageTrace } from './components/PageTrace.jsx'
import { ScrollProgress } from './components/ScrollProgress.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'
import { About } from './sections/About.jsx'
import { Contact } from './sections/Contact.jsx'
import { Hero } from './sections/Hero.jsx'
import { OpenSource } from './sections/OpenSource.jsx'
import { Profiles } from './sections/Profiles.jsx'
import { Projects } from './sections/Projects.jsx'
import { Skills } from './sections/Skills.jsx'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = ['hero', ...NAV_ITEMS.map((item) => item.id)]

function App() {
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <div className="min-h-viewport relative flex flex-col bg-bg text-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded focus:border focus:border-border focus:bg-panel focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>

      <Loader />
      <ScrollProgress />
      <CursorGlow />
      <PageTrace />

      <Navbar navItems={NAV_ITEMS} activeSection={activeSection} />

      <main id="main-content" className="blueprint-grid relative z-10 flex-1">
        <Hero />

        <About />

        <Skills />

        <Projects />

        <OpenSource />

        <Profiles />

        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

export default App
