import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from 'lucide-react'
import mbLogo from '@/assets/mb.png'

interface FloatingGlassNavProps {
  visible: boolean
  theme: 'ink' | 'paper'
  activeSection: string
  onToggleTheme: () => void
  onOpenDossier: () => void
  onNavigate: (sectionId: string) => void
}

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'domains', label: 'Expertise' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export function FloatingGlassNav({
  visible,
  theme,
  activeSection,
  onToggleTheme,
  onOpenDossier,
  onNavigate,
}: FloatingGlassNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (id: string) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <div
      className={`no-print pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex w-full max-w-[780px] items-center justify-between gap-4 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-glass)] px-5 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl md:w-auto md:gap-7"
      >
        {/* Brand Logo (mb.png) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Muthubalaji M — scroll to top"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#c04a0f] to-[#f0552c] p-1.5">
            <img src={mbLogo} alt="MB Logo" className="h-full w-full object-contain" />
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-[var(--ink)] lg:inline">
            Muthubalaji
          </span>
        </button>

        {/* Clean Hover-Underline Links */}
        <div className="hidden items-center gap-5 md:flex">
          {LINKS.map((link) => {
            const active = activeSection === link.id
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                data-active={active}
                className={`link-underline text-xs font-medium transition-colors ${
                  active ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
              </button>
            )
          })}
        </div>

        {/* Minimal Right Actions */}
        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={onOpenDossier}
            className="link-underline gap-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Dossier</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'ink' ? 'light' : 'dark'} theme`}
            className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            {theme === 'ink' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="text-[var(--ink)] md:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto mt-2 flex w-full max-w-[380px] flex-col items-start gap-2 rounded-2xl border border-[var(--rule-strong)] bg-[var(--bg-glass)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-2xl md:hidden"
          >
            {LINKS.map((link) => {
              const active = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  data-active={active}
                  className={`link-underline gap-2 text-base font-medium transition-colors ${
                    active ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
