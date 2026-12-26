import React from "react";

/**
 * Rich 3D-shaded anatomical organ illustrations with specular highlights,
 * depth gradients, and soft drop shadows for the Centers of Excellence bento grid.
 */
export function Heart3D({ className = "w-44 h-48" }) {
  return (
    <svg viewBox="0 0 220 240" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="heartBody" cx="42%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FF5A67" />
          <stop offset="55%" stopColor="#C82032" />
          <stop offset="100%" stopColor="#7F101D" />
        </radialGradient>
        <linearGradient id="aortaBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#0072BC" />
          <stop offset="100%" stopColor="#0B3C68" />
        </linearGradient>
        <linearGradient id="aortaRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="60%" stopColor="#C82032" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <filter id="organShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#0B3C68" floodOpacity="0.18" />
        </filter>
      </defs>
      <g className="drop-shadow-md">
        {/* Superior Vena Cava (Blue) */}
        <path d="M68 28C68 20 88 20 88 28V90H68V28Z" fill="url(#aortaBlue)" />
        <ellipse cx="78" cy="28" rx="10" ry="4" fill="#0B3C68" />
        {/* Aortic Arch (Red) */}
        <path
          d="M92 78C92 40 138 30 144 68V94H122V68C120 52 108 54 108 78H92Z"
          fill="url(#aortaRed)"
        />
        <rect x="104" y="24" width="9" height="22" rx="4" fill="url(#aortaRed)" />
        <rect x="118" y="22" width="9" height="22" rx="4" fill="url(#aortaRed)" />
        <rect x="132" y="28" width="9" height="20" rx="4" fill="url(#aortaRed)" />
        {/* Pulmonary Artery (Blue) */}
        <path d="M98 86C116 74 152 72 164 84C168 90 162 98 152 96C136 92 114 96 102 104L98 86Z" fill="url(#aortaBlue)" />
        {/* Main Ventricles */}
        <path
          d="M64 96C44 114 48 156 76 186C96 208 118 220 132 214C154 204 166 164 156 126C148 96 118 82 94 86C80 88 70 90 64 96Z"
          fill="url(#heartBody)"
        />
        {/* Left Atrium Auricle */}
        <path d="M138 96C156 96 168 112 158 128C148 134 134 122 138 96Z" fill="#FDA4AF" opacity="0.85" />
        {/* Coronary Vessels */}
        <path d="M104 112C108 136 102 166 116 196" stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
        <path d="M105 142C120 148 132 162 138 178" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        <path d="M84 128C76 146 80 166 90 182" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
        {/* Specular Highlight */}
        <ellipse cx="80" cy="128" rx="12" ry="26" transform="rotate(-18 80 128)" fill="#FFFFFF" opacity="0.22" />
      </g>
    </svg>
  );
}

export function Brain3D({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="brainGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="55%" stopColor="#F4A6A0" />
          <stop offset="100%" stopColor="#C96B63" />
        </radialGradient>
        <linearGradient id="stemGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#0072BC" />
        </linearGradient>
      </defs>
      <g className="drop-shadow-md">
        {/* Brainstem */}
        <path d="M104 114L114 148H132L124 112H104Z" fill="url(#stemGrad)" />
        {/* Cerebellum */}
        <ellipse cx="136" cy="112" rx="26" ry="18" fill="#86EFAC" stroke="#16A34A" strokeWidth="1.5" />
        {/* Cerebrum */}
        <path
          d="M42 86C34 62 52 32 88 26C128 20 164 42 166 76C168 96 150 108 130 106C116 104 108 114 90 114C62 114 46 102 42 86Z"
          fill="url(#brainGrad)"
        />
        {/* Gyri Folds */}
        <path d="M58 64C70 54 88 58 96 68M78 42C96 38 114 48 122 60M112 72C126 64 144 68 152 80M60 88C74 82 90 88 98 98" stroke="#B4534B" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
        <ellipse cx="88" cy="46" rx="18" ry="8" fill="#FFFFFF" opacity="0.25" />
      </g>
    </svg>
  );
}

