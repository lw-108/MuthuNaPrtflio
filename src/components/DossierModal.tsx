import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Printer, X } from 'lucide-react'
import {
  AWARDS,
  CORE_STRENGTHS,
  EDUCATION,
  EXPERIENCES,
  EXPERTISE_GROUPS,
  PROFILE,
  VENTURES_SUMMARY,
} from '@/data/portfolioData'

interface DossierModalProps {
  open: boolean
  onClose: () => void
}

export function DossierModal({ open, onClose }: DossierModalProps) {
  const [view, setView] = useState<'profile' | 'ventures' | 'expertise'>('profile')

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          data-editorial-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col border border-[var(--rule-strong)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-3.5">
              <div className="flex flex-wrap gap-6">
                {(
                  [
                    { id: 'profile', label: 'Complete Profile' },
                    { id: 'ventures', label: 'Ventures & Projects' },
                    { id: 'expertise', label: 'Skills & Strengths' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    data-active={view === tab.id}
                    className={`link-underline font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      view === tab.id
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="link-underline gap-1.5 font-mono-tech text-[11px] text-[var(--accent)]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dossier"
                  className="text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 md:p-8"
            >
              {view === 'profile' && (
                <div className="space-y-6 text-sm">
                  <div className="border-b border-[var(--rule-strong)] pb-4">
                    <h2 className="font-display text-3xl font-extrabold uppercase">
                      {PROFILE.upperName}
                    </h2>
                    <div className="mt-1 font-mono-tech text-xs text-[var(--accent)]">
                      {PROFILE.roleHeadline}
                    </div>
                    <p className="mt-1 font-serif-editorial text-lg italic text-[var(--ink-secondary)]">
                      {PROFILE.tagline}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      <span>{PROFILE.email}</span>
                      <span>·</span>
                      <span>{PROFILE.phone}</span>
                      <span>·</span>
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      PROFESSIONAL EXPERIENCE
                    </h3>
                    <div className="mt-3 space-y-4">
                      {EXPERIENCES.map((e) => (
                        <div key={e.id}>
                          <div className="flex flex-wrap justify-between font-semibold">
                            <span>
                              {e.role} — {e.organization}
                            </span>
                            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                              {e.period}
                            </span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-[var(--ink-secondary)]">
                            {e.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-6 border-t border-[var(--rule)] pt-4 md:grid-cols-2">
                    <div>
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                        EDUCATION
                      </h3>
                      <div className="mt-2 space-y-3 text-xs">
                        {EDUCATION.map((ed) => (
                          <div key={ed.id}>
                            <p className="font-semibold text-[var(--ink)]">
                              {ed.degree} {ed.period ? `(${ed.period})` : ''}
                            </p>
                            <p className="text-[var(--ink-secondary)]">
                              {ed.institution}, {ed.location}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                        AWARDS &amp; RECOGNITION
                      </h3>
                      <ul className="mt-2 space-y-3 text-xs text-[var(--ink-secondary)]">
                        {AWARDS.map((a) => (
                          <li key={a.code}>
                            <strong className="text-[var(--ink)]">{a.title}</strong>
                            <div>
                              {a.issuer}
                              {a.event ? ` (${a.event})` : ''}
                            </div>
                            <div className="mt-0.5 text-[var(--ink-muted)]">{a.detail}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-[var(--rule)] pt-4">
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      MY VISION
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {PROFILE.vision.statement} {PROFILE.vision.quote} {PROFILE.vision.commitment}
                    </p>
                  </div>
                </div>
              )}

              {view === 'ventures' && (
                <div className="space-y-6">
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      ENTREPRENEURSHIP &amp; PROJECT IMPACT
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      3 Ventures · 10+ Multi-Sector · 200+ Student Projects
                    </h3>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {VENTURES_SUMMARY.map((v) => (
                      <div
                        key={v.name}
                        className="border border-[var(--rule-strong)] bg-[var(--bg-elevated)] p-4"
                      >
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
                          {v.role}
                        </div>
                        <h4 className="mt-1 font-display text-lg font-bold">{v.name}</h4>
                        <p className="mt-1 text-xs text-[var(--ink-muted)]">{v.tagline}</p>
                        <ul className="mt-3 space-y-1 text-xs text-[var(--ink-secondary)]">
                          {v.areas.map((a) => (
                            <li key={a}>• {a}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="border border-[var(--rule)] bg-[var(--bg-panel)] p-4">
                      <div className="font-mono-tech text-sm font-semibold text-[var(--accent)]">
                        10+ Projects Across Different Sectors
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        Focused on understanding practical requirements, designing suitable solutions,
                        integrating hardware and software, and transforming ideas into functional
                        applications.
                      </p>
                    </div>
                    <div className="border border-[var(--rule)] bg-[var(--bg-panel)] p-4">
                      <div className="font-mono-tech text-sm font-semibold text-[var(--accent)]">
                        200+ Student Projects
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        School &amp; college builds spanning Science Exhibitions, Agriculture
                        Engineering, Mechanical Engineering, Robotics &amp; Automation, Electronics &amp;
                        Embedded, IoT, and Educational Tech.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {view === 'expertise' && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {EXPERTISE_GROUPS.map((g) => (
                      <div
                        key={g.id}
                        className="border border-[var(--rule)] bg-[var(--bg-elevated)] p-4"
                      >
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
                          {g.title}
                        </div>
                        <ul className="mt-2 space-y-1 text-xs text-[var(--ink-secondary)]">
                          {g.items.map((i) => (
                            <li key={i.name}>• {i.name}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-[var(--rule)] pt-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      CORE STRENGTHS
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CORE_STRENGTHS.map((s) => (
                        <span
                          key={s}
                          className="border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
