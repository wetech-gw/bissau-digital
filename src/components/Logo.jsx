export default function Logo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <defs>
        <linearGradient id={`g-${size}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C896" />
          <stop offset="100%" stopColor="#1A9FFF" />
        </linearGradient>
      </defs>
      <path d="M10 6 L10 46 L30 46 C39 46 46 40.5 46 33 C46 27.5 43 24 38.5 22 C42 20 44.5 16.5 44.5 12 C44.5 8 40.5 6 30 6 Z M18 13 L28 13 C31.5 13 35 14.8 35 18.5 C35 22.2 31.5 24 28 24 L18 24 Z M18 31 L30 31 C34.5 31 37.5 33 37.5 36.5 C37.5 40 34 39 30 39 L18 39 Z" fill={`url(#g-${size})`} />
      <circle cx="44" cy="10" r="7" fill="#FF9D00" />
      <rect x="8" y="40" width="6" height="6" rx="1.2" fill="#00C896" opacity="0.7" />
      <rect x="16" y="40" width="6" height="6" rx="1.2" fill="#00C896" opacity="0.38" />
      <rect x="8" y="48" width="6" height="6" rx="1.2" fill="#00C896" opacity="0.2" />
    </svg>
  );
}