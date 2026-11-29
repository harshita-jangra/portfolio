import { Footer } from './components/Footer.jsx'
import { Navbar } from './components/Navbar.jsx'
import { Section, SectionHeading } from './components/Section.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'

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
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:border focus:border-border focus:bg-panel focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>

      <Navbar navItems={NAV_ITEMS} activeSection={activeSection} />

      <main id="main-content" className="blueprint-grid flex-1">
        {/* temporary shell, replaced in a later prompt */}
        <Section id="hero">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Hero
          </h1>
        </Section>

        {/* temporary shell, replaced in a later prompt */}
        <Section id="about">
          <SectionHeading order={1} title="About" />
        </Section>

        {/* temporary shell, replaced in a later prompt */}
        <Section id="skills">
          <SectionHeading order={2} title="Skills" />
        </Section>

        {/* temporary shell, replaced in a later prompt */}
        <Section id="projects">
          <SectionHeading order={3} title="Projects" />
        </Section>

        {/* temporary shell, replaced in a later prompt */}
        <Section id="open-source">
          <SectionHeading order={4} title="Open Source" />
        </Section>

        {/* temporary shell, replaced in a later prompt */}
        <Section id="profiles">
          <SectionHeading order={5} title="Profiles" />
        </Section>

        {/* temporary shell, replaced in a later prompt */}
        <Section id="contact">
          <SectionHeading order={6} title="Contact" />
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default App
