import { Suspense, lazy, useEffect, useState } from 'react'
import { Footer } from './components/Footer.jsx'
import { GlobalAtmosphere } from './components/GlobalAtmosphere.jsx'
import { HeroAboutShowcase } from './components/HeroAboutShowcase.jsx'
import { Loader } from './components/Loader.jsx'
import { Navbar } from './components/Navbar.jsx'
import { SceneAudioController } from './components/SceneAudioController.jsx'
import { ScrollProgress } from './components/ScrollProgress.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'
import { Contact } from './sections/Contact.jsx'
import { OpenSource } from './sections/OpenSource.jsx'
import { Profiles } from './sections/Profiles.jsx'
import { Projects } from './sections/Projects.jsx'
import { Skills } from './sections/Skills.jsx'

const LazyCustomCursor = lazy(() =>
  import('./components/CustomCursor.jsx').then((mod) => ({ default: mod.CustomCursor })),
)
const LazyPageTrace = lazy(() =>
  import('./components/PageTrace.jsx').then((mod) => ({ default: mod.PageTrace })),
)

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = ['hero', ...NAV_ITEMS.map((item) => item.id)]

function readDesktopTraceEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(min-width: 1280px)').matches
}

function readCursorGlowEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return (
    window.matchMedia('(min-width: 768px)').matches &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  const [showPageTrace, setShowPageTrace] = useState(readDesktopTraceEligibility)
  const [showCursorGlow, setShowCursorGlow] = useState(readCursorGlowEligibility)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const widthQuery = window.matchMedia('(min-width: 768px)')
    const traceQuery = window.matchMedia('(min-width: 1280px)')
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncTrace = (event) => setShowPageTrace(event.matches)
    const syncGlow = () =>
      setShowCursorGlow(widthQuery.matches && hoverQuery.matches && !motionQuery.matches)

    widthQuery.addEventListener('change', syncGlow)
    traceQuery.addEventListener('change', syncTrace)
    hoverQuery.addEventListener('change', syncGlow)
    motionQuery.addEventListener('change', syncGlow)

    return () => {
      widthQuery.removeEventListener('change', syncGlow)
      traceQuery.removeEventListener('change', syncTrace)
      hoverQuery.removeEventListener('change', syncGlow)
      motionQuery.removeEventListener('change', syncGlow)
    }
  }, [])

  return (
    <div className="min-h-viewport relative flex flex-col bg-[#050814] text-[#F5F7FF]">
      <GlobalAtmosphere />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded focus:border focus:border-border-ui focus:bg-bg focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>

      <Loader />
      <ScrollProgress />
      <SceneAudioController />
      {showCursorGlow && (
        <Suspense fallback={null}>
          <LazyCustomCursor />
        </Suspense>
      )}
      {showPageTrace && (
        <Suspense fallback={null}>
          <LazyPageTrace />
        </Suspense>
      )}

      <Navbar navItems={NAV_ITEMS} activeSection={activeSection} />

      <main id="main-content" className="relative z-10 flex-1">
        <HeroAboutShowcase />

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
