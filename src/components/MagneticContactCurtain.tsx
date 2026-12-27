import { useState } from 'react'
import { ArrowRight, Check, FileText } from 'lucide-react'
import mbLogo from '@/assets/mb.png'
import { PROFILE, VENTURES_SUMMARY } from '@/data/portfolioData'

interface MagneticContactCurtainProps {
  onOpenDossier: () => void
  onNavigate: (sectionId: string) => void
}

export function MagneticContactCurtain({
  onOpenDossier,
  onNavigate,
}: MagneticContactCurtainProps) {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const handleCopy = async (value: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value)
      if (type === 'email') {
        setCopiedEmail(true)
        window.setTimeout(() => setCopiedEmail(false), 2000)
      } else {
        setCopiedPhone(true)
        window.setTimeout(() => setCopiedPhone(false), 2000)
      }
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <footer
      id="contact"
      className="relative z-20 flex min-h-[88svh] w-full flex-col justify-between bg-black px-5 pb-6 pt-24 text-white md:px-10 md:pb-7 md:pt-32"
    >
      {/* Upper Asymmetric CTA Split */}
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-12 items-end gap-12 pt-8 md:pt-14">
        {/* Left: Crisp Two-Line Headline + Outlined Pill CTAs */}
        <div className="col-span-12 space-y-8 md:col-span-8">
          <h2 className="font-sans text-[clamp(2.5rem,5.4vw,5.2rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white">
            Let&apos;s build
            <br />
            something innovative
          </h2>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={`tel:${PROFILE.phoneHref}`}
              onClick={() => handleCopy(PROFILE.phone, 'phone')}
              className="link-underline gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:text-[#f0552c]"
            >
              <span>{copiedPhone ? 'Number Copied' : 'Book a Call'}</span>
              {copiedPhone ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5" />
              )}
            </a>

            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="link-underline gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:text-[#f0552c]"
            >
              <span>{copiedEmail ? 'Email Copied' : 'Drop an Email'}</span>
              {copiedEmail ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <span className="text-xs leading-none">@</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenDossier}
              className="link-underline gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-[#f0552c]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Dossier</span>
            </button>
          </div>

          <p className="font-mono-tech text-[11px] tracking-[0.06em] text-white/45">
            {PROFILE.email} &nbsp;·&nbsp; {PROFILE.phone}
          </p>
        </div>

        {/* Right: Clean Stacked Ventures / Navigation Column */}
        <div className="col-span-12 flex flex-col items-start gap-2 md:col-span-4 md:items-end md:pb-2">
          <div className="flex flex-col items-start gap-1.5 text-left md:text-right">
            {VENTURES_SUMMARY.map((venture) => (
              <button
                key={venture.name}
                type="button"
                onClick={() => onNavigate('ventures')}
                className="link-underline text-lg font-normal leading-snug tracking-[-0.015em] text-white/90 transition-colors hover:text-[#f0552c] md:text-xl"
              >
                {venture.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Monumental Edge-to-Edge "MUTHU BALAJI" Wordmark + Meta Row */}
      <div className="mt-16 w-full md:mt-20">
        <div className="w-full overflow-hidden" aria-label="Muthu Balaji">
          <svg
            viewBox="0 0 1200 132"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="MUTHU BALAJI"
          >
            <text
              x="600"
              y="116"
              textAnchor="middle"
              fill="#FFFFFF"
              textLength="1194"
              lengthAdjust="spacingAndGlyphs"
              style={{
                fontFamily: "'Outfit', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 900,
                fontSize: '148px',
                letterSpacing: '-0.04em',
              }}
            >
              MUTHU BALAJI
            </text>
          </svg>
        </div>

        {/* Minimal 3-Column Bottom Attribution Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[11px] text-white/60 md:mt-5">
          <span>©{new Date().getFullYear()} — {PROFILE.name}</span>

          <span className="hidden sm:inline">{PROFILE.shortRole}</span>

          <div className="flex items-center gap-4">
            <span>{PROFILE.location}</span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to top"
              title="Back to top"
              className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-[4px] bg-white p-1 transition-transform hover:scale-110"
            >
              <img src={mbLogo} alt="MB" className="h-full w-full object-contain invert" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
