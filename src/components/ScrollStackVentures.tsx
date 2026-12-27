import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import type { ShowcaseItem } from '@/data/portfolioData'
import { StackEmblem } from './StackEmblem'

gsap.registerPlugin(ScrollTrigger)

interface ScrollStackVenturesProps {
  items: ShowcaseItem[]
  onSelectItem: (item: ShowcaseItem) => void
}

const EDITORIAL_PREFIXES: Record<string, { prefix: string; main: string }> = {
  'u-fill-academy': { prefix: 'Academy', main: 'U Fill' },
  'salem-iot': { prefix: 'Centre', main: 'Salem IoT' },
  'aspire-academy': { prefix: 'Skills', main: 'Aspire' },
  'multi-sector-projects': { prefix: 'Impact', main: '10+ Builds' },
  'student-projects': { prefix: 'Mentorship', main: '200+ Projects' },
  'otomatiks-leadership': { prefix: 'Leadership', main: 'Otomatiks' },
}

/**
 * Faithful implementation of Codrops StickySections Demo 15:
 * - Full-bleed sticky panels with progressive --offset (0rem, 2rem, 4rem, 6rem, 8rem, 10rem)
 * - Alternating bg-1 / bg-2 surfaces matching Demo 15's sculptural layered spine
 * - Desktop 30% / 1fr grid with oversized left-anchored emblem
 * - GSAP ScrollTrigger scrub rotating & lifting .content__img (yPercent: 10→-60, rotation: 20→-20)
 */
export function ScrollStackVentures({ items, onSelectItem }: ScrollStackVenturesProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.sticky-d15-panel')

      panels.forEach((el) => {
        const img = el.querySelector('.sticky-d15-emblem')
        if (!img) return

        gsap.fromTo(
          img,
          {
            yPercent: 10,
            rotation: 20,
          },
          {
            ease: 'power1',
            yPercent: -60,
            rotation: -20,
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'max',
              scrub: true,
            },
          },
        )
      })
    }, wrap)

    return () => ctx.revert()
  }, [items.length])

  return (
    <section id="ventures" className="relative bg-[var(--bg)]">
      {/* Minimal Intro before Demo 15 Sticky Stack */}
      <div className="editorial-container pb-16 pt-8 md:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              Ventures &amp; Flagship Impact
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,1.25rem+3.4vw,4.3rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
              Stacked{' '}
              <em className="font-serif-editorial font-normal italic text-[var(--ink-muted)]">
                chapters
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--ink-muted)]">
            Scroll through each full-bleed layer — every panel locks in place with a stepped tab
            above it while its emblem rotates smoothly into position.
          </p>
        </div>
      </div>

      {/* Codrops StickySections Variant 15 Wrap */}
      <div ref={wrapRef} className="relative w-full">
        {items.map((item, idx) => {
          const offsetRem = idx * 2
          const isAlt = idx % 2 === 1
          const heading = EDITORIAL_PREFIXES[item.id] ?? { prefix: item.role, main: item.title }

          return (
            <article
              key={item.id}
              onClick={() => onSelectItem(item)}
              style={{
                ['--offset' as string]: `${offsetRem}rem`,
                top: 'var(--offset)',
                height: 'calc(100svh - var(--offset))',
                background: isAlt ? 'var(--stack-bg-2)' : 'var(--stack-bg-1)',
                color: 'var(--stack-ink)',
                zIndex: idx + 1,
              }}
              className="sticky-d15-panel group sticky grid w-full cursor-pointer grid-cols-1 content-center items-center gap-x-[5vw] gap-y-[2vh] overflow-hidden border-t border-white/10 px-6 py-8 md:px-12 lg:grid-cols-[34%_1fr] lg:grid-rows-[1fr_1fr] lg:justify-items-start"
            >
              {/* Subtle stepped tab label visible when subsequent panels stack over it */}
              <div className="pointer-events-none absolute inset-x-6 top-2.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] opacity-60 md:inset-x-12">
                <span>
                  {item.index} — {item.title}
                </span>
                <span>{item.heroMetric}</span>
              </div>

              {/* Left Oversized Rotating Emblem (content__img content__img--large content__img--left) */}
              <div className="sticky-d15-emblem pointer-events-none flex justify-center will-change-transform lg:row-span-2 lg:w-[155%] lg:justify-self-end">
                <StackEmblem
                  kind={item.visualKind}
                  className="h-auto w-[46vw] max-w-[260px] text-[var(--stack-ink)] lg:w-full lg:max-w-[540px]"
                />
              </div>

              {/* Title (content__title, align-self: end on desktop) */}
              <h3 className="self-end text-center font-display text-[clamp(2.2rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.045em] lg:text-left">
                <i className="mr-3 font-serif-editorial font-normal normal-case italic text-[var(--accent)]">
                  {heading.prefix}
                </i>
                {heading.main}
              </h3>

              {/* Description + Minimal Action (content__text content__text--left) */}
              <div className="flex max-w-[520px] flex-col items-center gap-5 self-start text-center lg:items-start lg:text-left">
                <p
                  className="text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--stack-muted)' }}
                >
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectItem(item)
                  }}
                  className="link-underline gap-1.5 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-85"
                >
                  <span>Explore {item.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
