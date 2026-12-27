import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Mail, X } from 'lucide-react'
import { PROFILE, type ShowcaseItem } from '@/data/portfolioData'
import { BlueprintVisual } from './BlueprintVisual'

interface ShowcaseInspectorDrawerProps {
  item: ShowcaseItem | null
  allItems: ShowcaseItem[]
  onClose: () => void
  onSwitchItem: (item: ShowcaseItem) => void
}

type DrawerTab = 'overview' | 'pipeline' | 'highlights'

export function ShowcaseInspectorDrawer({
  item,
  allItems,
  onClose,
  onSwitchItem,
}: ShowcaseInspectorDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('overview')
  const [activeStageIdx, setActiveStageIdx] = useState(0)
  const [prevItemId, setPrevItemId] = useState(item?.id)

  if (item?.id !== prevItemId) {
    setPrevItemId(item?.id)
    setTab('overview')
    setActiveStageIdx(0)
  }

  useEffect(() => {
    if (!item) return
    const currentIdx = allItems.findIndex((p) => p.id === item.id)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && currentIdx >= 0) {
        onSwitchItem(allItems[(currentIdx + 1) % allItems.length])
      }
      if (e.key === 'ArrowLeft' && currentIdx >= 0) {
        onSwitchItem(allItems[(currentIdx - 1 + allItems.length) % allItems.length])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [item, allItems, onClose, onSwitchItem])

  const currentIdx = item ? allItems.findIndex((p) => p.id === item.id) : -1
  const prevItem =
    currentIdx >= 0 ? allItems[(currentIdx - 1 + allItems.length) % allItems.length] : null
  const nextItem = currentIdx >= 0 ? allItems[(currentIdx + 1) % allItems.length] : null

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-[95] flex justify-end"
          role="dialog"
          aria-modal="true"
          data-editorial-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-3xl flex-col bg-[var(--bg)] text-[var(--ink)] shadow-2xl md:m-3 md:h-[calc(100%-24px)] md:overflow-hidden md:rounded-[28px] md:border md:border-[var(--rule-strong)]"
          >
            {/* Top Drawer Header */}
            <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-4 md:px-8">
              <div className="flex items-center gap-3 font-mono-tech text-xs">
                <span className="bg-[var(--accent)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-ink)]">
                  {item.index}
                </span>
                <span className="uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {item.role} · {item.period}
                </span>
              </div>

              <div className="flex items-center gap-4">
                {prevItem && (
                  <button
                    type="button"
                    onClick={() => onSwitchItem(prevItem)}
                    title={`Previous: ${prevItem.title}`}
                    aria-label="Previous item"
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                {nextItem && (
                  <button
                    type="button"
                    onClick={() => onSwitchItem(nextItem)}
                    title={`Next: ${nextItem.title}`}
                    aria-label="Next item"
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inspector"
                  className="ml-1 text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8"
            >
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[var(--ink)] md:text-4xl">
                {item.title}
              </h2>
              <p className="mt-1 font-mono-tech text-xs text-[var(--accent)]">{item.subtitle}</p>

              {/* Drawer Mode Tabs */}
              <div className="mt-6 flex flex-wrap gap-6 border-b border-[var(--rule)] pb-3">
                {(
                  [
                    { id: 'overview', label: '01 · OVERVIEW & FOCUS' },
                    { id: 'pipeline', label: '02 · INTERACTIVE WORKFLOW' },
                    { id: 'highlights', label: '03 · KEY HIGHLIGHTS' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    data-active={tab === t.id}
                    className={`link-underline font-mono-tech text-[11px] tracking-[0.12em] transition-colors ${
                      tab === t.id
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === 'overview' && (
                <div className="mt-6 space-y-6">
                  <BlueprintVisual kind={item.visualKind} />

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {item.metrics.map((m) => (
                      <div key={m.label} className="rounded-2xl bg-[var(--bg-elevated)] p-4">
                        <div className="font-mono-tech text-lg font-semibold text-[var(--accent)]">
                          {m.value}
                        </div>
                        <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink)]">
                          {m.label}
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--ink-muted)]">{m.note}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border border-[var(--rule)] bg-[var(--bg-elevated)] p-4">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                        OBJECTIVE / PURPOSE
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.objective}
                      </p>
                    </div>
                    <div className="border border-[var(--rule)] bg-[var(--bg-elevated)] p-4">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        PRACTICAL APPROACH
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.approach}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      KEY AREAS &amp; DOMAINS
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'pipeline' && (
                <div className="mt-6 space-y-5">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    Select any stage below to inspect the practical workflow &amp; focus:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {item.pipeline.map((node, idx) => {
                      const active = activeStageIdx === idx
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setActiveStageIdx(idx)}
                          className={`border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                              : 'border-[var(--rule)] bg-[var(--bg-panel)] hover:border-[var(--rule-strong)]'
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono-tech text-[11px]">
                            <span className={active ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}>
                              {node.stage}
                            </span>
                            {node.metric && (
                              <span className="text-[10px] text-[var(--ok)]">{node.metric}</span>
                            )}
                          </div>
                          <div className="mt-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                            {node.focus}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {item.pipeline[activeStageIdx] && (
                    <div className="border border-[var(--rule-strong)] bg-[var(--bg-elevated)] p-5">
                      <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                        STAGE DETAIL // {item.pipeline[activeStageIdx].stage}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
                        {item.pipeline[activeStageIdx].detail}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {tab === 'highlights' && (
                <div className="mt-6 space-y-3">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    DISTINGUISHING HIGHLIGHTS
                  </div>
                  {item.highlights.map((h) => (
                    <div
                      key={h.title}
                      className="border border-[var(--rule)] bg-[var(--bg-panel)] p-4"
                    >
                      <div className="font-mono-tech text-xs font-medium text-[var(--ink)]">
                        {h.title}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {h.detail}
                      </p>
                    </div>
                  ))}
                  <div className="border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      FULL SUMMARY
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{item.summary}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-4 md:px-8">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                USE ← / → KEYS TO CYCLE ITEMS
              </span>
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Inquiry about ${item.title}`)}`}
                className="link-underline gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Connect About This</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
