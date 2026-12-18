// Stand-in for a program photo: a warm duotone with motion lines and a pictogram.
// A real app passes a photo to HeroBanner instead (src, or next/image as media).

const PALETTES = [
  ["#1f140f", "#4a1d0c", "#a8400f", "#e8792f"],
  ["#10161a", "#173a3f", "#2f7d6f", "#e8a33c"],
  ["#17121c", "#3b1f40", "#8a3b5c", "#e8792f"],
] as const;

export function ProgramArt({ variant }: { variant: number }) {
  const p = PALETTES[variant % PALETTES.length]!;
  const id = `art-${variant}`;
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1280 400"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p[0]} />
          <stop offset="0.45" stopColor={p[1]} />
          <stop offset="0.8" stopColor={p[2]} />
          <stop offset="1" stopColor={p[3]} />
        </linearGradient>
        <radialGradient id={`${id}-r`} cx="0.78" cy="0.3" r="0.45">
          <stop offset="0" stopColor="#ffb070" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffb070" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="400" fill={`url(#${id}-g)`} />
      <rect width="1280" height="400" fill={`url(#${id}-r)`} />
      <g stroke="#ffd2ad" strokeOpacity="0.16" strokeWidth="2" fill="none">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${-200 + i * 70} 420 C ${300 + i * 60} ${330 - i * 12}, ${700 + i * 40} ${160 - i * 8}, 1500 ${-40 + i * 22}`}
          />
        ))}
      </g>
      <g fill="#120b08" fillOpacity="0.5" transform="translate(40 -120)">
        {variant % 3 === 0 && (
          <>
            <rect x="860" y="215" width="300" height="14" rx="7" />
            <rect x="878" y="176" width="26" height="92" rx="6" />
            <rect x="912" y="190" width="18" height="64" rx="5" />
            <rect x="1116" y="176" width="26" height="92" rx="6" />
            <rect x="1090" y="190" width="18" height="64" rx="5" />
          </>
        )}
        {variant % 3 === 1 && (
          <path
            d="M880 260 C 940 200, 1000 300, 1060 240 S 1160 220, 1200 250"
            stroke="#120b08"
            strokeOpacity="0.5"
            strokeWidth="16"
            fill="none"
            strokeLinecap="round"
          />
        )}
        {variant % 3 === 2 && <circle cx="1010" cy="220" r="64" />}
      </g>
    </svg>
  );
}
