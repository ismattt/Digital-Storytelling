// Decorative open-book illustration for the home page hero.
export default function StoryArt() {
  return (
    <svg viewBox="0 0 400 400" className="hero-art" role="img" aria-label="An open storybook with four coloured story paths">
      <circle cx="200" cy="200" r="190" fill="#f2ebdf" />
      <path d="M200 120 C 150 60, 90 60, 50 80" stroke="#c2557a" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M200 120 C 180 50, 220 30, 250 40" stroke="#2f7d7a" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M200 120 C 250 70, 310 70, 350 95" stroke="#d4643a" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M200 120 C 230 90, 300 140, 330 160" stroke="#b38a1e" strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="80" r="14" fill="#c2557a" />
      <circle cx="250" cy="40" r="14" fill="#2f7d7a" />
      <circle cx="350" cy="95" r="14" fill="#d4643a" />
      <circle cx="330" cy="160" r="14" fill="#b38a1e" />
      <path d="M200 150 L 70 125 L 70 300 L 200 330 Z" fill="#ffffff" stroke="#1f2d4d" strokeWidth="6" strokeLinejoin="round" />
      <path d="M200 150 L 330 125 L 330 300 L 200 330 Z" fill="#ffffff" stroke="#1f2d4d" strokeWidth="6" strokeLinejoin="round" />
      <path d="M200 150 L 200 330" stroke="#1f2d4d" strokeWidth="6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} stroke="#d9cfbd" strokeWidth="5" strokeLinecap="round">
          <line x1="92" y1={168 + i * 26} x2={180 - (i % 2) * 22} y2={172 + i * 26} />
          <line x1="220" y1={172 + i * 26} x2={308 - (i % 3) * 18} y2={168 + i * 26} />
        </g>
      ))}
      <path d="M70 300 L 200 330 L 330 300 L 330 316 L 200 348 L 70 316 Z" fill="#1f2d4d" />
    </svg>
  );
}
