/**
 * Decorative still life: a glass jar tipped onto its side with roasted
 * beans spilling out onto the warm surface. Hand-built SVG so it stays
 * crisp, lightweight and in the brand palette at any size. Pure
 * decoration (aria-hidden); the holly sprig inside it only
 * appears in Christmas mode, via CSS.
 */

// [x, y, rotation, scale, dark?] — beans visible through the glass.
const INSIDE_BEANS: Array<[number, number, number, number, boolean]> = [
  [84, 96, 24, 0.95, false], [106, 90, -32, 1, true], [130, 94, 58, 0.9, false],
  [154, 90, 12, 1.02, true], [178, 94, -48, 0.92, false], [200, 98, 36, 0.88, true],
  [78, 118, -18, 1.05, true], [102, 114, 44, 0.95, false], [126, 118, -64, 1, true],
  [150, 114, 20, 0.9, false], [174, 118, -26, 1.04, true], [198, 120, 64, 0.9, false],
  [86, 140, 52, 1, false], [110, 138, -14, 1.06, true], [134, 142, 30, 0.94, false],
  [158, 138, -52, 1, true], [182, 142, 16, 0.92, false], [204, 140, -38, 0.86, true],
  [94, 158, -40, 0.96, true], [120, 160, 18, 1, false], [146, 158, -22, 1.04, true],
  [172, 160, 46, 0.94, false], [196, 156, -58, 0.9, true], [216, 128, 28, 0.82, false],
]

// Beans spilling from the mouth and scattered across the surface.
const SPILLED_BEANS: Array<[number, number, number, number, boolean]> = [
  [238, 132, 18, 0.95, false], [252, 142, -34, 1, true], [246, 154, 56, 0.92, false],
  [266, 152, 10, 1.04, false], [262, 166, -52, 0.96, true], [282, 162, 38, 0.9, true],
  [286, 176, -16, 1, false], [304, 174, 62, 0.88, true], [308, 188, -44, 0.94, false],
  [326, 184, 22, 0.86, false], [334, 196, -28, 0.8, true], [356, 192, 48, 0.74, false],
  [232, 168, -62, 0.9, true], [222, 182, 30, 0.84, false], [248, 184, -12, 0.88, true],
  [272, 190, 54, 0.82, false], [196, 188, -36, 0.8, true], [168, 194, 20, 0.74, false],
  [128, 190, -54, 0.7, true], [92, 186, 34, 0.66, false], [318, 162, -70, 0.78, false],
  [344, 172, 14, 0.72, true], [366, 204, -20, 0.64, true], [292, 198, 40, 0.76, true],
]

function Bean({ x, y, rotate, scale, dark }: { x: number; y: number; rotate: number; scale: number; dark: boolean }) {
  return (
    <use
      href={dark ? '#rr-bean-dark' : '#rr-bean'}
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
    />
  )
}

