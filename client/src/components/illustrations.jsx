export function TouristPlacesIllustration({ className }) {
  return (
    <svg viewBox="0 0 520 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAF4F8" />
          <stop offset="100%" stopColor="#FBF2E4" />
        </linearGradient>
        <linearGradient id="tp-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#AED4E8" />
          <stop offset="100%" stopColor="#7FB5D9" />
        </linearGradient>
        <radialGradient id="tp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2C079" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F2C079" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="300" fill="url(#tp-sky)" />
      <circle cx="430" cy="62" r="52" fill="url(#tp-glow)" />
      <circle cx="430" cy="62" r="26" fill="#F2C079" />
      <path d="M74,64 q8,-14 26,0 q10,-10 20,2 q-3,12 -16,12 h-22 q-13,-2 -8,-14 z" fill="#FFFFFF" opacity="0.9" />
      <path d="M300,40 q7,-12 22,0 q8,-8 17,2 q-2,10 -13,10 h-18 q-11,-2 -8,-12 z" fill="#FFFFFF" opacity="0.85" />
      <path d="M40,190 L130,84 L220,190 Z" fill="#A9C9C0" />
      <path d="M150,190 L250,70 L350,190 Z" fill="#8FBBAE" />
      <path d="M130,84 L114,108 L126,104 L134,112 L146,100 Z" fill="#F7FAF8" />
      <path d="M250,70 L232,98 L244,92 L254,102 L268,88 Z" fill="#F7FAF8" />
      <path d="M0,205 C80,178 150,180 240,194 C330,208 420,196 520,178 L520,230 L0,230 Z" fill="#D6E6DE" opacity="0.8" />
      <path d="M140,238 C210,214 300,218 372,240 C330,274 210,278 140,238 Z" fill="url(#tp-lake)" />
      <path d="M148,240 C200,222 280,224 362,242" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="3 7" fill="none" strokeLinecap="round" />
      <path d="M238,246 h22 l-3,7 h-16 z" fill="#C4573B" />
      <path d="M256,246 l14,-18 v16 z" fill="#F7FAF8" />
      <path d="M84,218 v-58 a12,12 0 0 1 24,0 v58 z" fill="#D97B54" />
      <rect x="88" y="174" width="9" height="13" rx="4.5" fill="#8A4A2F" opacity="0.65" />
      <path d="M104,160 v-14" stroke="#7A3B24" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M104,160 l20,6 -20,6 z" fill="#B5442E" />
      <path d="M392,218 v-30 a22,22 0 0 1 44,0 v30 z" fill="#F2E3C7" />
      <rect x="388" y="218" width="52" height="7" rx="3" fill="#E4D2AE" />
      <rect x="394" y="225" width="40" height="7" rx="3" fill="#DCC89E" />
      <path d="M410,200 a8,8 0 0 1 8,8 v6 h-16 v-6 a8,8 0 0 1 8,-8 z" fill="#B08A3E" />
      <path d="M414,186 l4,-7 4,7 z" fill="#D9A441" />
      <circle cx="418" cy="178" r="2.5" fill="#D9A441" />
      <path d="M400,238 C428,222 466,226 520,238 L520,300 L392,300 Z" fill="#F4E3C7" />
      <path d="M452,246 q10,-28 -6,-52" stroke="#B0713F" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M446,194 q-22,-12 -34,2 q26,4 34,-2 z" fill="#6FA08A" />
      <path d="M452,190 q-6,-22 10,-30 q10,18 -10,30 z" fill="#7FB5A2" />
      <path d="M458,194 q24,-10 32,4 q-24,6 -32,-4 z" fill="#6FA08A" />
      <path d="M122,208 C150,178 190,196 224,186 C258,176 300,196 330,188 C358,180 384,196 402,212" fill="none" stroke="#3E7B6B" strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round" opacity="0.75" />
      {[
        [122, 208],
        [224, 186],
        [330, 188],
        [402, 212],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#FFFFFF" stroke="#3E7B6B" strokeWidth="3" />
      ))}
      <path d="M0,268 C120,250 260,254 520,264 L520,300 L0,300 Z" fill="#EAF1E3" opacity="0.9" />
      <path d="M60,282 q6,-4 12,0" stroke="#B8CDB4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M180,276 q6,-4 12,0" stroke="#B8CDB4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M300,284 q6,-4 12,0" stroke="#B8CDB4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function FoodIllustration({ className }) {
  return (
    <svg viewBox="0 0 260 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="fd-bg" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FDF1E3" />
          <stop offset="100%" stopColor="#FBF6EF" />
        </radialGradient>
        <linearGradient id="fd-bowl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6C9A8" />
          <stop offset="100%" stopColor="#E8A17E" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="92" rx="118" ry="70" fill="url(#fd-bg)" />
      <circle cx="130" cy="96" r="52" fill="none" stroke="#D97B54" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 6" />
      <path d="M72,92 a58,40 0 0 0 116,0 z" fill="url(#fd-bowl)" />
      <ellipse cx="130" cy="92" rx="58" ry="13" fill="#D97B54" />
      <ellipse cx="130" cy="90" rx="50" ry="10" fill="#C4573B" />
      <path d="M112,90 q10,-6 18,0 q10,6 20,0" stroke="#E8876E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M118,66 q6,-8 0,-16 M138,66 q6,-8 0,-16" stroke="#D9A441" strokeOpacity="0.65" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="196" cy="56" rx="22" ry="8" fill="#E4D2AE" />
      <ellipse cx="196" cy="53" rx="22" ry="8" fill="#F4E3C7" />
      <path d="M183,49 a13,6 0 0 1 26,0 z" fill="#FFFFFF" />
      <path d="M187,50 q4,3 9,0 M189,53 q4,3 9,0" stroke="#D9C49A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M206,28 q10,2 9,14 q-1,9 -10,7 q-7,-3 -4,-12 q1,-7 5,-9 z" fill="#C4573B" />
      <path d="M210,26 q5,-4 8,1" stroke="#6FA08A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="56" r="11" fill="#D9644C" />
      <path d="M64,45 q-9,-10 3,-13 q9,-2 6,7 z" fill="#7FB5A2" />
      <path d="M58,52 q3,-4 6,0" stroke="#B5442E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="108" cy="30" rx="10" ry="7" fill="#F4E3C7" transform="rotate(-18 108 30)" />
      <ellipse cx="108" cy="29" rx="6" ry="4" fill="#E8D8C8" transform="rotate(-18 108 29)" />
      <path d="M52,116 q-16,-8 -10,-22 q5,-12 19,-7 q-4,15 -9,29 z" fill="#7FB5A2" />
      <path d="M54,112 q6,-8 12,-12" stroke="#5A8CA8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <circle cx="80" cy="84" r="2.5" fill="#B0713F" />
      <circle cx="176" cy="88" r="2.5" fill="#B0713F" />
      <circle cx="130" cy="128" r="2.5" fill="#D97B54" />
      <path d="M238,30 l0,10 M233,35 l10,0" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      <path d="M30,132 l0,8 M26,136 l8,0" stroke="#E8876E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function CultureIllustration({ className }) {
  return (
    <svg viewBox="0 0 260 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="cu-bg" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#F6EEF4" />
          <stop offset="100%" stopColor="#FBF6F0" />
        </radialGradient>
        <linearGradient id="cu-skirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8E6BAE" />
          <stop offset="100%" stopColor="#6E4F92" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="88" rx="118" ry="70" fill="url(#cu-bg)" />
      <path d="M78,132 q52,-24 104,0" stroke="#B79AC8" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M88,138 q42,-18 84,0" stroke="#EAC68F" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M98,144 q32,-12 64,0" stroke="#8E6BAE" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />
      <circle cx="186" cy="46" r="7.5" fill="#4A3B53" />
      <circle cx="184" cy="42" r="5" fill="#3A2E42" />
      <path d="M186,54 q7,10 0,18 l-7,-4 q4,-11 7,-14 z" fill="#8E6BAE" />
      <path d="M179,72 q-8,26 3,40 q18,12 32,0 q-4,-16 -1,-34 q-14,8 -34,-6 z" fill="url(#cu-skirt)" />
      <path d="M176,106 q12,4 24,-2" stroke="#EAC68F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M184,66 q-12,7 -9,18" stroke="#4A3B53" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M188,64 q13,3 15,-9" stroke="#4A3B53" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="175" cy="83" r="1.8" fill="#D9A441" />
      <circle cx="171" cy="88" r="1.8" fill="#D9A441" />
      <path d="M46,128 v-38 a20,14 0 0 1 40,0 v38 z" fill="#E8B4C8" />
      <path d="M56,128 v-14 a10,10 0 0 1 20,0 v14 z" fill="#8E6BAE" opacity="0.85" />
      <path d="M54,92 q6,-5 12,0" stroke="#D9A441" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M52,102 q8,-5 16,0" stroke="#D9A441" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
      <circle cx="66" cy="82" r="5" fill="#D9A441" />
      <ellipse cx="54" cy="138" rx="15" ry="6" fill="#8E6BAE" />
      <path d="M39,138 v-7 a15,4.5 0 0 1 30,0 v7 z" fill="#6E4F92" />
      <path d="M41,130 q13,-5 26,0" stroke="#F4E3C7" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d="M118,26 q5,16 -2,26" stroke="#3E7B6B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="117" cy="42" r="11" fill="#6FA08A" opacity="0.4" />
      <circle cx="117" cy="44" r="7.5" fill="#3E7B6B" />
      <circle cx="117" cy="44" r="3.5" fill="#D9A441" />
      <path d="M106,30 l-6,-4 M108,36 l-9,-2" stroke="#6FA08A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M128,32 l6,-5 M126,38 l9,-3" stroke="#6FA08A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M232,44 l0,9 M227.5,48.5 l9,0" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      <circle cx="238" cy="96" r="2.5" fill="#B79AC8" />
      <circle cx="30" cy="52" r="2.5" fill="#EAC68F" />
    </svg>
  )
}

export function FestivalsIllustration({ className }) {
  return (
    <svg viewBox="0 0 260 160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="fe-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3D3A6E" />
          <stop offset="100%" stopColor="#8E6BAE" />
        </linearGradient>
      </defs>
      <rect width="260" height="160" fill="url(#fe-sky)" />
      <circle cx="40" cy="26" r="1.3" fill="#FFFFFF" opacity="0.7" />
      <circle cx="90" cy="14" r="1.3" fill="#FFFFFF" opacity="0.5" />
      <circle cx="170" cy="22" r="1.3" fill="#FFFFFF" opacity="0.6" />
      <circle cx="225" cy="40" r="1.3" fill="#FFFFFF" opacity="0.5" />
      <path d="M16,20 q58,16 114,8 q56,-8 114,10" stroke="#F4E3C7" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <g strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1="58" y1="58" x2={58 + 16 * Math.cos((a * Math.PI) / 180)} y2={58 + 16 * Math.sin((a * Math.PI) / 180)} stroke="#F2C079" strokeWidth="2" />
        ))}
        {[22, 67, 112, 157, 202, 247, 292, 337].map((a) => (
          <line key={a} x1="58" y1="58" x2={58 + 24 * Math.cos((a * Math.PI) / 180)} y2={58 + 24 * Math.sin((a * Math.PI) / 180)} stroke="#F2C079" strokeWidth="1.2" opacity="0.7" />
        ))}
      </g>
      <circle cx="58" cy="58" r="3" fill="#F2C079" />
      <g strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1="210" y1="42" x2={210 + 14 * Math.cos((a * Math.PI) / 180)} y2={42 + 14 * Math.sin((a * Math.PI) / 180)} stroke="#E8876E" strokeWidth="2" />
        ))}
      </g>
      <circle cx="210" cy="42" r="2.5" fill="#E8876E" />
      {[
        { x: 44, y: 26, c: "#E8876E" },
        { x: 92, y: 28, c: "#F2C079" },
        { x: 138, y: 24, c: "#D99BC0" },
        { x: 184, y: 26, c: "#E8B4C8" },
      ].map((l) => (
        <g key={l.x}>
          <circle cx={l.x} cy={l.y + 8} r="12" fill={l.c} opacity="0.35" />
          <rect x={l.x - 5} y={l.y + 4} width="10" height="14" rx="4" fill={l.c} />
          <path d={`M${l.x},${l.y + 18} v3`} stroke={l.c} strokeWidth="1.5" />
          <circle cx={l.x} cy={l.y + 24} r="1.6" fill="#F4E3C7" />
        </g>
      ))}
      <path d="M0,138 q130,-12 260,-4 l0,26 l-260,0 z" fill="#2E3650" opacity="0.6" />
      <circle cx="112" cy="132" r="13" fill="#F2C079" opacity="0.45" />
      <path d="M112,124 q5,7 0,13 q-5,-6 0,-13 z" fill="#F2C079" />
      <path d="M96,134 h32 l-4,7 h-24 z" fill="#6E4F92" />
      <path d="M196,150 v-32 a11,11 0 0 1 22,0 v32 z" fill="#2E3650" />
      <path d="M200,118 h14 l-3,6 h-8 z" fill="#2E3650" />
      <rect x="24" y="96" width="5" height="5" rx="1" fill="#D99BC0" transform="rotate(24 26 98)" />
      <rect x="168" y="88" width="5" height="5" rx="1" fill="#F2C079" transform="rotate(-18 170 90)" />
      <rect x="240" y="100" width="5" height="5" rx="1" fill="#8FBBAE" transform="rotate(36 242 102)" />
      <circle cx="60" cy="110" r="2.2" fill="#E8876E" />
      <circle cx="228" cy="64" r="2.2" fill="#D99BC0" />
      <circle cx="132" cy="110" r="2.2" fill="#F2C079" />
    </svg>
  )
}

