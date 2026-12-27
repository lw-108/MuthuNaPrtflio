import type { ShowcaseItem } from '@/data/portfolioData'

interface StackEmblemProps {
  kind: ShowcaseItem['visualKind']
  className?: string
}

/**
 * Circular sacred-geometry inspired technical emblems crafted specifically
 * for the rotating left-anchored parallax in Codrops StickySections Demo 15.
 */
export function StackEmblem({ kind, className = '' }: StackEmblemProps) {
  const stroke = 'currentColor'
  const accent = 'var(--accent)'

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Shared outer precision ring & ticks */}
      <circle cx="200" cy="200" r="184" stroke={stroke} strokeOpacity="0.22" strokeWidth="1" />
      <circle cx="200" cy="200" r="168" stroke={stroke} strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 8" />

      {kind === 'ufill' && (
        <g>
          {/* 7-pointed orbital academy constellation */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const angle = (i * Math.PI * 2) / 7 - Math.PI / 2
            const cx = 200 + Math.cos(angle) * 98
            const cy = 200 + Math.sin(angle) * 98
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="58" stroke={stroke} strokeOpacity="0.32" strokeWidth="1.2" />
                <circle cx={cx} cy={cy} r="5" fill={i % 2 === 0 ? accent : stroke} fillOpacity="0.9" />
              </g>
            )
          })}
          <circle cx="200" cy="200" r="46" stroke={accent} strokeWidth="2" />
          <circle cx="200" cy="200" r="12" fill={accent} />
        </g>
      )}

      {kind === 'salemiot' && (
        <g>
          {/* Concentric wireless IoT pulse & radial PCB nodes */}
          {[56, 92, 128, 156].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              stroke={i === 1 ? accent : stroke}
              strokeOpacity={i === 1 ? '0.9' : '0.28'}
              strokeWidth={i === 1 ? '2' : '1.1'}
              strokeDasharray={i === 2 ? '8 10' : undefined}
            />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              <line x1="200" y1="44" x2="200" y2="144" stroke={stroke} strokeOpacity="0.38" strokeWidth="1.2" />
              <circle cx="200" cy="44" r="5" fill={deg % 90 === 0 ? accent : stroke} />
            </g>
          ))}
          <rect x="174" y="174" width="52" height="52" rx="6" transform="rotate(45 200 200)" stroke={accent} strokeWidth="2" />
          <circle cx="200" cy="200" r="8" fill={accent} />
        </g>
      )}

      {kind === 'aspire' && (
        <g>
          {/* Expanding lotus / voice harmony waves */}
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <ellipse
              key={deg}
              cx="200"
              cy="200"
              rx="148"
              ry="48"
              transform={`rotate(${deg} 200 200)`}
              stroke={deg === 60 ? accent : stroke}
              strokeOpacity={deg === 60 ? '0.85' : '0.28'}
              strokeWidth={deg === 60 ? '1.8' : '1.1'}
            />
          ))}
          <circle cx="200" cy="200" r="32" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="9" fill={accent} />
        </g>
      )}

      {kind === 'sector' && (
        <g>
          {/* Nested isometric engineering hexagons */}
          {[144, 114, 84, 54].map((r, i) => {
            const pts = [0, 1, 2, 3, 4, 5]
              .map((k) => {
                const a = (k * Math.PI) / 3 + (i % 2 === 1 ? Math.PI / 6 : 0)
                return `${200 + Math.cos(a) * r},${200 + Math.sin(a) * r}`
              })
              .join(' ')
            return (
              <polygon
                key={r}
                points={pts}
                stroke={i === 1 ? accent : stroke}
                strokeOpacity={i === 1 ? '0.9' : '0.35'}
                strokeWidth={i === 1 ? '2' : '1.2'}
              />
            )
          })}
          {[0, 60, 120].map((deg) => (
            <line
              key={deg}
              x1="56"
              y1="200"
              x2="344"
              y2="200"
              transform={`rotate(${deg} 200 200)`}
              stroke={stroke}
              strokeOpacity="0.18"
              strokeWidth="1"
            />
          ))}
          <circle cx="200" cy="200" r="10" fill={accent} />
        </g>
      )}

      {kind === 'student' && (
        <g>
          {/* 12-petal radial mentorship starburst */}
          {Array.from({ length: 12 }).map((_, i) => {
            const deg = i * 30
            return (
              <g key={deg} transform={`rotate(${deg} 200 200)`}>
                <path
                  d="M200 200 L182 88 L200 50 L218 88 Z"
                  stroke={i % 3 === 0 ? accent : stroke}
                  strokeOpacity={i % 3 === 0 ? '0.9' : '0.28'}
                  strokeWidth="1.2"
                />
                <circle cx="200" cy="50" r={i % 3 === 0 ? '5' : '2.5'} fill={i % 3 === 0 ? accent : stroke} />
              </g>
            )
          })}
          <circle cx="200" cy="200" r="40" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="200" cy="200" r="12" fill={accent} />
        </g>
      )}

      {kind !== 'ufill' &&
        kind !== 'salemiot' &&
        kind !== 'aspire' &&
        kind !== 'sector' &&
        kind !== 'student' && (
          <g>
            {/* Precision robotics gear & compass rings */}
            <circle cx="200" cy="200" r="134" stroke={stroke} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="14 10" />
            <circle cx="200" cy="200" r="102" stroke={accent} strokeOpacity="0.9" strokeWidth="2" />
            <circle cx="200" cy="200" r="68" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 200 200)`}>
                <line x1="200" y1="36" x2="200" y2="74" stroke={deg % 90 === 0 ? accent : stroke} strokeWidth={deg % 90 === 0 ? '2.5' : '1.2'} />
                <polygon points="200,108 214,132 186,132" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.1" />
              </g>
            ))}
            <circle cx="200" cy="200" r="24" stroke={accent} strokeWidth="2" />
            <circle cx="200" cy="200" r="7" fill={accent} />
          </g>
        )}
    </svg>
  )
}
