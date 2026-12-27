import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, Cpu, Globe2, Layers, Sparkles } from 'lucide-react'
import { EXPERTISE_GROUPS, SHOWCASE_ITEMS, type ShowcaseItem } from '@/data/portfolioData'

interface InteractiveDomainsStageProps {
  onSelectItem: (item: ShowcaseItem) => void
}

const DOMAIN_META: Record<
  string,
  {
    shortTitle: string
    Icon: typeof Cpu
    surface: string
    ink: string
    muted: string
    accent: string
    pillBg: string
    linkedId: string
  }
> = {
  'robotics-embedded': {
    shortTitle: 'Robotics & Embedded',
    Icon: Cpu,
    surface: '#141311',
    ink: '#f5f2eb',
    muted: 'rgba(245,242,235,0.68)',
    accent: '#f0552c',
    pillBg: 'rgba(240,85,44,0.16)',
    linkedId: 'domain-embedded-iot',
  },
  'ai-tech': {
    shortTitle: 'AI & Technology',
    Icon: Sparkles,
    surface: '#e3dacb',
    ink: '#171411',
    muted: 'rgba(23,20,17,0.68)',
    accent: '#d63e18',
    pillBg: 'rgba(23,20,17,0.08)',
    linkedId: 'u-fill-academy',
  },
  'iot-hardware': {
    shortTitle: 'IoT & Hardware',
    Icon: Layers,
    surface: '#d94620',
    ink: '#ffffff',
    muted: 'rgba(255,255,255,0.84)',
    accent: '#ffffff',
    pillBg: 'rgba(255,255,255,0.18)',
    linkedId: 'salem-iot',
  },
  'software-apps': {
    shortTitle: 'Software & Apps',
    Icon: Compass,
    surface: '#1e2124',
    ink: '#f2f4f6',
    muted: 'rgba(242,244,246,0.68)',
    accent: '#ff8a63',
    pillBg: 'rgba(255,255,255,0.1)',
    linkedId: 'domain-edtech-apps',
  },
  'agri-geo': {
    shortTitle: 'Agri & Geospatial',
    Icon: Globe2,
    surface: '#2b241d',
    ink: '#f7efe3',
    muted: 'rgba(247,239,227,0.7)',
    accent: '#e5a957',
    pillBg: 'rgba(229,169,87,0.16)',
    linkedId: 'domain-agriculture',
  },
}

const STUDENT_DOMAINS = [
  { id: 'domain-science', label: 'Science & Exhibition' },
  { id: 'domain-agriculture', label: 'Agriculture Engineering' },
  { id: 'domain-mechanical', label: 'Mechanical Engineering' },
  { id: 'otomatiks-leadership', label: 'Robotics & Automation' },
  { id: 'domain-embedded-iot', label: 'Electronics & Embedded' },
  { id: 'salem-iot', label: 'IoT-Based Projects' },
  { id: 'domain-edtech-apps', label: 'Educational & Innovative Tech' },
]

/**
 * Horizontal Kinetic Expanding Folio Gallery:
 * Five full-height architectural slats that expand smoothly with spring physics
 * on hover or click (vertical accordion on mobile).
 */
