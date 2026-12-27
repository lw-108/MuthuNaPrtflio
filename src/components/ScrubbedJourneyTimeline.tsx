import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Award, GraduationCap, Briefcase } from 'lucide-react'
import { AWARDS, EDUCATION, EXPERIENCES } from '@/data/portfolioData'

export function ScrubbedJourneyTimeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  return (
    <section id="journey" className="relative z-20 bg-[var(--bg)] py-28 md:py-40">
      <div className="editorial-container">
        {/* Heading */}
        <div className="mb-16 max-w-2xl md:mb-24">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Career, Education &amp; Recognition
          </div>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,1.25rem+3.4vw,4.3rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
            The path{' '}
            <em className="font-serif-editorial font-normal italic text-[var(--ink-muted)]">
              so far
            </em>
          </h2>
        </div>

        {/* Scroll-Drawn Vertical Spine */}
        <div ref={timelineRef} className="relative pl-8 md:pl-14">
          {/* Background track */}
          <div className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--rule-strong)] md:left-4" />
          {/* Scroll-drawn vermilion progress line */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-[var(--accent)] md:left-4"
          />

          <div className="space-y-16 md:space-y-20">
            {/* Professional Experience Milestones */}
            {EXPERIENCES.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span className="absolute -left-[29px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg)] ring-2 ring-[var(--accent)] md:-left-[47px]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>

                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-12 md:col-span-4">
                    <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink)] md:text-3xl">
                      {exp.role}
                    </h3>
                    <div className="mt-1 text-sm text-[var(--ink-muted)]">{exp.organization}</div>
                  </div>

                  <div className="col-span-12 space-y-4 md:col-span-8">
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
                      {exp.summary}
                    </p>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-muted)] md:text-sm"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Education Milestones */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <span className="absolute -left-[29px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg)] ring-2 ring-[var(--rule-strong)] md:-left-[47px]">
                <span className="h-2 w-2 rounded-full bg-[var(--ink)]" />
              </span>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-4">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Academic Foundation</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink)] md:text-3xl">
                    Education
                  </h3>
                  <div className="mt-1 text-sm text-[var(--ink-muted)]">Salem, Tamil Nadu</div>
                </div>

                <div className="col-span-12 space-y-6 md:col-span-8">
                  {EDUCATION.map((ed) => (
                    <div
                      key={ed.id}
                      className="border-b border-[var(--rule)] pb-5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-lg font-bold text-[var(--ink)]">
                          {ed.degree}
                        </h4>
                        {ed.period && (
                          <span className="font-mono-tech text-xs text-[var(--accent)]">
                            {ed.period}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs font-medium text-[var(--ink-secondary)] md:text-sm">
                        {ed.institution} · {ed.location}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {ed.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Two Sculptural Floating Award Cards */}
        <div className="mt-24 grid gap-6 md:grid-cols-2 lg:mt-32">
          {AWARDS.map((award, idx) => (
            <motion.div
              key={award.code}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className={`relative overflow-hidden rounded-[28px] p-8 shadow-[var(--shadow-card)] md:p-10 ${
                idx === 0
                  ? 'bg-gradient-to-br from-[#181715] to-[#11100e] text-[#f5f2eb] ring-1 ring-white/10'
                  : 'bg-gradient-to-br from-[#d94620] to-[#f2643a] text-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] opacity-75">
                  Recognition {award.code}
                </span>
                <Award className="h-6 w-6 opacity-90" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight tracking-tight md:text-3xl">
                {award.title}
              </h3>
              <div className="mt-2 font-serif-editorial text-xl italic opacity-85">
                {award.issuer}
                {award.event ? ` — ${award.event}` : ''}
              </div>
              <p className="mt-5 text-sm leading-relaxed opacity-80">{award.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
