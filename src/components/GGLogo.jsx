function GGLogo({ size = 110 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shieldG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d7a2d" />
          <stop offset="100%" stopColor="#1a4d1a" />
        </linearGradient>
        <linearGradient id="letterG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="60%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="barG" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#86efac" />
        </linearGradient>
      </defs>
      <path d="M55 6 L96 22 L96 56 C96 78 78 95 55 104 C32 95 14 78 14 56 L14 22 Z" fill="url(#shieldG)" />
      <path d="M55 12 L90 26 L90 56 C90 75 74 91 55 99 C36 91 20 75 20 56 L20 26 Z" fill="#1e6b1e" />
      <polygon points="55,4 82,14 55,24 28,14" fill="#0f2e0f" />
      <line x1="82" y1="14" x2="82" y2="23" stroke="#0f2e0f" strokeWidth="2" />
      <circle cx="82" cy="24" r="2.5" fill="#4ade80" />
      <rect x="51" y="14" width="8" height="8" rx="1" fill="#0f2e0f" />
      <text x="24" y="78" fontSize="50" fontWeight="900" fill="url(#letterG)" fontFamily="Arial Black, Arial, sans-serif">
        G
      </text>
      <path d="M52 68 L58 74 L74 54" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="79" y="70" width="5" height="7" rx="1.5" fill="url(#barG)" />
      <rect x="85" y="64" width="5" height="13" rx="1.5" fill="url(#barG)" />
      <rect x="91" y="57" width="5" height="20" rx="1.5" fill="url(#barG)" />
    </svg>
  )
}

export default GGLogo
