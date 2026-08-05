import { useId } from "react"

const INK = "#2E3650"
const CREAM = "#F6EDDB"

function MountainScene() {
  return (
    <>
      <circle cx="316" cy="74" r="26" fill="#F2C079" opacity="0.9" />
      <circle cx="316" cy="74" r="48" fill="#F2C079" opacity="0.25" />
      <path d="M0,236 C60,212 120,220 180,200 C240,180 280,196 320,182 C360,168 390,180 400,172 L400,300 L0,300 Z" fill={CREAM} opacity="0.5" />
      <path d="M0,252 C80,226 170,236 250,214 C320,194 370,212 400,202 L400,300 L0,300 Z" fill={CREAM} opacity="0.75" />
      <path d="M0,268 C90,244 190,254 270,234 C330,220 380,234 400,228 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <path d="M120,210 L180,120 L240,210 Z" fill={INK} />
      <path d="M180,120 L196,146 L164,146 Z" fill={CREAM} />
      <path d="M260,236 L320,148 L380,236 Z" fill={INK} opacity="0.9" />
      <path d="M320,148 L336,176 L304,176 Z" fill={CREAM} />
      <path d="M36,252 L84,190 L132,252 Z" fill={INK} opacity="0.7" />
      <path d="M52,252 v-14 M60,252 v-14 M68,252 v-14 M76,252 v-14" stroke="#4E6B4E" strokeWidth="3" strokeLinecap="round" />
      <path d="M292,252 v-14 M300,252 v-14 M308,252 v-14 M316,252 v-14" stroke="#4E6B4E" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

function SnowScene() {
  return (
    <>
      <circle cx="92" cy="66" r="24" fill="#F2C079" opacity="0.85" />
      <path d="M0,212 L90,118 L180,212 Z" fill={INK} opacity="0.9" />
      <path d="M90,118 L112,150 L68,150 Z" fill="#FFFFFF" opacity="0.85" />
      <path d="M120,232 L210,130 L300,232 Z" fill={INK} opacity="0.8" />
      <path d="M210,130 L232,164 L188,164 Z" fill="#FFFFFF" opacity="0.85" />
      <path d="M260,252 L320,186 L380,252 Z" fill={INK} opacity="0.7" />
      <path d="M0,262 C100,240 200,252 300,240 C350,234 380,244 400,238 L400,300 L0,300 Z" fill={CREAM} opacity="0.9" />
      <path d="M120,252 v-10 M132,252 v-12 M144,252 v-10 M156,252 v-12" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M288,262 v-10 M300,262 v-12 M312,262 v-10 M324,262 v-12" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="240" cy="60" r="1.6" fill="#FFFFFF" opacity="0.7" />
      <circle cx="272" cy="84" r="1.6" fill="#FFFFFF" opacity="0.5" />
      <circle cx="310" cy="56" r="1.6" fill="#FFFFFF" opacity="0.6" />
    </>
  )
}

function DesertScene() {
  return (
    <>
      <circle cx="320" cy="70" r="30" fill="#F2C079" opacity="0.9" />
      <circle cx="320" cy="70" r="54" fill="#F2C079" opacity="0.22" />
      <path d="M0,212 C90,184 190,200 280,178 C340,164 380,178 400,168 L400,300 L0,300 Z" fill={CREAM} opacity="0.55" />
      <path d="M0,240 C120,212 260,228 360,206 L400,216 L400,300 L0,300 Z" fill={CREAM} opacity="0.8" />
      <path d="M0,268 C140,244 280,258 400,240 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <path d="M40,216 q30,-16 60,0 M280,196 q26,-14 52,0 M340,180 q22,-12 44,0" stroke="#B98A3E" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M96,190 L150,126 L204,190 Z" fill={INK} opacity="0.92" />
      <rect x="88" y="190" width="124" height="10" fill={INK} opacity="0.92" />
      <path d="M132,126 L138,140 L126,140 Z" fill={CREAM} />
      <path d="M136,190 v-34 M146,190 v-34 M156,190 v-34" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity="0.9" />
    </>
  )
}

function BeachScene() {
  return (
    <>
      <circle cx="292" cy="72" r="26" fill="#F2C079" opacity="0.9" />
      <path d="M0,150 C70,140 110,120 170,128 C240,138 300,120 400,132 L400,190 C300,176 240,196 170,186 C110,176 70,192 0,182 Z" fill={CREAM} opacity="0.35" />
      <path d="M0,196 C90,182 200,194 300,180 C350,174 380,184 400,178 L400,300 L0,300 Z" fill={CREAM} opacity="0.8" />
      <path d="M0,210 C70,200 140,204 200,196 C260,188 320,196 400,190 L400,300 L0,300 Z" fill={INK} opacity="0.7" />
      <path d="M56,224 C72,160 76,116 88,88" stroke="#5A6B4A" strokeWidth="7" strokeLinecap="round" fill="none" />
      <g fill="#4E7A5F">
        <path d="M88,88 Q58,58 36,72 Q66,66 88,88 Z" />
        <path d="M88,88 Q52,88 40,112 Q68,96 88,88 Z" />
        <path d="M88,88 Q114,50 140,62 Q114,68 88,88 Z" />
        <path d="M88,88 Q126,82 136,108 Q108,94 88,88 Z" />
      </g>
      <path d="M226,236 C244,176 250,134 262,108" stroke="#5A6B4A" strokeWidth="6" strokeLinecap="round" fill="none" />
      <g fill="#4E7A5F">
        <path d="M262,108 Q234,80 216,92 Q242,88 262,108 Z" />
        <path d="M262,108 Q230,108 220,130 Q244,116 262,108 Z" />
        <path d="M262,108 Q286,72 308,84 Q284,90 262,108 Z" />
        <path d="M262,108 Q294,104 302,126 Q278,114 262,108 Z" />
      </g>
      <path d="M120,196 q8,-8 16,0 M150,192 q8,-8 16,0" stroke="#B7DBEC" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
    </>
  )
}

function ForestScene() {
  return (
    <>
      <circle cx="70" cy="58" r="20" fill="#F2C079" opacity="0.7" />
      <path d="M0,190 C80,168 160,180 240,160 C300,146 360,162 400,152 L400,300 L0,300 Z" fill={CREAM} opacity="0.4" />
      <path d="M0,228 C120,204 240,216 360,196 C380,192 390,196 400,194 L400,300 L0,300 Z" fill={INK} opacity="0.7" />
      <path d="M60,228 v-56" stroke="#4E6B4E" strokeWidth="12" strokeLinecap="round" />
      <circle cx="66" cy="142" r="40" fill="#4E7A5F" />
      <circle cx="96" cy="112" r="30" fill="#5A8A76" />
      <circle cx="30" cy="116" r="26" fill="#6FA08A" />
      <path d="M190,228 v-46" stroke="#4E6B4E" strokeWidth="10" strokeLinecap="round" />
      <circle cx="194" cy="152" r="34" fill="#4E7A5F" />
      <circle cx="220" cy="126" r="26" fill="#5A8A76" />
      <path d="M300,228 v-38" stroke="#4E6B4E" strokeWidth="9" strokeLinecap="round" />
      <circle cx="304" cy="162" r="28" fill="#4E7A5F" />
      <circle cx="326" cy="138" r="22" fill="#6FA08A" />
      <path d="M150,228 v-24 q20,-10 40,0 v24 z" fill={CREAM} opacity="0.6" />
      <path d="M150,228 v-24 q20,-10 40,0 v24 z" fill={INK} opacity="0.45" />
      <circle cx="150" cy="206" r="4" fill="#F2C079" opacity="0.8" />
      <circle cx="190" cy="206" r="4" fill="#F2C079" opacity="0.8" />
    </>
  )
}

function HeritageScene() {
  return (
    <>
      <circle cx="88" cy="64" r="22" fill="#F2C079" opacity="0.85" />
      <path d="M0,232 C90,212 190,222 280,206 C340,196 380,208 400,202 L400,300 L0,300 Z" fill={CREAM} opacity="0.6" />
      <path d="M0,262 C120,242 260,252 400,238 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <rect x="84" y="180" width="190" height="52" fill={INK} />
      <rect x="76" y="172" width="206" height="12" fill={INK} />
      <path d="M150,172 h-14 v-20 h14 z M196,172 h-14 v-20 h14 z M242,172 h-14 v-20 h14 z" fill={INK} />
      <path d="M150,180 v-16 a28,28 0 0 1 56,0 v16 z" fill={CREAM} opacity="0.9" />
      <circle cx="178" cy="164" r="8" fill={INK} opacity="0.7" />
      <path d="M204,220 q26,-34 52,0 z" fill={INK} opacity="0.9" />
      <path d="M258,220 v-26 q24,-10 48,0 v26 z" fill={INK} opacity="0.8" />
      <path d="M20,196 l16,-34 l16,34 z" fill={INK} opacity="0.65" />
      <path d="M336,222 l16,-34 l16,34 z" fill={INK} opacity="0.65" />
      <path d="M344,188 q8,-8 16,0" stroke={INK} strokeWidth="2" fill="none" opacity="0.5" />
    </>
  )
}

function SpiritualScene() {
  return (
    <>
      <path d="M0,0 L400,0 L400,300 L0,300 Z" fill={INK} opacity="0.15" />
      <circle cx="312" cy="62" r="30" fill="#F2C079" opacity="0.9" />
      <circle cx="312" cy="62" r="54" fill="#F2C079" opacity="0.25" />
      <path d="M0,250 C90,232 190,244 280,230 C340,220 380,232 400,228 L400,300 L0,300 Z" fill={INK} opacity="0.9" />
      <rect x="150" y="190" width="96" height="34" fill={INK} />
      <rect x="138" y="182" width="120" height="12" fill={INK} />
      <path d="M150,182 L198,120 L246,182 Z" fill={INK} />
      <circle cx="198" cy="114" r="6" fill="#F2C079" />
      <rect x="176" y="224" width="44" height="30" fill={INK} />
      <path d="M186,224 l-8,-12 l16,0 z M206,224 l-8,-12 l16,0 z" fill={INK} />
      <path d="M96,258 l10,-14 l-10,-14 M96,244 v-14 M96,232 v-14" stroke={CREAM} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="96" cy="258" r="4" fill="#F2C079" opacity="0.9" />
      <path d="M302,254 l10,-14 l-10,-14 M302,240 v-14 M302,228 v-14" stroke={CREAM} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="302" cy="254" r="4" fill="#F2C079" opacity="0.9" />
      <path d="M56,206 q8,-8 16,0 q8,-8 16,0" stroke={CREAM} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
    </>
  )
}

function HillScene() {
  return (
    <>
      <circle cx="90" cy="56" r="20" fill="#F2C079" opacity="0.8" />
      <g fill="#FFFFFF" opacity="0.75">
        <path d="M120,84 C150,68 200,72 228,88 C252,100 232,112 208,108 C180,118 130,114 112,102 C100,94 108,90 120,84 Z" />
        <path d="M40,120 C60,110 92,112 108,122 C120,130 108,138 92,135 C74,142 44,138 36,130 C30,126 34,124 40,120 Z" />
      </g>
      <path d="M0,200 C90,178 190,192 280,172 C340,160 380,172 400,168 L400,300 L0,300 Z" fill="#4E7A5F" />
      <path d="M0,232 C110,210 230,222 340,204 L400,212 L400,300 L0,300 Z" fill="#3E6B4E" />
      <path d="M0,266 C130,246 260,258 400,242 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <path d="M60,232 C90,246 150,246 180,232 C200,222 240,222 260,232 L260,300 L60,300 Z" fill="#7FB5D9" opacity="0.9" />
      <path d="M60,232 C90,246 150,246 180,232 C200,222 240,222 260,232 L260,300 L60,300 Z" fill={INK} opacity="0.3" />
      <circle cx="140" cy="282" r="3" fill="#F2C079" opacity="0.8" />
      <path d="M330,210 v-10 M340,210 v-12 M350,210 v-10" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    </>
  )
}

function TeaScene() {
  return (
    <>
      <circle cx="306" cy="62" r="24" fill="#F2C079" opacity="0.85" />
      <path d="M0,180 C90,158 190,172 280,154 C340,142 380,154 400,150 L400,300 L0,300 Z" fill="#4E7A5F" />
      <path d="M0,206 C110,186 230,198 340,182 L400,188 L400,300 L0,300 Z" fill="#3E6B4E" />
      <path d="M0,242 C130,222 260,234 400,220 L400,300 L0,300 Z" fill={INK} opacity="0.8" />
      {[40, 90, 140, 190, 240, 290, 340].map((x) => (
        <path key={x} d={`M${x},196 q10,-10 20,0 q10,10 20,0 q10,-10 20,0`} stroke="#2E3650" strokeWidth="2" fill="none" opacity="0.5" />
      ))}
      <path d="M306,62 v6 q-6,10 -6,18 q0,14 12,22 q12,-8 12,-22 q0,-8 -6,-18 z" fill="#4E7A5F" />
      <path d="M330,70 q6,-6 12,0" stroke="#4E7A5F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="56" cy="156" r="12" fill={CREAM} opacity="0.85" />
      <path d="M48,156 q8,-6 16,0 l-8,14 z" fill={CREAM} opacity="0.85" />
      <path d="M48,152 q4,-5 8,0 M56,168 q-8,0 -8,-16" stroke={INK} strokeWidth="1.5" fill="none" opacity="0.6" />
    </>
  )
}

function CityScene() {
  return (
    <>
      <circle cx="306" cy="60" r="24" fill="#F2C079" opacity="0.85" />
      <path d="M0,260 C100,240 240,252 400,238 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <g fill={INK} opacity="0.75">
        <rect x="20" y="190" width="40" height="70" />
        <rect x="70" y="170" width="46" height="90" />
        <rect x="126" y="200" width="36" height="60" />
        <rect x="172" y="160" width="52" height="100" />
        <rect x="234" y="190" width="40" height="70" />
        <rect x="284" y="172" width="48" height="88" />
        <rect x="342" y="196" width="38" height="64" />
      </g>
      <g fill={CREAM} opacity="0.9">
        <rect x="30" y="204" width="20" height="10" />
        <rect x="80" y="184" width="26" height="10" />
        <rect x="182" y="174" width="32" height="10" />
        <rect x="294" y="186" width="28" height="10" />
      </g>
      <path d="M196,160 q26,-34 52,0 z" fill={INK} opacity="0.9" />
      <circle cx="222" cy="156" r="5" fill="#F2C079" opacity="0.9" />
      <path d="M60,158 a18,18 0 0 1 36,0 z" fill={INK} opacity="0.85" />
      <circle cx="78" cy="150" r="4" fill={CREAM} opacity="0.85" />
    </>
  )
}

function LakeScene() {
  return (
    <>
      <circle cx="86" cy="54" r="20" fill="#F2C079" opacity="0.8" />
      <path d="M0,196 C100,172 220,186 320,166 C360,158 390,168 400,164 L400,300 L0,300 Z" fill="#5A8A76" />
      <path d="M0,222 C120,202 240,214 360,196 L400,200 L400,300 L0,300 Z" fill="#3E6B4E" />
      <path d="M0,268 C140,248 280,260 400,246 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <path d="M60,222 C90,238 160,238 190,222 C210,210 250,210 270,222 L270,300 L60,300 Z" fill="#7FB5D9" />
      <path d="M60,222 C90,238 160,238 190,222 C210,210 250,210 270,222 L270,300 L60,300 Z" fill={INK} opacity="0.25" />
      <path d="M150,268 q16,10 32,0 l-4,10 q-12,8 -24,0 z" fill={INK} opacity="0.85" />
      <path d="M150,262 v14 M166,262 v14" stroke="#F6EDDB" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M300,196 q10,-10 20,0 M340,190 q10,-10 20,0" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
    </>
  )
}

function IslandScene() {
  return (
    <>
      <path d="M0,0 L400,0 L400,300 L0,300 Z" fill="#7FD4E0" opacity="0.5" />
      <circle cx="320" cy="56" r="24" fill="#F2C079" opacity="0.85" />
      <path d="M0,196 C100,178 220,192 320,174 C360,168 390,178 400,172 L400,300 L0,300 Z" fill={CREAM} opacity="0.9" />
      <path d="M0,214 C100,198 220,210 320,194 L400,198 L400,300 L0,300 Z" fill={INK} opacity="0.5" />
      <ellipse cx="196" cy="208" rx="110" ry="34" fill={CREAM} />
      <ellipse cx="196" cy="206" rx="96" ry="24" fill="#F2E2C4" />
      <path d="M176,224 C184,190 188,168 196,152" stroke="#5A6B4A" strokeWidth="6" strokeLinecap="round" fill="none" />
      <g fill="#4E7A5F">
        <path d="M196,152 Q170,128 152,138 Q176,134 196,152 Z" />
        <path d="M196,152 Q166,152 158,170 Q178,158 196,152 Z" />
        <path d="M196,152 Q220,124 240,134 Q218,140 196,152 Z" />
        <path d="M196,152 Q228,148 236,168 Q216,156 196,152 Z" />
      </g>
      <path d="M260,196 q8,-8 16,0 M300,190 q8,-8 16,0" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
    </>
  )
}

function WildScene() {
  return (
    <>
      <path d="M0,150 C80,136 160,144 240,130 C300,120 360,132 400,126 L400,300 L0,300 Z" fill="#3E6B4E" opacity="0.5" />
      <circle cx="316" cy="58" r="24" fill="#F2C079" opacity="0.75" />
      <path d="M0,196 C100,174 220,188 320,170 C360,164 390,174 400,168 L400,300 L0,300 Z" fill="#2E3650" opacity="0.55" />
      <path d="M0,252 C140,230 280,244 400,228 L400,300 L0,300 Z" fill={INK} opacity="0.85" />
      <g stroke="#F6EDDB" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M120,214 l8,-24 l8,24" />
        <path d="M140,212 l8,-20 l8,20" />
        <path d="M160,214 l8,-26 l8,26" />
        <path d="M180,212 l8,-18 l8,18" />
      </g>
      <g fill={INK} opacity="0.9">
        <path d="M250,200 C242,212 244,226 254,234 C264,226 266,212 258,200 Z" />
        <circle cx="256" cy="206" r="2" fill={CREAM} />
        <path d="M246,236 q12,6 24,0 l-4,8 q-8,4 -16,0 z" />
      </g>
      <path d="M296,206 q10,-8 20,0 q10,-8 20,0" stroke={CREAM} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
      <circle cx="84" cy="118" r="12" fill="#4E7A5F" />
      <circle cx="104" cy="100" r="9" fill="#5A8A76" />
    </>
  )
}

const scenes = {
  mountain: MountainScene,
  snow: SnowScene,
  desert: DesertScene,
  beach: BeachScene,
  forest: ForestScene,
  heritage: HeritageScene,
  spiritual: SpiritualScene,
  hill: HillScene,
  tea: TeaScene,
  city: CityScene,
  lake: LakeScene,
  island: IslandScene,
  wild: WildScene,
}

export function Cover({ scene, colors = ["#D97B54", "#B0713F"], className }) {
  const raw = useId()
  const gid = `ca${raw.replace(/[^a-zA-Z0-9]/g, "")}`
  const Scene = scenes[scene] || MountainScene

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="100%" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${gid})`} />
      <Scene />
    </svg>
  )
}