export function SpilledJar() {
  return (
    <figure className="spilled-jar" aria-hidden="true" dir="ltr">
      <svg viewBox="0 0 380 220" role="presentation" focusable="false">
        <defs>
          <radialGradient id="rr-bean-grad" cx="35%" cy="28%" r="80%">
            <stop offset="0%" stopColor="#a06a3a" />
            <stop offset="55%" stopColor="#71452a" />
            <stop offset="100%" stopColor="#4a2b18" />
          </radialGradient>
          <radialGradient id="rr-bean-grad-dark" cx="35%" cy="28%" r="80%">
            <stop offset="0%" stopColor="#7d4f2c" />
            <stop offset="55%" stopColor="#54331d" />
            <stop offset="100%" stopColor="#35200f" />
          </radialGradient>
          <linearGradient id="nova-glass-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
            <stop offset="38%" stopColor="#fff6e6" stopOpacity="0.1" />
            <stop offset="78%" stopColor="#e8d3ae" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="rr-wood-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c99a63" />
            <stop offset="100%" stopColor="#9a6c3c" />
          </linearGradient>
          <clipPath id="rr-jar-clip">
            <path d="M80 76 H196 Q212 76 218 90 L224 104 V136 L218 150 Q212 164 196 164 H80 Q62 164 62 146 V94 Q62 76 80 76 Z" />
          </clipPath>
          <g id="rr-bean">
            <ellipse rx="11" ry="7.6" fill="url(#rr-bean-grad)" />
            <path d="M-8.2 0 C -3 -3.6, 3 3.6, 8.2 0" fill="none" stroke="#38200f" strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />
            <ellipse cx="-3.6" cy="-2.9" rx="4.2" ry="1.8" fill="#d29a5f" opacity="0.45" transform="rotate(-18)" />
          </g>
          <g id="rr-bean-dark">
            <ellipse rx="11" ry="7.6" fill="url(#rr-bean-grad-dark)" />
            <path d="M-8.2 0 C -3 -3.6, 3 3.6, 8.2 0" fill="none" stroke="#241407" strokeWidth="1.7" strokeLinecap="round" opacity="0.6" />
            <ellipse cx="-3.6" cy="-2.9" rx="4.2" ry="1.8" fill="#b57f47" opacity="0.4" transform="rotate(-18)" />
          </g>
        </defs>

        {/* Warm surface and soft contact shadow */}
        <ellipse cx="192" cy="190" rx="172" ry="21" fill="#e9d8bc" opacity="0.7" />
        <ellipse cx="148" cy="182" rx="122" ry="14" fill="#5c3a20" opacity="0.16" />
        <ellipse cx="282" cy="188" rx="76" ry="11" fill="#5c3a20" opacity="0.12" />

        {/* Wooden lid, resting beside the spill */}
        <g transform="translate(312 162) rotate(-13)">
          <ellipse cx="0" cy="5" rx="35" ry="13" fill="#8a5f34" />
          <ellipse cx="0" cy="0" rx="35" ry="13" fill="url(#rr-wood-grad)" />
          <path d="M-24 -2 Q0 5 24 -2" fill="none" stroke="#7d5527" strokeWidth="1.4" opacity="0.55" />
          <path d="M-16 -6 Q0 0 16 -6" fill="none" stroke="#7d5527" strokeWidth="1.2" opacity="0.45" />
          <circle cx="0" cy="-1" r="3.2" fill="#6f4a24" opacity="0.8" />
        </g>

        {/* The tipped jar */}
        <g transform="rotate(-3 150 120)">
          {/* Beans inside, seen through the glass */}
          <g clipPath="url(#rr-jar-clip)">
            <rect x="56" y="70" width="176" height="100" fill="#6b4429" opacity="0.35" />
            {INSIDE_BEANS.map(([x, y, rotate, scale, dark], i) => (
              <Bean key={i} x={x} y={y} rotate={rotate} scale={scale} dark={dark} />
            ))}
          </g>

          {/* Glass body */}
          <path
            d="M80 72 H198 Q214 72 220 88 L226 104 V136 L220 152 Q214 168 198 168 H80 Q58 168 58 146 V94 Q58 72 80 72 Z"
            fill="url(#nova-glass-grad)"
            stroke="#7a5c40"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />
          {/* Base of the jar */}
          <ellipse cx="63" cy="120" rx="7" ry="43" fill="#ffffff" opacity="0.2" />
          <path d="M70 80 V160" stroke="#7a5c40" strokeOpacity="0.3" strokeWidth="1.4" />

          {/* Brand label */}
          <g transform="rotate(-2 138 120)">
            <rect x="104" y="101" width="68" height="38" rx="7" fill="#fbf3e2" opacity="0.94" stroke="#d9bd97" strokeWidth="1" />
            <text x="138" y="122" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fontWeight="700" letterSpacing="3" fill="#33241a">
              NOVA
            </text>
            <text x="139" y="134" textAnchor="middle" fontFamily="Georgia, serif" fontSize="6.5" letterSpacing="2.4" fill="#a9743f">
              COFFEE
            </text>
          </g>

          {/* Glass reflections */}
          <path className="jar-glint" d="M82 84 H188" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.4" />
          <path d="M84 156 H196" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.28" />
          <path d="M206 92 Q214 120 206 148" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" />

          {/* Mouth of the jar */}
          <ellipse cx="227" cy="120" rx="12" ry="34" fill="#f7ecd9" opacity="0.6" stroke="#7a5c40" strokeOpacity="0.5" strokeWidth="1.6" />
          <ellipse cx="228" cy="120" rx="7.5" ry="27" fill="#4a2e1a" opacity="0.9" />
          <path d="M216 88 Q222 120 216 152" fill="none" stroke="#7a5c40" strokeOpacity="0.4" strokeWidth="2" />
        </g>

        {/* Spilled and scattered beans */}
        {SPILLED_BEANS.map(([x, y, rotate, scale, dark], i) =>
          i === 3 || i === 10 ? (
            <g key={i} className={i === 3 ? 'bean-bob bean-bob-a' : 'bean-bob bean-bob-b'}>
              <Bean x={x} y={y} rotate={rotate} scale={scale} dark={dark} />
            </g>
          ) : (
            <Bean key={i} x={x} y={y} rotate={rotate} scale={scale} dark={dark} />
          ),
        )}

        {/* Christmas only: holly sprig by the jar's base */}
        <g className="jar-holly" transform="translate(46 178)">
          <path d="M0 8 Q14 -2 30 -4" fill="none" stroke="#2e4a38" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="8" cy="0" rx="9" ry="4.4" fill="#2e4a38" transform="rotate(-32 8 0)" />
          <ellipse cx="20" cy="-6" rx="9" ry="4.4" fill="#3a5c46" transform="rotate(-12 20 -6)" />
          <ellipse cx="14" cy="6" rx="8" ry="4" fill="#2e4a38" transform="rotate(24 14 6)" />
          <circle cx="27" cy="2" r="4" fill="#a63d2f" />
          <circle cx="33" cy="-3" r="3.4" fill="#b84a38" />
          <circle cx="30" cy="7" r="3" fill="#93352a" />
        </g>

      </svg>
    </figure>
  )
}
