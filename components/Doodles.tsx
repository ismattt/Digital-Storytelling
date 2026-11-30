// Hand-drawn style doodles used as decoration around the site.
// All drawn for this site, so there are no image rights to worry about.

type P = { className?: string; style?: React.CSSProperties };
const ink = "#26212b";
const sw = 2.6; // stroke width

export function BookStack({ className, style }: P) {
  return (
    <svg viewBox="0 0 160 130" className={className} style={style} aria-hidden="true">
      <g stroke={ink} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
        <path d="M18 104 L142 100 L144 122 L20 126 Z" fill="var(--resilience)" />
        <path d="M30 104 L30 124" fill="none" />
        <path d="M26 78 L134 82 L132 102 L24 100 Z" fill="var(--love)" />
        <path d="M120 82 L118 100" fill="none" />
        <path d="M36 54 L128 50 L130 78 L38 80 Z" fill="var(--empathy)" />
        <path d="M48 56 L50 78" fill="none" />
        <path d="M60 64 L110 62" stroke="#fff" strokeOpacity=".8" fill="none" />
        <path d="M86 50 C 84 34, 96 22, 104 20 C 100 30, 98 40, 96 50" fill="var(--teamwork)" />
        <path d="M96 50 C 100 38, 112 30, 122 32" fill="none" />
      </g>
    </svg>
  );
}

export function Pencil({ className, style }: P) {
  return (
    <svg viewBox="0 0 140 60" className={className} style={style} aria-hidden="true">
      <g stroke={ink} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 22 L104 14 L106 38 L16 46 Z" fill="var(--teamwork)" />
        <path d="M14 22 L4 24 C 0 26, 0 42, 6 46 L16 46" fill="var(--empathy)" />
        <path d="M104 14 L132 24 L106 38" fill="#f3dfc0" />
        <path d="M124 21 L132 24 L125 28" fill={ink} />
        <path d="M20 34 L100 27" fill="none" strokeOpacity=".5" />
      </g>
    </svg>
  );
}

export function PaperPlane({ className, style }: P) {
  return (
    <svg viewBox="0 0 200 110" className={className} style={style} aria-hidden="true">
      <path d="M8 96 C 40 100, 60 70, 90 76 S 120 60, 132 46" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
      <g stroke={ink} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
        <path d="M136 42 L194 8 L170 62 Z" fill="#fff" />
        <path d="M136 42 L194 8 L156 50 Z" fill="var(--paper-2)" />
        <path d="M156 50 L160 68 L170 62" fill="var(--paper-3)" />
      </g>
    </svg>
  );
}

export function SpeechBubble({ className, style }: P) {
  return (
    <svg viewBox="0 0 130 110" className={className} style={style} aria-hidden="true">
      <g stroke={ink} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 18 C 12 8, 20 4, 30 4 L 104 6 C 116 6, 122 12, 122 22 L 120 60 C 120 70, 114 74, 104 74 L 56 74 L 34 98 L 38 74 L 28 74 C 18 74, 12 68, 12 58 Z" fill="#fff" />
        <circle cx="44" cy="40" r="5" fill="var(--empathy)" />
        <circle cx="66" cy="40" r="5" fill="var(--teamwork)" />
        <circle cx="88" cy="40" r="5" fill="var(--resilience)" />
      </g>
    </svg>
  );
}

export function Star({ className, style, color = "var(--teamwork)" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <path
        d="M20 3 C 22 14, 26 18, 37 20 C 26 22, 22 26, 20 37 C 18 26, 14 22, 3 20 C 14 18, 18 14, 20 3 Z"
        fill={color}
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OpenBook({ className, style }: P) {
  return (
    <svg viewBox="0 0 160 110" className={className} style={style} aria-hidden="true">
      <g stroke={ink} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
        <path d="M80 28 C 60 14, 30 14, 10 22 L 12 96 C 32 88, 60 88, 80 100 Z" fill="#fff" />
        <path d="M80 28 C 100 14, 130 14, 150 22 L 148 96 C 128 88, 100 88, 80 100 Z" fill="#fff" />
        <path d="M80 28 L80 100" fill="none" />
        <path d="M26 38 C 40 34, 54 34, 66 40 M26 52 C 40 48, 54 48, 66 54 M26 66 C 40 62, 50 62, 60 66" fill="none" strokeOpacity=".45" />
        <path d="M94 40 C 106 34, 120 34, 134 38" fill="none" strokeOpacity=".45" />
        <path d="M100 58 C 104 50, 114 50, 116 58 C 118 50, 128 50, 130 58 C 130 66, 116 74, 115 76 C 114 74, 100 66, 100 58 Z" fill="var(--love)" />
      </g>
    </svg>
  );
}

export function Squiggle({ className, style, color = "var(--resilience)" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 120 30" className={className} style={style} aria-hidden="true">
      <path d="M4 18 C 14 4, 24 4, 30 16 S 46 28, 54 14 S 72 2, 80 16 S 98 28, 116 10" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
