import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ArrowRight, Landmark, MapPin, UtensilsCrossed } from "lucide-react"

import { cn } from "@/lib/utils"

const states = [
  {
    name: "Rajasthan",
    d: "M150,108 C158,102 206,102 214,108 C220,114 220,164 214,170 C206,176 158,176 150,170 C144,164 144,114 150,108 Z",
    fill: "#F6D9C8",
    hover: "#F0C3A8",
    label: [182, 140],
  },
  {
    name: "Gujarat",
    d: "M126,176 C132,170 164,170 170,176 C176,182 174,206 166,210 C158,214 128,212 124,204 C120,196 120,182 126,176 Z",
    fill: "#DCEAF7",
    hover: "#C3DFF2",
    label: [148, 196],
  },
  {
    name: "Maharashtra",
    d: "M170,178 C176,172 224,172 230,178 C236,184 236,216 230,222 C224,228 176,228 170,222 C164,216 164,184 170,178 Z",
    fill: "#EBE3F4",
    hover: "#DCCDF0",
    label: [200, 202],
  },
  {
    name: "Goa",
    d: "M158,224 C162,220 172,220 176,224 C180,228 179,238 174,242 C169,246 160,245 157,240 C154,235 154,228 158,224 Z",
    fill: "#E3EFE6",
    hover: "#CBE4D2",
    label: [168, 232],
  },
  {
    name: "Kerala",
    d: "M162,238 C166,232 180,232 184,238 C186,244 190,270 190,286 C190,298 184,308 176,308 C168,308 164,300 164,290 C164,276 160,256 162,238 Z",
    fill: "#E3EFE6",
    hover: "#CBE4D2",
    label: [176, 274],
  },
  {
    name: "Himachal",
    d: "M196,84 C200,78 220,78 224,84 C228,90 228,108 224,114 C220,120 200,120 196,114 C192,108 192,90 196,84 Z",
    fill: "#E4F0F8",
    hover: "#C8E2F2",
    label: [210, 100],
  },
]

const routes = [
  "M182,138 C192,170 176,192 166,226",
  "M186,142 C200,200 182,244 176,286",
  "M168,228 C218,212 252,182 292,192",
]

const cards = [
  {
    key: "mountains",
    title: "Mountains",
    hint: "Alpine escapes & high passes",
    preview: "86 destinations",
  },
  {
    key: "beaches",
    title: "Beaches",
    hint: "Coastlines & island getaways",
    preview: "42 destinations",
  },
  {
    key: "nature",
    title: "Nature",
    hint: "Forests, waterfalls & wildlife",
    preview: "64 destinations",
  },
  {
    key: "spiritual",
    title: "Spiritual",
    hint: "Temples, monasteries & pilgrimages",
    preview: "58 destinations",
  },
  {
    key: "festivals",
    title: "Festivals",
    hint: "Lights, colors & celebrations",
    preview: "120 events",
  },
  {
    key: "surprise",
    title: "Surprise Me",
    hint: "Feeling lucky? Pick a place",
    preview: "Where to next?",
  },
]