export function Joint3D({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 160 170" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boneGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <g className="drop-shadow-md">
        {/* Femur */}
        <path d="M62 12H98L94 64C104 72 102 82 88 82H72C58 82 56 72 66 64L62 12Z" fill="url(#boneGrad)" />
        {/* Cartilage */}
        <path d="M60 82C72 88 88 88 100 82C102 92 94 98 80 98C66 98 58 92 60 82Z" fill="#38BDF8" />
        {/* Tibia */}
        <path d="M64 100H96L102 158H58L64 100Z" fill="url(#boneGrad)" />
        {/* Ligaments */}
        <path d="M56 64C48 82 48 100 56 118" stroke="#0072BC" strokeWidth="6" strokeLinecap="round" />
        <path d="M104 64C112 82 112 100 104 118" stroke="#C82032" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Digestive3D({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="liverGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
        <radialGradient id="stomachGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>
      <g className="drop-shadow-md">
        {/* Liver */}
        <path d="M36 42C66 28 112 32 116 54C102 68 64 78 38 72C32 62 32 50 36 42Z" fill="url(#liverGrad)" />
        {/* Stomach */}
        <path d="M108 32V52C128 52 142 68 134 90C126 108 98 110 86 96C76 84 86 64 96 58V32H108Z" fill="url(#stomachGrad)" />
        {/* Intestines */}
        <rect x="46" y="100" width="88" height="58" rx="22" fill="#FDA4AF" stroke="#E11D48" strokeWidth="3" />
        <path d="M62 116H118M62 130H118M62 144H118" stroke="#BE123C" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
      </g>
    </svg>
  );
}

export function Lungs3D({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 180 170" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="lungGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="60%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#BE123C" />
        </radialGradient>
      </defs>
      <g className="drop-shadow-md">
        {/* Trachea */}
        <rect x="82" y="16" width="16" height="54" rx="6" fill="#93C5FD" />
        <path d="M84 30H96M84 40H96M84 50H96" stroke="#0072BC" strokeWidth="2" />
        {/* Left Lung */}
        <path d="M78 46C52 48 30 82 30 124C30 144 48 152 68 144C78 140 82 124 80 96V46H78Z" fill="url(#lungGrad)" />
        {/* Right Lung */}
        <path d="M102 46C128 48 150 82 150 124C150 144 132 152 112 144C102 140 98 124 100 96V46H102Z" fill="url(#lungGrad)" />
        {/* Bronchial Tree */}
        <path d="M90 68L62 96M62 96L48 118M62 96L68 124M90 68L118 96M118 96L132 118M118 96L112 124" stroke="#0072BC" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </g>
    </svg>
  );
}

export function Gynae3D({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 180 160" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="gynaeGrad" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="100%" stopColor="#C82032" />
        </radialGradient>
      </defs>
      <g className="drop-shadow-md">
        <path d="M56 44C72 34 108 34 124 44L104 98C100 108 80 108 76 98L56 44Z" fill="url(#gynaeGrad)" />
        <rect x="81" y="98" width="18" height="42" rx="8" fill="url(#gynaeGrad)" />
        <path d="M58 46C38 40 24 52 24 68" stroke="#FB7185" strokeWidth="8" strokeLinecap="round" />
        <path d="M122 46C142 40 156 52 156 68" stroke="#FB7185" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="28" cy="76" rx="12" ry="9" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
        <ellipse cx="152" cy="76" rx="12" ry="9" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function Oncology3D({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 160" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="cellGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="60%" stopColor="#0072BC" />
          <stop offset="100%" stopColor="#0B3C68" />
        </radialGradient>
      </defs>
      <g className="drop-shadow-md">
        <circle cx="90" cy="80" r="46" fill="url(#cellGrad)" />
        <circle cx="90" cy="80" r="22" fill="#C82032" />
        <circle cx="82" cy="72" r="7" fill="#FFFFFF" opacity="0.35" />
        <circle cx="38" cy="48" r="14" fill="#38BDF8" opacity="0.8" />
        <circle cx="144" cy="52" r="11" fill="#FB7185" opacity="0.85" />
        <circle cx="138" cy="118" r="16" fill="#0072BC" opacity="0.75" />
      </g>
    </svg>
  );
}

export function Kidney3D({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 160" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="kidneyGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="60%" stopColor="#C82032" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
      </defs>
      <g className="drop-shadow-md">
        {/* Left Kidney */}
        <path d="M56 32C32 34 22 64 28 94C34 120 56 130 68 118C76 110 70 94 64 80C60 70 68 58 72 48C74 38 66 32 56 32Z" fill="url(#kidneyGrad)" />
        {/* Right Kidney */}
        <path d="M124 32C148 34 158 64 152 94C146 120 124 130 112 118C104 110 110 94 116 80C120 70 112 58 108 48C106 38 114 32 124 32Z" fill="url(#kidneyGrad)" />
        {/* Vessels */}
        <path d="M86 24V138" stroke="#0072BC" strokeWidth="8" strokeLinecap="round" />
        <path d="M96 24V138" stroke="#C82032" strokeWidth="8" strokeLinecap="round" />
        <path d="M68 78H86M96 78H112" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

