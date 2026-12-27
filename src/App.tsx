import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './sections/Hero'
import { SHOWCASE_ITEMS, type ShowcaseItem } from '@/data/portfolioData'
import { FloatingGlassNav } from './components/FloatingGlassNav'
import { KineticIntroSection } from './components/KineticIntroSection'
import { ScrollStackVentures } from './components/ScrollStackVentures'
import { InteractiveDomainsStage } from './components/InteractiveDomainsStage'
import { ScrubbedJourneyTimeline } from './components/ScrubbedJourneyTimeline'
import { MagneticContactCurtain } from './components/MagneticContactCurtain'
import { ShowcaseInspectorDrawer } from './components/ShowcaseInspectorDrawer'
import { DossierModal } from './components/DossierModal'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_ITEMS = SHOWCASE_ITEMS.filter((item) => item.featured)

export function App() {
  const [theme, setTheme] = useState<'ink' | 'paper'>(() => {
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute('data-theme')
      if (attr === 'paper' || attr === 'ink') return attr
    }
    return 'ink'
  })
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null)
  const [dossierOpen, setDossierOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [showNav, setShowNav] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'ink' ? 'paper' : 'ink'
      document.documentElement.setAttribute('data-theme', next)
      try {
        localStorage.setItem('mb-theme', next)
      } catch {
        // ignore storage errors
      }
      return next
    })
  }, [])

  // Smooth Lenis engine synced with GSAP ScrollTrigger for Demo 15 sticky stack
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      const onNativeScroll = () => setShowNav(window.scrollY > window.innerHeight * 0.65)
      window.addEventListener('scroll', onNativeScroll, { passive: true })
      onNativeScroll()
      return () => window.removeEventListener('scroll', onNativeScroll)
    }

    const lenis = new Lenis({
      lerp: 0.2,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const onScroll = (e: Lenis) => {
      ScrollTrigger.update()
      setShowNav(e.scroll > window.innerHeight * 0.65)
    }

    lenis.on('scroll', onScroll)

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause background scroll while drawer or dossier modal is open
  useEffect(() => {
    const locked = Boolean(selectedItem || dossierOpen)
    if (locked) {
      lenisRef.current?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      lenisRef.current?.start()
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [selectedItem, dossierOpen])

  // Track active viewport section
  useEffect(() => {
    const ids = ['home', 'about', 'ventures', 'domains', 'journey', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px' },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    const offset = sectionId === 'home' ? 0 : -24
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="relative min-h-screen">
      {/* Existing Hero Section — strictly unmodified */}
      <div id="home">
        <Hero />
      </div>

      {/* Clean Editorial Portfolio Below Hero */}
      <div className="editorial-shell relative">
        <FloatingGlassNav
          visible={showNav}
          theme={theme}
          activeSection={activeSection}
          onToggleTheme={toggleTheme}
          onOpenDossier={() => setDossierOpen(true)}
          onNavigate={scrollToSection}
        />

        <main>
          <KineticIntroSection />

          <ScrollStackVentures items={FEATURED_ITEMS} onSelectItem={setSelectedItem} />

          <InteractiveDomainsStage onSelectItem={setSelectedItem} />

          <ScrubbedJourneyTimeline />
        </main>

        <MagneticContactCurtain
          onOpenDossier={() => setDossierOpen(true)}
          onNavigate={scrollToSection}
        />
      </div>

      <ShowcaseInspectorDrawer
        item={selectedItem}
        allItems={SHOWCASE_ITEMS}
        onClose={() => setSelectedItem(null)}
        onSwitchItem={setSelectedItem}
      />

      <DossierModal open={dossierOpen} onClose={() => setDossierOpen(false)} />
    </div>
  )
}

export default App
