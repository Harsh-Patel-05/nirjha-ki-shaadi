type OrnamentProps = {
  className?: string
  color?: string
}

export function CornerFlourish({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 112 C8 60, 40 28, 112 8"
        stroke={color}
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M20 112 C20 72, 48 40, 112 22"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.7"
        fill="none"
      />
      <circle cx="112" cy="8" r="2.5" fill={color} />
      <circle cx="8" cy="112" r="2.5" fill={color} />
      <path
        d="M70 18 C78 10, 92 12, 96 22 C100 32, 88 38, 80 32 C72 26, 66 24, 70 18Z"
        fill={color}
        opacity="0.85"
      />
      <path
        d="M30 85 C38 78, 48 82, 50 92 C52 100, 42 106, 36 100 C30 94, 26 90, 30 85Z"
        fill={color}
        opacity="0.75"
      />
    </svg>
  )
}

/** Clean L-bracket corner with a small lotus tip — for page edges */
export function SimpleCorner({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 56 V16 C8 10, 10 8, 16 8 H56"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 44 V20 C8 14, 14 8, 20 8 H44"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.55"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="8" cy="8" r="2.2" fill={color} />
      <path
        d="M28 8 C31 4, 37 4, 40 8 C37 11, 31 11, 28 8Z"
        fill={color}
        opacity="0.85"
      />
      <path
        d="M8 28 C4 31, 4 37, 8 40 C11 37, 11 31, 8 28Z"
        fill={color}
        opacity="0.85"
      />
    </svg>
  )
}

export function LotusMotif({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M80 90 C70 70, 48 55, 30 58 C42 42, 58 32, 80 28 C102 32, 118 42, 130 58 C112 55, 90 70, 80 90Z"
        fill={color}
        opacity="0.25"
      />
      <path
        d="M80 88 C74 68, 58 52, 42 48 C55 38, 68 30, 80 26 C92 30, 105 38, 118 48 C102 52, 86 68, 80 88Z"
        fill={color}
        opacity="0.45"
      />
      <path
        d="M80 86 C76 66, 68 50, 58 44 C68 36, 74 30, 80 24 C86 30, 92 36, 102 44 C92 50, 84 66, 80 86Z"
        fill={color}
        opacity="0.7"
      />
      <path
        d="M80 84 C78 64, 76 48, 80 22 C84 48, 82 64, 80 84Z"
        fill={color}
      />
      <circle cx="80" cy="20" r="3" fill={color} />
    </svg>
  )
}

export function MandalaRing({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <circle cx="100" cy="100" r="72" stroke={color} strokeWidth="0.6" opacity="0.4" />
      <circle cx="100" cy="100" r="54" stroke={color} strokeWidth="0.6" opacity="0.35" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 100 + Math.cos(angle) * 54
        const y1 = 100 + Math.sin(angle) * 54
        const x2 = 100 + Math.cos(angle) * 90
        const y2 = 100 + Math.sin(angle) * 90
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="0.6"
            opacity="0.35"
          />
        )
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = ((i * 45 - 90) * Math.PI) / 180
        const cx = 100 + Math.cos(angle) * 72
        const cy = 100 + Math.sin(angle) * 72
        return (
          <circle
            key={`d-${i}`}
            cx={cx}
            cy={cy}
            r="3"
            fill={color}
            opacity="0.55"
          />
        )
      })}
      <circle cx="100" cy="100" r="8" fill={color} opacity="0.4" />
      <circle cx="100" cy="100" r="3" fill={color} />
    </svg>
  )
}

export function FloralBorder({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 40"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 20 H160 M240 20 H400"
        stroke={color}
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d="M200 32 C190 20, 175 14, 165 18 C175 8, 190 6, 200 12 C210 6, 225 8, 235 18 C225 14, 210 20, 200 32Z"
        fill={color}
        opacity="0.85"
      />
      <circle cx="200" cy="10" r="2.5" fill={color} />
      <circle cx="175" cy="20" r="1.5" fill={color} opacity="0.7" />
      <circle cx="225" cy="20" r="1.5" fill={color} opacity="0.7" />
    </svg>
  )
}