function IndiaMap() {
  return (
    <svg viewBox="0 0 400 380" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="im-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF6EC" />
          <stop offset="100%" stopColor="#F3EADB" />
        </linearGradient>
        <radialGradient id="im-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2C079" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F2C079" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="380" rx="28" fill="url(#im-sky)" />
      <circle cx="328" cy="52" r="52" fill="url(#im-glow)" />
      <circle cx="328" cy="52" r="22" fill="#F2C079" />
      <path d="M62,60 q9,-14 27,0 q10,-10 21,2 q-3,12 -17,12 h-23 q-12,-2 -8,-14 z" fill="#FFFFFF" opacity="0.85" />
      <path d="M320,130 q7,-12 22,0 q8,-8 17,2 q-2,10 -13,10 h-18 q-11,-2 -8,-12 z" fill="#FFFFFF" opacity="0.7" />

      <path
        d="M200,16 C206,30 212,46 208,60 C205,72 196,80 188,86 L174,98 C168,104 165,114 163,122 L150,132 C142,138 136,148 132,158 C127,172 120,180 112,186 L106,190 C100,193 100,199 106,203 L122,208 C130,211 138,216 144,222 C149,229 155,236 159,244 C162,254 165,264 167,274 C169,286 171,296 174,304 C176,311 183,315 189,311 C194,307 195,299 193,291 L191,280 C189,271 192,262 197,256 C201,252 206,248 211,245 L220,239 C227,235 234,232 241,230 L250,227 C257,225 264,228 268,233 L274,240 C278,246 285,247 288,240 L292,232 C295,226 300,222 307,219 L315,216 C321,214 324,208 322,201 L319,191 C316,183 310,177 307,169 C304,161 302,151 302,141 L302,129 C302,118 306,108 312,99 L319,89 C323,83 320,75 314,74 C308,73 300,73 294,73 L282,74 C272,75 264,71 258,65 L252,57 C247,50 240,44 234,39 C226,32 216,27 207,21 C204,19 202,17 200,16 Z"
        fill="#FBF7F0"
        stroke="#C9BFAE"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M214,110 C220,104 246,104 252,110 C258,116 258,140 252,146 C246,152 220,152 214,146 C208,140 208,116 214,110 Z" fill="#EDE6DA" />
      <path d="M288,182 C292,178 302,178 306,182 C310,186 310,196 306,200 C302,204 292,204 288,200 C284,196 284,186 288,182 Z" fill="#EDE6DA" />

      {states.map((s) => (
        <path
          key={s.name}
          d={s.d}
          fill={s.fill}
          className="cursor-pointer transition-[fill] duration-500"
          onMouseEnter={(e) => e.currentTarget.setAttribute("fill", s.hover)}
          onMouseLeave={(e) => e.currentTarget.setAttribute("fill", s.fill)}
        >
          <title>{s.name}</title>
        </path>
      ))}

      <g fill="none" stroke="#B08A3E" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="4 6" strokeLinecap="round">
        {routes.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="#FFFFFF" stroke="#B08A3E" strokeWidth="1.5">
        <circle cx="182" cy="138" r="4" />
        <circle cx="166" cy="226" r="4" />
        <circle cx="176" cy="286" r="4" />
        <circle cx="292" cy="192" r="4" />
      </g>
      <circle cx="182" cy="138" r="9" fill="none" stroke="#B08A3E" strokeOpacity="0.3" />

      {states.map((s) => (
        <text
          key={s.name}
          x={s.label[0]}
          y={s.label[1]}
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          fill="#7A5B42"
          opacity="0.75"
        >
          {s.name}
        </text>
      ))}
    </svg>
  )
}

function FoodArt() {
  return (
    <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="fh-bg" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FDF3E4" />
          <stop offset="100%" stopColor="#FBF6EF" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="76" rx="110" ry="64" fill="url(#fh-bg)" />
      <circle cx="120" cy="92" r="46" fill="#F6EDDB" />
      <circle cx="120" cy="92" r="38" fill="#FAF6EC" stroke="#E0CFAE" strokeWidth="1.5" />
      <circle cx="102" cy="90" r="12" fill="#E9B949" />
      <circle cx="102" cy="90" r="7" fill="#F0C97A" />
      <circle cx="138" cy="96" r="13" fill="#C4573B" />
      <circle cx="138" cy="93" r="6" fill="#D9644C" />
      <circle cx="118" cy="76" r="9" fill="#FAFAF7" />
      <circle cx="128" cy="108" r="6.5" fill="#6FA08A" />
      <ellipse cx="62" cy="42" rx="17" ry="8" fill="#F6D9A8" transform="rotate(-14 62 42)" />
      <path d="M178,28 h22 a4,4 0 0 1 4,4 v24 a4,4 0 0 1 -4,4 h-22 a4,4 0 0 1 -4,-4 v-24 a4,4 0 0 1 4,-4 z" fill="#FBF6EC" stroke="#DCC89E" strokeWidth="1.5" />
      <ellipse cx="190" cy="28" rx="13" ry="3.5" fill="#F4E3C7" />
      <path d="M196,20 l4,-9" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      <path d="M110,52 q5,-7 0,-13 M130,50 q5,-7 0,-13" stroke="#D9A441" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M206,60 q9,2 8,13 q-1,8 -9,6 q-6,-3 -3,-11 q1,-6 4,-8 z" fill="#C4573B" />
      <path d="M40,74 q-14,-7 -9,-19 q4,-10 16,-6 q-3,13 -7,25 z" fill="#7FB5A2" />
      <circle cx="152" cy="52" r="2.2" fill="#B0713F" />
      <circle cx="96" cy="52" r="2.2" fill="#B0713F" />
      <path d="M222,30 l0,8 M218,34 l8,0" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      <path d="M30,108 l0,7 M26.5,111.5 l7,0" stroke="#E8876E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function HeritageArt() {
  return (
    <svg viewBox="0 0 240 140" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="he-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6E7DC" />
          <stop offset="100%" stopColor="#F3EFE4" />
        </linearGradient>
      </defs>
      <rect width="240" height="140" rx="20" fill="url(#he-sky)" />
      <circle cx="196" cy="34" r="20" fill="#F2C079" opacity="0.35" />
      <circle cx="196" cy="34" r="12" fill="#F2C079" />
      <path d="M40,34 q7,-12 22,0 q8,-8 17,2 q-2,10 -13,10 h-18 q-11,-2 -8,-12 z" fill="#FFFFFF" opacity="0.85" />
      <path d="M170,58 q5,-8 15,0 q6,-6 12,1 q-1,7 -9,7 h-13 q-8,-1 -5,-8 z" fill="#FFFFFF" opacity="0.6" />
      <rect x="70" y="72" width="8" height="48" fill="#F7F4EE" stroke="#DCC89E" strokeWidth="1.5" />
      <rect x="162" y="72" width="8" height="48" fill="#F7F4EE" stroke="#DCC89E" strokeWidth="1.5" />
      <circle cx="74" cy="70" r="4.5" fill="#F2E3C7" stroke="#DCC89E" strokeWidth="1.2" />
      <circle cx="166" cy="70" r="4.5" fill="#F2E3C7" stroke="#DCC89E" strokeWidth="1.2" />
      <rect x="96" y="94" width="48" height="26" fill="#F2E3C7" stroke="#DCC89E" strokeWidth="1.5" />
      <path d="M112,94 v-10 a8,8 0 0 1 16,0 v10 z" fill="#8E6BAE" opacity="0.8" />
      <path d="M120,58 C110,58 100,72 100,84 C100,90 102,95 106,97 L134,97 C138,95 140,90 140,84 C140,72 130,58 120,58 Z" fill="#F7F4EE" stroke="#DCC89E" strokeWidth="1.5" />
      <path d="M114,58 l6,-10 6,10 z" fill="#F2E3C7" stroke="#D9C49A" strokeWidth="1.2" />
      <line x1="120" y1="46" x2="120" y2="48" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      <circle cx="120" cy="43" r="2.5" fill="#D9A441" />
      <rect x="20" y="104" width="200" height="18" fill="#E4D2AE" />
      <path d="M28,104 v-8 h6 v8 M44,104 v-8 h6 v8 M60,104 v-8 h6 v8 M76,104 v-8 h6 v8 M92,104 v-8 h6 v8 M142,104 v-8 h6 v8 M158,104 v-8 h6 v8 M174,104 v-8 h6 v8 M190,104 v-8 h6 v8 M206,104 v-8 h6 v8" stroke="#E4D2AE" strokeWidth="6" />
      <path d="M0,126 q60,-6 120,0 q60,6 120,0 v14 h-240 z" fill="#EAF1E3" />
      <path d="M96,44 q6,-4 12,0 M112,38 q5,-3 10,0 M152,30 q5,-3 10,0" stroke="#3E3A44" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function SmallArt({ kind }) {
  if (kind === "mountains") {
    return (
      <svg viewBox="0 0 96 64" className="h-full w-full" aria-hidden="true">
        <circle cx="74" cy="16" r="7" fill="#F2C079" />
        <path d="M10,52 L36,14 L48,30 L58,20 L86,52 Z" fill="#8FBBAE" />
        <path d="M36,14 L30,26 L34,24 L38,30 L42,22 Z" fill="#F7FAF8" />
        <path d="M52,52 L70,26 L86,52 Z" fill="#A9C9C0" />
        <path d="M2,52 h92 q-8,6 -18,6 h-56 q-12,0 -18,-6 z" fill="#E3EFE6" />
        <path d="M70,12 q4,-6 10,0 q4,-4 8,0" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
      </svg>
    )
  }
  if (kind === "beaches") {
    return (
      <svg viewBox="0 0 96 64" className="h-full w-full" aria-hidden="true">
        <circle cx="22" cy="18" r="8" fill="#F2C079" />
        <path d="M6,40 q8,-4 16,0 M40,44 q8,-4 16,0 M74,42 q8,-4 16,0" stroke="#7FB5D9" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
        <path d="M54,44 q12,-30 -6,-36" stroke="#B0713F" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M48,12 q-14,-8 -22,2 q16,2 22,-2 z" fill="#6FA08A" />
        <path d="M51,10 q-4,-14 7,-18 q6,12 -7,18 z" fill="#7FB5A2" />
        <path d="M56,14 q16,-6 21,2 q-16,4 -21,-2 z" fill="#6FA08A" />
        <path d="M0,50 q16,-4 32,0 q16,4 32,0 q16,-4 32,0 v14 h-96 z" fill="#F4E3C7" />
      </svg>
    )
  }
  if (kind === "nature") {
    return (
      <svg viewBox="0 0 96 64" className="h-full w-full" aria-hidden="true">
        <path d="M46,56 v-18" stroke="#B0713F" strokeWidth="4" strokeLinecap="round" />
        <circle cx="34" cy="30" r="10" fill="#6FA08A" />
        <circle cx="50" cy="24" r="12" fill="#7FB5A2" />
        <circle cx="62" cy="34" r="9" fill="#8FBBAE" />
        <path d="M72,18 v26" stroke="#7FB5D9" strokeWidth="2" strokeLinecap="round" />
        <path d="M72,20 q4,4 0,8 M72,32 q4,4 0,8" stroke="#A9CBE7" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d="M2,56 h92 q-10,-4 -20,-4 h-52 q-12,0 -20,4 z" fill="#E3EFE6" />
        <path d="M22,36 q-8,-8 -2,-14 q4,6 2,14 z" fill="#7FB5A2" transform="rotate(18 22 30)" />
      </svg>
    )
  }
  if (kind === "spiritual") {
    return (
      <svg viewBox="0 0 96 64" className="h-full w-full" aria-hidden="true">
        <path d="M30,52 v-8 h6 v8 M44,52 v-8 h6 v8 M58,52 v-8 h6 v8" stroke="#F2E3C7" strokeWidth="8" />
        <path d="M34,42 l6,-6 l6,6 z" fill="#E8B4C8" />
        <path d="M42,36 l6,-8 l6,8 z" fill="#F2E3C7" />
        <circle cx="48" cy="24" r="3" fill="#D9A441" />
        <circle cx="48" cy="36" r="10" fill="#F2C079" opacity="0.3" />
        <path d="M74,46 q5,6 0,12 q-5,-6 0,-12 z" fill="#F2C079" />
        <path d="M66,50 h16 l-2,5 h-12 z" fill="#8E6BAE" />
        <path d="M2,58 h92 q-10,-4 -20,-4 h-52 q-12,0 -20,4 z" fill="#F1EAF6" />
      </svg>
    )
  }
  if (kind === "festivals") {
    return (
      <svg viewBox="0 0 96 64" className="h-full w-full" aria-hidden="true">
        <path d="M12,12 q30,8 72,0" stroke="#8E6BAE" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
        <rect x="28" y="18" width="20" height="26" rx="9" fill="#E8876E" />
        <circle cx="38" cy="30" r="16" fill="#E8876E" opacity="0.25" />
        <path d="M38,44 v6" stroke="#E8876E" strokeWidth="2" strokeLinecap="round" />
        <rect x="60" y="14" width="16" height="22" rx="7" fill="#F2C079" />
        <circle cx="68" cy="25" r="12" fill="#F2C079" opacity="0.25" />
        <circle cx="14" cy="38" r="2.5" fill="#3E7B6B" />
        <circle cx="84" cy="42" r="2.5" fill="#B5658F" />
        <path d="M86,18 l0,6 M83,21 l6,0" stroke="#D9A441" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M2,58 h92 q-10,-4 -20,-4 h-52 q-12,0 -20,4 z" fill="#E3EEF6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 96 64" className="h-full w-full" aria-hidden="true">
      <path d="M48,10 L53,27 L70,32 L53,37 L48,54 L43,37 L26,32 L43,27 Z" fill="#D9A441" />
      <circle cx="48" cy="32" r="22" fill="#D9A441" opacity="0.2" />
      <path d="M24,20 l0,6 M21,23 l6,0" stroke="#8E6BAE" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M74,38 l0,6 M71,41 l6,0" stroke="#3E7B6B" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="80" cy="18" r="2.5" fill="#B5658F" />
      <circle cx="18" cy="44" r="2.5" fill="#5A8CA8" />
      <path d="M2,58 h92 q-10,-4 -20,-4 h-52 q-12,0 -20,4 z" fill="#FBF0DC" />
    </svg>
  )
}

function HubCard({ className, children }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-500",
        "hover:-translate-y-1 hover:shadow-[0_24px_56px_-20px_rgba(0,0,0,0.18)]",
        className
      )}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(240px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.5),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </div>
  )
}

function PreviewSwap({ hint, preview }) {
  return (
    <span className="relative inline-flex h-7 items-center">
      <span className="text-caption text-muted-foreground transition-all duration-300 group-hover:-translate-y-2.5 group-hover:opacity-0">
        {hint}
      </span>
      <span className="absolute inset-0 flex translate-y-2.5 items-center rounded-full bg-[#111111] px-3 text-caption font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {preview}
      </span>
    </span>
  )
}

function SmallCard({ card, index }) {
  return (
    <HubCard className={cn("min-h-44 p-5", index === 5 && "bg-gradient-to-br from-[#F6EEF4] to-[#E3EFE6]")}>
      <div className="relative z-10 flex h-full flex-col">
        <div
          className="animate-float-soft motion-reduce:animate-none h-16 w-24"
          style={{ animationDelay: `${index * 0.55}s` }}
        >
          <SmallArt kind={card.key} />
        </div>
        <div className="mt-auto pt-4">
          <h4 className="text-small font-semibold text-foreground">{card.title}</h4>
          <PreviewSwap hint={card.hint} preview={card.preview} />
        </div>
      </div>
    </HubCard>
  )
}

function DiscoveryHub() {
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        setRevealed(true)
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!revealed) return
    const mm = gsap.matchMedia(sectionRef)

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.fromTo(
        "[data-hub-heading]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
      ).fromTo(
        "[data-hub-card]",
        { y: 24, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.07,
          clearProps: "opacity,transform",
        },
        "-=0.35"
      )
    })

    return () => mm.revert()
  }, [revealed])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-surface-alt py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full text-foreground opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]"
        >
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M620,60 C660,30 730,42 758,84 C786,126 774,192 730,220 C686,248 618,238 588,194 C558,150 580,90 620,60 Z" />
            <path d="M634,82 C662,60 714,69 734,102 C754,135 745,180 712,200 C679,220 626,212 608,180 C590,148 606,104 634,82 Z" />
            <path d="M90,420 C130,388 206,394 238,436 C270,478 258,548 210,574 C162,600 90,588 64,540 C38,492 50,452 90,420 Z" />
            <path d="M106,442 C136,418 194,423 218,456 C242,489 233,540 197,559 C161,578 104,569 85,532 C66,495 76,466 106,442 Z" />
          </g>
          <g stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 10" strokeLinecap="round" opacity="0.7">
            <path d="M140,150 C300,110 460,190 640,140" />
            <path d="M120,520 C300,470 480,540 680,480" />
          </g>
          <g fill="currentColor" opacity="0.8">
            <circle cx="140" cy="150" r="3.5" />
            <circle cx="640" cy="140" r="3.5" />
            <path d="M640,132 l10,8 -10,8 z" />
            <circle cx="120" cy="520" r="3.5" />
            <circle cx="680" cy="480" r="3.5" />
            <path d="M680,472 l10,8 -10,8 z" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(233,169,110,0.07),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(127,181,162,0.07),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-hub-heading className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-h1 text-foreground md:text-display-md">
            Start Your Journey, Your Way
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
            Everyone travels differently. Explore destinations based on what inspires you most.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:auto-rows-fr lg:grid-cols-6 lg:gap-5">
          <HubCard className="col-span-2 p-6 sm:p-8 lg:col-span-4 lg:row-span-2">
            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-surface px-3 py-1.5 text-caption font-medium text-muted-foreground">
                    <MapPin className="size-3" />
                    Explore by State
                  </span>
                  <h3 className="mt-3 font-heading text-h5 text-foreground sm:text-h4">
                    Every Corner of India
                  </h3>
                </div>
              </div>
              <div className="mx-auto mt-4 w-full max-w-[26rem] flex-1">
                <div className="animate-float-slow motion-reduce:animate-none h-full min-h-[16rem]">
                  <IndiaMap />
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                <p className="max-w-xs text-caption text-muted-foreground sm:text-small">
                  Browse every state and uncover its unique places, cuisine, culture, and
                  traditions.
                </p>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 text-small font-medium text-white transition-all duration-300 group-hover:gap-3 group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                  Explore States
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </HubCard>

          <HubCard className="col-span-2 p-5 sm:col-span-1 lg:col-span-2 lg:p-6">
            <div className="relative z-10 flex h-full flex-col">
              <span className="inline-flex w-max items-center gap-1.5 rounded-full border border-black/5 bg-surface px-3 py-1.5 text-caption font-medium text-muted-foreground">
                <UtensilsCrossed className="size-3" />
                Explore by Food
              </span>
              <div
                className="animate-float-slow motion-reduce:animate-none mx-auto mt-2 h-32 w-full max-w-[15rem]"
                style={{ animationDelay: "1.2s" }}
              >
                <FoodArt />
              </div>
              <div className="mt-auto pt-3">
                <h3 className="font-heading text-h6 text-foreground">Discover by Flavor</h3>
                <PreviewSwap hint="Find destinations through iconic dishes" preview="120 local dishes" />
              </div>
            </div>
          </HubCard>

          <HubCard className="col-span-2 p-5 sm:col-span-1 lg:col-span-2 lg:p-6">
            <div className="relative z-10 flex h-full flex-col">
              <span className="inline-flex w-max items-center gap-1.5 rounded-full border border-black/5 bg-surface px-3 py-1.5 text-caption font-medium text-muted-foreground">
                <Landmark className="size-3" />
                Explore by Heritage
              </span>
              <div
                className="animate-float-slow motion-reduce:animate-none mx-auto mt-2 h-32 w-full max-w-[15rem]"
                style={{ animationDelay: "0.6s" }}
              >
                <HeritageArt />
              </div>
              <div className="mt-auto pt-3">
                <h3 className="font-heading text-h6 text-foreground">Walk Through History</h3>
                <PreviewSwap hint="Forts, palaces, temples & monuments" preview="35 heritage sites" />
              </div>
            </div>
          </HubCard>

          {cards.map((card, i) => (
            <SmallCard key={card.key} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default DiscoveryHub
