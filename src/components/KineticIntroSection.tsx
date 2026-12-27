import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { CORE_STRENGTHS, PROFILE } from '@/data/portfolioData'

const MANIFESTO_WORDS =
  'Bridging Agriculture Engineering, Artificial Intelligence, Robotics, and Entrepreneurship — turning bold ideas into real-world innovation and empowering the next generation of technology creators.'.split(
    ' ',
  )

const KEY_STATS = [
  { value: '5+', label: 'Years Experience', sub: '3+ Robotics & AI · 2 Admin' },
  { value: '200+', label: 'Student Projects', sub: 'School & College Innovation' },
  { value: '10+', label: 'Sector Builds', sub: 'Customer HW + SW Solutions' },
  { value: '03', label: 'Ventures Founded', sub: 'U Fill · Aspire · Salem IoT' },
]

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = Math.min(1, start + 1.4 / total)
  const opacity = useTransform(progress, [start, end], [0.16, 1])
  const isHighlight =
    word.startsWith('Artificial') ||
    word.startsWith('Intelligence,') ||
    word.startsWith('Robotics,') ||
    word.startsWith('innovation') ||
    word.startsWith('empowering')

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${
        isHighlight ? 'font-serif-editorial italic text-[var(--accent)]' : ''
      }`}
    >
      {word}
    </motion.span>
  )
}

export function KineticIntroSection() {
  const manifestoRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 82%', 'end 48%'],
  })

  return (
    <section id="about" className="relative bg-[var(--bg)] py-28 md:py-40">
      <div className="editorial-container">
        {/* Scroll-Scrubbed Manifesto */}
        <div ref={manifestoRef} className="max-w-5xl">
          <div className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Who I Am · Salem, Tamil Nadu
          </div>

          <h2 className="font-display text-[clamp(2rem,1.25rem+3.4vw,4.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
            {MANIFESTO_WORDS.map((word, idx) => (
              <RevealWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={scrollYProgress}
              />
            ))}
          </h2>
        </div>

        {/* Clean 4-Stat Ribbon */}
        <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-[var(--rule-strong)] pt-12 lg:mt-28 lg:grid-cols-4">
          {KEY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-display text-[clamp(2.8rem,2rem+2.5vw,4.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--ink)]">
                {stat.value}
              </div>
              <div className="mt-3 text-sm font-semibold text-[var(--accent)]">{stat.label}</div>
              <div className="mt-1 text-xs text-[var(--ink-muted)]">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Spacious Who I Am + Vision */}
        <div className="mt-24 grid grid-cols-12 items-start gap-12 lg:mt-32 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 space-y-6 lg:col-span-7"
          >
            <p className="text-lg leading-relaxed text-[var(--ink)] md:text-xl">
              {PROFILE.whoIAm[0]} {PROFILE.whoIAm[1]}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
              {PROFILE.whoIAm[2]} {PROFILE.whoIAm[3]} {PROFILE.whoIAm[4]}
            </p>

            <div className="flex flex-wrap gap-2 pt-3">
              {CORE_STRENGTHS.map((strength) => (
                <span
                  key={strength}
                  className="rounded-full border border-[var(--rule-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs text-[var(--ink-secondary)]"
                >
                  {strength}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 rounded-[28px] bg-[var(--bg-elevated)] p-8 md:p-10 lg:col-span-5"
          >
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
              My Vision
            </div>
            <p className="mt-4 font-serif-editorial text-2xl italic leading-snug text-[var(--ink)] md:text-3xl">
              “{PROFILE.vision.quote}”
            </p>
            <p className="mt-5 text-xs leading-relaxed text-[var(--ink-muted)] md:text-sm">
              {PROFILE.vision.statement} {PROFILE.vision.commitment}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