export function KalashIcon({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 100"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="40" cy="78" rx="22" ry="8" fill={color} opacity="0.2" />
      <path
        d="M24 42 C22 58, 26 74, 40 78 C54 74, 58 58, 56 42 Z"
        stroke={color}
        strokeWidth="1.5"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M28 42 H52 C54 34, 50 28, 40 28 C30 28, 26 34, 28 42Z"
        stroke={color}
        strokeWidth="1.5"
        fill={color}
        fillOpacity="0.2"
      />
      <rect x="36" y="18" width="8" height="12" rx="2" fill={color} opacity="0.7" />
      <path
        d="M40 8 C36 14, 34 18, 40 18 C46 18, 44 14, 40 8Z"
        fill={color}
      />
      <circle cx="40" cy="55" r="3" fill={color} opacity="0.5" />
    </svg>
  )
}

export function MusicNotes({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M38 18 V58"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="58" rx="9" ry="7" fill={color} transform="rotate(-20 30 58)" />
      <path
        d="M38 18 C50 12, 62 16, 68 10 V48"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <ellipse cx="60" cy="48" rx="9" ry="7" fill={color} transform="rotate(-20 60 48)" />
      <circle cx="78" cy="22" r="3" fill={color} opacity="0.6" />
      <circle cx="88" cy="32" r="2" fill={color} opacity="0.4" />
    </svg>
  )
}

export function MandapArch({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 90 V45 C20 20, 50 8, 70 8 C90 8, 120 20, 120 45 V90"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M32 90 V48 C32 28, 52 18, 70 18 C88 18, 108 28, 108 48 V90"
        stroke={color}
        strokeWidth="1"
        opacity="0.6"
        fill="none"
      />
      <circle cx="70" cy="8" r="4" fill={color} />
      <path
        d="M55 8 Q70 -2 85 8"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      <line x1="20" y1="90" x2="120" y2="90" stroke={color} strokeWidth="1.5" />
      <circle cx="40" cy="55" r="2" fill={color} opacity="0.5" />
      <circle cx="100" cy="55" r="2" fill={color} opacity="0.5" />
      <circle cx="70" cy="40" r="2.5" fill={color} opacity="0.6" />
    </svg>
  )
}

export function MarigoldCluster({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden="true"
    >
      {[
        [50, 35, 18],
        [28, 48, 14],
        [72, 48, 14],
        [42, 58, 11],
        [60, 56, 11],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={color} opacity={0.35 - i * 0.04} />
          <circle cx={cx} cy={cy} r={r * 0.35} fill={color} opacity="0.75" />
          {Array.from({ length: 8 }).map((_, p) => {
            const a = (p * 45 * Math.PI) / 180
            return (
              <ellipse
                key={p}
                cx={cx + Math.cos(a) * r * 0.55}
                cy={cy + Math.sin(a) * r * 0.55}
                rx={r * 0.28}
                ry={r * 0.16}
                fill={color}
                opacity="0.55"
                transform={`rotate(${p * 45} ${cx} ${cy})`}
              />
            )
          })}
        </g>
      ))}
    </svg>
  )
}

export function PeacockFeather({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M30 115 C28 80, 18 50, 30 10 C42 50, 32 80, 30 115Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.08"
      />
      <ellipse cx="30" cy="28" rx="12" ry="16" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.15" />
      <ellipse cx="30" cy="28" rx="6" ry="8" fill={color} opacity="0.45" />
      <circle cx="30" cy="28" r="2.5" fill={color} />
    </svg>
  )
}

export function HangingFloral({
  className = '',
  color = 'currentColor',
}: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 120"
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="20"
        y1="0"
        x2="20"
        y2="48"
        stroke={color}
        strokeWidth="1"
        opacity="0.7"
      />
      <circle cx="20" cy="52" r="5" fill={color} opacity="0.55" />
      <circle cx="12" cy="62" r="4" fill={color} opacity="0.45" />
      <circle cx="28" cy="62" r="4" fill={color} opacity="0.45" />
      <circle cx="20" cy="72" r="6" fill={color} opacity="0.65" />
      <circle cx="14" cy="84" r="3.5" fill={color} opacity="0.4" />
      <circle cx="26" cy="84" r="3.5" fill={color} opacity="0.4" />
      <circle cx="20" cy="94" r="4.5" fill={color} opacity="0.55" />
      <circle cx="20" cy="52" r="1.5" fill={color} />
      <circle cx="20" cy="72" r="2" fill={color} />
    </svg>
  )
}

export function OrnamentDivider() {
  return (
    <div className="ornament-divider" aria-hidden="true">
      <span className="ornament-divider__line" />
      <LotusMotif className="ornament-divider__lotus" color="#C6A15B" />
      <span className="ornament-divider__line" />
    </div>
  )
}
