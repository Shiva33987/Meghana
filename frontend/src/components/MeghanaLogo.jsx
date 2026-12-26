import React from "react";

export function MeghanaLogoEmblem({ className = "w-14 h-16" }) {
  return (
    <svg
      viewBox="0 0 140 164"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ovalRim" x1="20" y1="10" x2="120" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <radialGradient id="ovalInner" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F8FAFC" />
        </radialGradient>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.12" />
        </filter>
      </defs>

      <ellipse
        cx="70"
        cy="82"
        rx="63"
        ry="75"
        fill="url(#ovalInner)"
        stroke="url(#ovalRim)"
        strokeWidth="5"
        filter="url(#softShadow)"
      />
      <ellipse cx="70" cy="82" rx="58" ry="70" fill="none" stroke="#F1F5F9" strokeWidth="1.5" />

      <g>
        <path
          d="M70 84C70 84 42 66.5 42 48.5C42 39.4 49.2 32 58.2 32C63.6 32 68.1 34.8 70 39C71.9 34.8 76.4 32 81.8 32C90.8 32 98 39.4 98 48.5C98 66.5 70 84 70 84Z"
          fill="#C82032"
        />
        <rect x="65.8" y="43" width="8.4" height="22" rx="1.4" fill="#FFFFFF" />
        <rect x="59" y="49.8" width="22" height="8.4" rx="1.4" fill="#FFFFFF" />
      </g>

      <g>
        <path
          d="M32 108.5C35.5 100.5 43.2 91.5 52.8 91.5C58.8 91.5 64.2 95.8 72.5 96.2C78.2 96.5 83.2 94.8 87.6 92.2C91.2 90 95.4 85.2 99.2 83.4C101.4 82.4 103.5 83.9 102.6 86.2C101.2 89.6 97.6 93.8 94.2 96.8C99.5 93.5 104.8 87.8 108.2 85.4C110.3 83.9 112.6 85.6 111.3 88.1C109 92.6 103.2 98.4 98.5 101.8C103.2 99.2 108.4 94.4 111.4 92.2C113.2 90.9 115.2 92.5 113.8 94.8C110.8 99.8 103.5 106.4 97.2 109.6C88.5 114.1 76.4 115.8 64.2 115.2C56.4 114.8 49.2 116.8 42.5 122.4C40.4 124.2 37.8 123.5 36.2 121.2L32.2 115.2C30.8 113.1 30.8 111.2 32 108.5Z"
          fill="#0072BC"
        />
        <path
          d="M57 104.5C64.5 104.5 74.5 103.2 83.5 99.2"
          stroke="#EFF7FC"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}

export function MeghanaLogo({ className = "", compact = false, showWordmark = true }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <MeghanaLogoEmblem className={compact ? "w-10 h-12 shrink-0" : "w-12 h-14 shrink-0"} />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-tight text-[#C82032] ${
              compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
            }`}
          >
            MEGHANA
          </span>
          <span
            className={`font-extrabold tracking-[0.14em] text-[#0072BC] ${
              compact ? "text-[11px] sm:text-xs mt-0.5" : "text-xs sm:text-sm mt-0.5"
            }`}
          >
            HOSPITAL
          </span>
        </div>
      )}
    </div>
  );
}