export function InteractiveDomainsStage({ onSelectItem }: InteractiveDomainsStageProps) {
  const [activeId, setActiveId] = useState(EXPERTISE_GROUPS[0].id)

  const openLinked = (id: string) => {
    const found = SHOWCASE_ITEMS.find((item) => item.id === id)
    if (found) onSelectItem(found)
  }

  return (
    <section
      id="domains"
      className="relative z-20 bg-[var(--bg-elevated)] py-28 md:py-36"
    >
      <div className="editorial-container">
        {/* Minimal Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              Interactive Expertise Folios
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,1.25rem+3.4vw,4.3rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
              Five technical{' '}
              <em className="font-serif-editorial font-normal italic text-[var(--ink-muted)]">
                disciplines
              </em>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-[var(--ink-muted)]">
            Hover or tap any vertical folio to unfold its focus, tools, and related builds.
          </p>
        </div>

        {/* Desktop Kinetic Expanding Slats */}
        <div className="hidden h-[540px] gap-3 lg:flex">
          {EXPERTISE_GROUPS.map((group, idx) => {
            const isActive = group.id === activeId
            const meta = DOMAIN_META[group.id]
            const Icon = meta.Icon
            const num = String(idx + 1).padStart(2, '0')

            return (
              <motion.div
                key={group.id}
                layout
                onMouseEnter={() => {
                  if (!isActive) setActiveId(group.id)
                }}
                onClick={() => setActiveId(group.id)}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                style={{
                  flex: isActive ? 3.8 : 0.72,
                  backgroundColor: meta.surface,
                  color: meta.ink,
                }}
                className="relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
              >
                {/* Monumental background index numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-3 select-none font-display text-[13rem] font-extrabold leading-none opacity-[0.06]"
                >
                  {num}
                </span>

                {/* Top row: number + icon */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-xs tracking-[0.2em]"
                    style={{ color: isActive ? meta.accent : meta.muted }}
                  >
                    {num}
                  </span>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: meta.pillBg, color: meta.accent }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                </div>

                {/* Collapsed vertical rotated label */}
                {!isActive && (
                  <div className="relative z-10 flex flex-1 items-center justify-center py-4">
                    <span
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                        color: meta.ink,
                      }}
                      className="whitespace-nowrap font-display text-lg font-bold tracking-tight opacity-85"
                    >
                      {meta.shortTitle}
                    </span>
                  </div>
                )}

                {/* Expanded Folio Content */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={group.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 flex flex-1 flex-col justify-end gap-6"
                    >
                      <div>
                        <div
                          className="font-mono-tech text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: meta.accent }}
                        >
                          {group.items.length} Core Capabilities
                        </div>
                        <h3 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight xl:text-4xl">
                          {group.title}
                        </h3>
                        <p
                          className="mt-3 max-w-md text-sm leading-relaxed"
                          style={{ color: meta.muted }}
                        >
                          {group.note}
                        </p>
                      </div>

                      {/* Clean floating capability pills */}
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item.name}
                            style={{ backgroundColor: meta.pillBg, color: meta.ink }}
                            className="rounded-full px-3.5 py-2 text-xs font-medium backdrop-blur-sm"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            openLinked(meta.linkedId)
                          }}
                          style={{ color: meta.accent }}
                          className="link-underline gap-1.5 text-xs font-semibold uppercase tracking-[0.1em]"
                        >
                          <span>Inspect Related Work</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile / Tablet Sleek Vertical Accordion */}
        <div className="flex flex-col gap-3 lg:hidden">
          {EXPERTISE_GROUPS.map((group, idx) => {
            const isActive = group.id === activeId
            const meta = DOMAIN_META[group.id]
            const Icon = meta.Icon
            const num = String(idx + 1).padStart(2, '0')

            return (
              <div
                key={group.id}
                onClick={() => setActiveId(group.id)}
                style={{ backgroundColor: meta.surface, color: meta.ink }}
                className="cursor-pointer overflow-hidden rounded-[24px] p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-tech text-xs" style={{ color: meta.accent }}>
                      {num}
                    </span>
                    <h3 className="font-display text-lg font-bold leading-tight">{group.title}</h3>
                  </div>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: meta.pillBg, color: meta.accent }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-sm leading-relaxed" style={{ color: meta.muted }}>
                        {group.note}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item.name}
                            style={{ backgroundColor: meta.pillBg, color: meta.ink }}
                            className="rounded-full px-3 py-1.5 text-xs font-medium"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          openLinked(meta.linkedId)
                        }}
                        style={{ color: meta.accent }}
                        className="link-underline mt-5 gap-1.5 text-xs font-semibold uppercase tracking-[0.1em]"
                      >
                        <span>Inspect Work</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Calm Student Project Domain Index */}
        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            200+ Student Domains:
          </span>
          {STUDENT_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => openLinked(domain.id)}
              className="link-underline gap-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>{domain.label}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
