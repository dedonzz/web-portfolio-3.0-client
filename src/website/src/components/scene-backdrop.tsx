const STARS = [
  [8, 12], [22, 6], [35, 18], [50, 8], [63, 15], [78, 5], [90, 20], [15, 28],
  [45, 24], [70, 26], [5, 40], [95, 35],
].map(([x, y], i) => ({ x, y, delay: (i % 5) * 0.6 }));

/**
 * The 2.5D isometric "diorama" that anchors the Check-in hero: sky, sun/moon,
 * stars, layered hills, a runway, a small terminal, and a plane flying across.
 * Day/night look comes entirely from the CSS variables in globals.css —
 * no separate asset swap needed for light/dark mode.
 */
export function SceneBackdrop() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-3xl border border-border shadow-xl"
      style={{ aspectRatio: "16 / 9" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 56" className="h-full w-full" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--sky-top)" />
            <stop offset="100%" stopColor="var(--sky-bottom)" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--sun-moon-glow)" />
            <stop offset="100%" stopColor="var(--sun-moon-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="100" height="56" fill="url(#sky)" />

        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r="0.5"
            fill="var(--foreground)"
            style={{
              animation: `star-twinkle 3s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}

        <circle cx="80" cy="12" r="10" fill="url(#glow)" />
        <circle cx="80" cy="12" r="4.5" fill="var(--sun-moon)" />

        {/* clouds */}
        <g style={{ animation: "drift 22s ease-in-out infinite alternate" }}>
          <ellipse cx="20" cy="14" rx="7" ry="2.6" fill="var(--cloud)" />
          <ellipse cx="26" cy="12.5" rx="5" ry="2.2" fill="var(--cloud)" />
        </g>
        <g style={{ animation: "drift 28s ease-in-out infinite alternate-reverse" }}>
          <ellipse cx="55" cy="22" rx="6" ry="2.2" fill="var(--cloud)" />
          <ellipse cx="60" cy="20.5" rx="4" ry="1.8" fill="var(--cloud)" />
        </g>

        {/* far hills */}
        <polygon points="0,40 20,30 40,40 40,56 0,56" fill="var(--hills-far)" />
        <polygon points="35,42 60,32 85,42 85,56 35,56" fill="var(--hills-far)" />
        {/* near hills */}
        <polygon points="0,48 30,38 65,48 65,56 0,56" fill="var(--hills)" />
        <polygon points="55,50 78,42 100,50 100,56 55,56" fill="var(--hills)" />

        {/* isometric terminal building */}
        <g transform="translate(10,38)">
          <polygon points="0,10 10,4 20,10 20,20 0,20" fill="var(--terminal)" />
          <polygon points="0,10 10,4 10,14 0,20" fill="var(--terminal)" opacity="0.7" />
          <polygon points="0,4 10,-2 20,4 10,10" fill="var(--terminal-roof)" />
        </g>

        {/* runway */}
        <polygon points="20,56 45,44 100,44 100,56" fill="var(--runway)" />
        {[28, 40, 52, 64, 76, 88].map((x, i) => (
          <rect key={i} x={x} y="49.3" width="4.5" height="1" fill="var(--runway-marking)" transform={`skewX(-28)`} />
        ))}
        {[46, 58, 70, 82, 94].map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy="44.2"
            r="0.6"
            fill="var(--runway-light)"
            style={{ animation: `twinkle 2s ease-in-out ${i * 0.3}s infinite` }}
          />
        ))}

        {/* plane */}
        <g style={{ animation: "fly-across 16s linear infinite", transformOrigin: "center" }}>
          <g transform="translate(0,18) scale(0.9)">
            <path
              d="M0 3 L14 3 L20 0 L22 0.6 L17 3.6 L28 3.8 L31 2.6 L32.4 3.1 L30.6 5.1 L17 5.4 L22 8.4 L20 9 L13.5 5.5 L0 5.2 Z"
              fill="var(--accent)"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