export function TravelEssentialsIllustration({ className }) {
  return (
    <svg viewBox="0 0 260 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="te-bg" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#F3F1EC" />
          <stop offset="100%" stopColor="#FBF9F5" />
        </radialGradient>
      </defs>
      <ellipse cx="130" cy="88" rx="118" ry="70" fill="url(#te-bg)" />
      <path d="M84,52 C96,44 112,44 122,52" stroke="#B08A3E" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2 5" fill="none" />
      <path d="M154,60 C166,72 172,84 168,92" stroke="#B08A3E" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2 5" fill="none" />
      <path d="M112,128 C96,122 86,112 82,102" stroke="#B08A3E" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2 5" fill="none" />
      <path d="M148,124 C158,116 168,106 172,100" stroke="#B08A3E" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2 5" fill="none" />
      <g transform="rotate(-6 52 40)">
        <rect x="34" y="22" width="36" height="36" rx="11" fill="#DCEAF7" />
        <circle cx="52" cy="40" r="12" fill="#FFFFFF" />
        <path d="M52,30 l4,9 -4,3 z" fill="#C4573B" />
        <path d="M52,50 l-4,-9 4,-3 z" fill="#3E7B6B" />
      </g>
      <g transform="rotate(5 170 38)">
        <rect x="152" y="20" width="36" height="36" rx="11" fill="#E3EFE6" />
        <rect x="160" y="27" width="20" height="24" rx="3" fill="#FFFFFF" />
        <rect x="160" y="27" width="20" height="6" rx="3" fill="#6FA08A" />
        <circle cx="165" cy="31" r="1.4" fill="#FFFFFF" />
        <circle cx="171" cy="31" r="1.4" fill="#FFFFFF" />
        <circle cx="177" cy="31" r="1.4" fill="#FFFFFF" />
        <path d="M164,39 h12 M164,43 h12 M164,47 h7" stroke="#6FA08A" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g transform="rotate(-4 202 96)">
        <rect x="184" y="78" width="36" height="36" rx="11" fill="#FBE8DC" />
        <circle cx="199" cy="92" r="6" fill="#F2C079" />
        <path d="M199,83 v-4 M199,101 v4 M189,92 h-4 M209,92 h4 M193,86 l-3,-3 M205,98 l3,3 M205,86 l3,-3 M193,98 l-3,3" stroke="#D9A441" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M204,100 q4,-4 8,0 q3,0 3,4 q0,3 -4,3 h-10 q-4,0 -4,-4 q0,-3 4,-3 z" fill="#FFFFFF" stroke="#D97B54" strokeWidth="1.5" />
      </g>
      <g transform="rotate(8 96 108)">
        <rect x="78" y="90" width="36" height="36" rx="11" fill="#F7EDDA" />
        <path d="M88,110 l18,-14 -6,16 -5,-3 z" fill="#B08A3E" />
      </g>
      <g transform="rotate(3 48 104)">
        <rect x="30" y="86" width="36" height="36" rx="11" fill="#EEE5F6" />
        <rect x="38" y="94" width="20" height="20" rx="2.5" fill="#8E6BAE" />
        <rect x="43" y="106" width="10" height="8" rx="1.5" fill="#F6EEF4" />
        <circle cx="43" cy="98" r="1.4" fill="#F6EEF4" />
        <circle cx="48" cy="98" r="1.4" fill="#F6EEF4" />
        <circle cx="53" cy="98" r="1.4" fill="#F6EEF4" />
      </g>
      <g transform="rotate(-8 138 60)">
        <rect x="120" y="42" width="36" height="36" rx="11" fill="#FBE8DC" />
        <path d="M138,48 c4.5,0 8,3.5 8,8 c0,6.5 -8,12.5 -8,12.5 s-8,-6 -8,-12.5 c0,-4.5 3.5,-8 8,-8 z" fill="#D97B54" />
        <circle cx="138" cy="55" r="2.6" fill="#FBE8DC" />
      </g>
      <path d="M236,30 l0,9 M231.5,34.5 l9,0" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      <circle cx="30" cy="30" r="2.5" fill="#8FBBAE" />
      <circle cx="240" cy="128" r="2.5" fill="#B79AC8" />
    </svg>
  )
}
