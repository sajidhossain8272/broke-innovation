export function SVGIllustration() {
  return (
    <svg
      role="img"
      aria-label="Abstract engineering system illustration"
      viewBox="0 0 560 560"
      className="h-auto w-full"
    >
      <defs>
        <pattern id="engineering-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
        </pattern>
        <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="560" height="560" rx="24" fill="#151518" />
      <rect width="560" height="560" rx="24" fill="url(#engineering-grid)" />
      <circle cx="280" cy="280" r="184" fill="none" stroke="rgba(255,255,255,.08)" />
      <circle cx="280" cy="280" r="128" fill="none" stroke="rgba(255,255,255,.08)" />
      <circle cx="280" cy="280" r="72" fill="none" stroke="rgba(249,115,22,.24)" />

      <path
        d="M152 316A136 136 0 0 1 360 164"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M390 196A136 136 0 0 1 410 350"
        fill="none"
        stroke="#F97316"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M386 385A136 136 0 0 1 218 404"
        fill="none"
        stroke="#EA580C"
        strokeWidth="14"
        strokeLinecap="round"
      />

      <path d="M168 192H280L392 312" fill="none" stroke="rgba(255,255,255,.18)" />
      <path d="M132 372H260L412 224" fill="none" stroke="rgba(255,255,255,.14)" />
      <path d="M280 112V448" fill="none" stroke="rgba(249,115,22,.18)" />
      <path d="M112 280H448" fill="none" stroke="rgba(249,115,22,.14)" />

      {[
        [168, 192],
        [392, 312],
        [132, 372],
        [412, 224],
        [280, 112],
        [280, 448],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} filter="url(#node-glow)">
          <circle cx={cx} cy={cy} r="7" fill="#F97316" />
          <circle cx={cx} cy={cy} r="15" fill="none" stroke="rgba(249,115,22,.22)" />
        </g>
      ))}

      <rect x="214" y="238" width="132" height="84" rx="18" fill="#1A1A1E" stroke="rgba(255,255,255,.1)" />
      <path d="M244 280H316" stroke="#FFFFFF" strokeOpacity=".7" strokeLinecap="round" />
      <path d="M256 300H304" stroke="#A1A1AA" strokeOpacity=".8" strokeLinecap="round" />
      <circle cx="244" cy="260" r="5" fill="#F97316" />
    </svg>
  );
}
