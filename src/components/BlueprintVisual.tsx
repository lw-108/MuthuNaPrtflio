import type { ShowcaseItem } from '@/data/portfolioData'

interface BlueprintVisualProps {
  kind: ShowcaseItem['visualKind']
  compact?: boolean
}

function BlueprintFrame({
  kind,
  heightClass,
  children,
}: {
  kind: ShowcaseItem['visualKind']
  heightClass: string
  children: React.ReactNode
}) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
    >
      <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${kind}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--rule)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="420" height="210" fill={`url(#grid-${kind})`} />
        {children}
      </svg>
    </div>
  )
}

export function BlueprintVisual({ kind, compact = false }: BlueprintVisualProps) {
  const heightClass = compact ? 'h-32' : 'h-52 md:h-60'

  switch (kind) {
    case 'ufill':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            U FILL ACADEMY // 07 TECHNICAL LEARNING TRACKS
          </text>
          {/* Central hub + 7 orbiting nodes */}
          <circle cx="210" cy="106" r="56" fill="none" stroke="var(--rule-strong)" strokeDasharray="3 4" />
          {[
            { x: 210, y: 50, l: 'AI' },
            { x: 262, y: 74, l: 'ROBOTICS' },
            { x: 264, y: 128, l: 'IoT' },
            { x: 210, y: 162, l: 'EMBEDDED' },
            { x: 156, y: 128, l: 'APP DEV' },
            { x: 158, y: 74, l: 'ANIMATION' },
            { x: 90, y: 106, l: 'ABACUS' },
          ].map((n) => (
            <g key={n.l}>
              <line x1="210" y1="106" x2={n.x} y2={n.y} stroke="var(--rule-strong)" strokeWidth="1" />
              <circle cx={n.x} cy={n.y} r="6.5" fill="var(--bg-panel)" stroke="var(--accent)" strokeWidth="1.5" />
              <text
                x={n.x}
                y={n.y - 11}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="8.5"
                fontFamily="Outfit, sans-serif"
              >
                {n.l}
              </text>
            </g>
          ))}
          <circle cx="210" cy="106" r="18" fill="var(--accent)" />
          <text x="210" y="110" textAnchor="middle" fill="var(--accent-ink)" fontSize="9" fontWeight="700" fontFamily="Outfit, sans-serif">
            UFA
          </text>
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            PRACTICAL SKILL DEVELOPMENT · CREATIVITY · PROBLEM SOLVING
          </text>
        </BlueprintFrame>
      )

    case 'salemiot':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            SALEM IoT // PROJECT DEVELOPMENT CENTRE TOPOLOGY
          </text>
          {/* Microcontroller chip center */}
          <rect x="165" y="72" width="90" height="66" fill="var(--bg-panel)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="210" y="102" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="700" fontFamily="Outfit, sans-serif">
            MCU / IoT
          </text>
          <text x="210" y="117" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="Outfit, sans-serif">
            SALEM HUB
          </text>
          {/* Pins left/right */}
          {[82, 97, 112, 127].map((y) => (
            <g key={y}>
              <line x1="120" y1={y} x2="165" y2={y} stroke="var(--ink-muted)" strokeWidth="1.2" />
              <circle cx="116" cy={y} r="3" fill="var(--accent)" />
              <line x1="255" y1={y} x2="300" y2={y} stroke="var(--ink-muted)" strokeWidth="1.2" />
              <circle cx="304" cy={y} r="3" fill="var(--ok)" />
            </g>
          ))}
          <text x="32" y="108" fill="var(--ink-secondary)" fontSize="9" fontFamily="Outfit, sans-serif">SENSORS</text>
          <text x="316" y="108" fill="var(--ink-secondary)" fontSize="9" fontFamily="Outfit, sans-serif">ACTUATORS</text>
          {/* Wireless arcs */}
          <path d="M 192 58 Q 210 42 228 58" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <path d="M 182 50 Q 210 26 238 50" fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.2" />
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            PROTOTYPING · PRACTICAL IMPLEMENTATION · TECHNICAL SUPPORT
          </text>
        </BlueprintFrame>
      )

    case 'aspire':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            ASPIRE ACADEMY // COMMUNICATION &amp; CONFIDENCE GROWTH
          </text>
          {/* Ascending bars */}
          {[
            { x: 46, h: 44, l: 'CLARITY' },
            { x: 118, h: 68, l: 'ENGLISH' },
            { x: 190, h: 86, l: 'WRITING' },
            { x: 262, h: 108, l: 'SKILLS' },
            { x: 334, h: 126, l: 'CONFIDENCE' },
          ].map((b, i) => (
            <g key={b.l}>
              <rect
                x={b.x}
                y={166 - b.h}
                width="44"
                height={b.h}
                fill={i === 4 ? 'var(--accent)' : 'var(--bg-panel)'}
                stroke={i === 4 ? 'var(--accent)' : 'var(--rule-strong)'}
                strokeWidth="1.2"
              />
              <text
                x={b.x + 22}
                y="179"
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="7.5"
                fontFamily="Outfit, sans-serif"
              >
                {b.l}
              </text>
            </g>
          ))}
          <path d="M 68 118 L 140 94 L 212 76 L 284 54 L 356 38" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="16" y="196" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            SPOKEN ENGLISH · HANDWRITING · EDUCATIONAL SUPPORT
          </text>
        </BlueprintFrame>
      )

    case 'sector':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            10+ MULTI-SECTOR PROJECTS // DELIVERY PIPELINE
          </text>
          {[
            { x: 18, w: 82, t: '01 NEEDS', s: 'Practical Scope' },
            { x: 118, w: 82, t: '02 DESIGN', s: 'Architecture' },
            { x: 218, w: 82, t: '03 HW+SW', s: 'Integration' },
            { x: 318, w: 84, t: '04 DEPLOY', s: 'Real App' },
          ].map((b, i) => (
            <g key={b.t}>
              <rect
                x={b.x}
                y="74"
                width={b.w}
                height="62"
                fill={i === 3 ? 'var(--accent-soft)' : 'var(--bg-panel)'}
                stroke={i === 3 ? 'var(--accent)' : 'var(--rule-strong)'}
                strokeWidth="1.4"
              />
              <text x={b.x + b.w / 2} y="100" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="700" fontFamily="Outfit, sans-serif">
                {b.t}
              </text>
              <text x={b.x + b.w / 2} y="117" textAnchor="middle" fill="var(--ink-muted)" fontSize="8" fontFamily="Outfit, sans-serif">
                {b.s}
              </text>
              {i < 3 && (
                <line x1={b.x + b.w} y1="105" x2={b.x + b.w + 18} y2="105" stroke="var(--accent)" strokeWidth="1.8" />
              )}
            </g>
          ))}
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            CUSTOMER SOLUTIONS · HARDWARE + SOFTWARE CONVERGENCE
          </text>
        </BlueprintFrame>
      )

    case 'student':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            200+ STUDENT PROJECTS // 7-DOMAIN MATRIX
          </text>
          {[
            'SCIENCE',
            'AGRI ENGG',
            'MECHANICAL',
            'ROBOTICS',
            'EMBEDDED',
            'IoT SYSTEMS',
            'EDTECH',
          ].map((label, i) => {
            const col = i < 4 ? i : i - 4
            const row = i < 4 ? 0 : 1
            const x = row === 0 ? 22 + col * 96 : 68 + col * 98
            const y = 58 + row * 56
            return (
              <g key={label}>
                <rect
                  x={x}
                  y={y}
                  width="86"
                  height="42"
                  fill={i === 3 || i === 5 ? 'var(--accent-soft)' : 'var(--bg-panel)'}
                  stroke={i === 3 || i === 5 ? 'var(--accent)' : 'var(--rule-strong)'}
                  strokeWidth="1.2"
                />
                <text x={x + 43} y={y + 24} textAnchor="middle" fill="var(--ink)" fontSize="8.5" fontFamily="Outfit, sans-serif">
                  {label}
                </text>
              </g>
            )
          })}
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            SCHOOL &amp; COLLEGE MENTORSHIP · 200+ WORKING BUILDS
          </text>
        </BlueprintFrame>
      )

    case 'otomatiks':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            OTOMATIKS ROBOTICS // PROJECT TEAM LEADER
          </text>
          {/* Robotic arm schematic */}
          <rect x="64" y="148" width="90" height="16" fill="var(--bg-panel)" stroke="var(--rule-strong)" strokeWidth="1.4" />
          <line x1="109" y1="148" x2="162" y2="86" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
          <line x1="162" y1="86" x2="262" y2="66" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <line x1="262" y1="66" x2="306" y2="108" stroke="var(--ink-secondary)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="109" cy="148" r="7" fill="var(--bg-panel)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="162" cy="86" r="7" fill="var(--accent)" />
          <circle cx="262" cy="66" r="6" fill="var(--bg-panel)" stroke="var(--ink)" strokeWidth="2" />
          {/* Badge */}
          <rect x="278" y="128" width="122" height="40" fill="var(--bg-panel)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="339" y="146" textAnchor="middle" fill="var(--accent)" fontSize="9" fontWeight="700" fontFamily="Outfit, sans-serif">
            GOLD COIN AWARD
          </text>
          <text x="339" y="159" textAnchor="middle" fill="var(--ink-muted)" fontSize="8" fontFamily="Outfit, sans-serif">
            ROBOTICA EVENT
          </text>
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            3+ YEARS LEADERSHIP · WORKSHOPS · TECHNICAL TEAMS
          </text>
        </BlueprintFrame>
      )

    case 'agri':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            AGRI-TECH &amp; QGIS // GEOSPATIAL LAYER VIEW
          </text>
          {[0, 1, 2].map((i) => (
            <polygon
              key={i}
              points={`${90 + i * 24},${148 - i * 24} ${290 + i * 18},${148 - i * 24} ${320 + i * 18},${116 - i * 24} ${120 + i * 24},${116 - i * 24}`}
              fill={i === 2 ? 'var(--accent-soft)' : 'var(--bg-panel)'}
              stroke={i === 2 ? 'var(--accent)' : 'var(--rule-strong)'}
              strokeWidth="1.2"
              opacity={0.92}
            />
          ))}
          <text x="30" y="72" fill="var(--ink-muted)" fontSize="8.5" fontFamily="Outfit, sans-serif">QGIS LAYER</text>
          <text x="30" y="102" fill="var(--ink-muted)" fontSize="8.5" fontFamily="Outfit, sans-serif">IoT SENSOR</text>
          <text x="30" y="132" fill="var(--ink-muted)" fontSize="8.5" fontFamily="Outfit, sans-serif">FIELD DATA</text>
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            B.E. AGRICULTURE ENGINEERING (2018–2022) · QGIS
          </text>
        </BlueprintFrame>
      )

    case 'science':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            SCIENCE &amp; EXHIBITION // EXPERIMENTAL MODELS
          </text>
          <ellipse cx="210" cy="106" rx="88" ry="26" fill="none" stroke="var(--rule-strong)" transform="rotate(-24 210 106)" />
          <ellipse cx="210" cy="106" rx="88" ry="26" fill="none" stroke="var(--accent)" transform="rotate(24 210 106)" />
          <ellipse cx="210" cy="106" rx="88" ry="26" fill="none" stroke="var(--ink-muted)" strokeDasharray="3 4" />
          <circle cx="210" cy="106" r="11" fill="var(--accent)" />
          <circle cx="136" cy="76" r="4" fill="var(--ink)" />
          <circle cx="286" cy="134" r="4" fill="var(--ink)" />
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            WORKING SCIENCE MODELS · SCHOOL EXHIBITION READY
          </text>
        </BlueprintFrame>
      )

    case 'mechanical':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            MECHANICAL &amp; AUTOMATION // GEAR &amp; ACTUATION
          </text>
          <circle cx="152" cy="106" r="44" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="8 6" />
          <circle cx="152" cy="106" r="14" fill="var(--accent)" />
          <circle cx="240" cy="106" r="34" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 5" />
          <circle cx="240" cy="106" r="10" fill="var(--bg-panel)" stroke="var(--ink)" strokeWidth="2" />
          <line x1="274" y1="106" x2="364" y2="106" stroke="var(--ink-muted)" strokeWidth="2" />
          <rect x="318" y="84" width="60" height="44" fill="var(--bg-panel)" stroke="var(--rule-strong)" />
          <text x="348" y="109" textAnchor="middle" fill="var(--ink)" fontSize="8.5" fontFamily="Outfit, sans-serif">SERVO</text>
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            MECHANISMS · ROBOTICS DESIGN · SMART AUTOMATION
          </text>
        </BlueprintFrame>
      )

    case 'embedded':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            EMBEDDED &amp; IoT // PCB SIGNAL PATH
          </text>
          <path d="M 32 106 L 96 106 L 122 68 L 194 68" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <path d="M 32 128 L 116 128 L 146 146 L 266 146 L 296 106 L 388 106" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.5" />
          <rect x="194" y="50" width="90" height="58" fill="var(--bg-panel)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="239" y="82" textAnchor="middle" fill="var(--ink)" fontSize="9" fontFamily="Outfit, sans-serif">ARDUINO</text>
          {[32, 122, 296, 388].map((x, idx) => (
            <circle key={x} cx={x} cy={idx === 1 ? 68 : 106} r="4.5" fill="var(--accent)" />
          ))}
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            MICROCONTROLLERS · CIRCUITS · WIRELESS CONTROL
          </text>
        </BlueprintFrame>
      )

    case 'edtech':
      return (
        <BlueprintFrame kind={kind} heightClass={heightClass}>
          <text x="16" y="22" fill="var(--ink-muted)" fontSize="9.5" fontFamily="Outfit, sans-serif">
            SOFTWARE &amp; EdTech // WEB · MOBILE · ANIMATION
          </text>
          <rect x="52" y="54" width="194" height="114" fill="var(--bg-panel)" stroke="var(--rule-strong)" strokeWidth="1.4" />
          <line x1="52" y1="74" x2="246" y2="74" stroke="var(--rule)" />
          <rect x="66" y="88" width="84" height="10" fill="var(--accent)" />
          <rect x="66" y="106" width="142" height="6" fill="var(--rule-strong)" />
          <rect x="66" y="118" width="122" height="6" fill="var(--rule-strong)" />
          <rect x="66" y="138" width="54" height="18" fill="none" stroke="var(--accent)" />
          <rect x="282" y="64" width="72" height="104" rx="6" fill="var(--bg-panel)" stroke="var(--accent)" strokeWidth="1.5" />
          <rect x="294" y="80" width="48" height="66" fill="var(--bg-elevated)" stroke="var(--rule)" />
          <text x="16" y="194" fill="var(--accent)" fontSize="10" fontFamily="Outfit, sans-serif">
            MOBILE APPS · WEB APPS · ANIMATION · EDTECH
          </text>
        </BlueprintFrame>
      )
  }
}
