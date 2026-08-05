import { useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { Search, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"

const defaultSuggestions = [
  "Goa",
  "Jaipur",
  "Kerala",
  "Varanasi",
  "Ladakh",
  "Darjeeling",
  "Mysore",
  "Hampi",
]

function Panorama({ className }) {
  const lights = [
    { x: 452, y: 696 },
    { x: 488, y: 685 },
    { x: 526, y: 678 },
    { x: 564, y: 675 },
    { x: 602, y: 677 },
    { x: 638, y: 686 },
  ]
  const particles = [
    { x: 200, y: 120, r: 2.5, c: "#F2C079", d: 0 },
    { x: 420, y: 90, r: 2, c: "#FFFFFF", d: 0.6 },
    { x: 700, y: 150, r: 2.5, c: "#F2C079", d: 1.1 },
    { x: 950, y: 100, r: 2, c: "#FFFFFF", d: 0.3 },
    { x: 1180, y: 120, r: 2, c: "#F2C079", d: 1.6 },
    { x: 1420, y: 110, r: 2.5, c: "#FFFFFF", d: 0.9 },
    { x: 1520, y: 210, r: 2, c: "#F2C079", d: 0.4 },
    { x: 80, y: 300, r: 2, c: "#FFFFFF", d: 1.3 },
    { x: 600, y: 290, r: 2.5, c: "#F2C079", d: 0.2 },
    { x: 1450, y: 330, r: 2, c: "#FFFFFF", d: 0.7 },
    { x: 1080, y: 90, r: 2, c: "#F2C079", d: 1.9 },
    { x: 360, y: 230, r: 2, c: "#FFFFFF", d: 0.5 },
    { x: 1130, y: 240, r: 3, c: "#F2C079", d: 0 },
  ]

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <linearGradient id="fca-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBE9D3" />
          <stop offset="55%" stopColor="#F7D8B2" />
          <stop offset="100%" stopColor="#F0C69B" />
        </linearGradient>
        <radialGradient id="fca-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDEBC8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F2C079" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#fca-sky)" />
      <circle cx="1250" cy="180" r="190" fill="url(#fca-sun)" />
      <circle cx="1250" cy="180" r="64" fill="#F7D08A" />
      <circle cx="1250" cy="180" r="38" fill="#FADCA6" />

      <g className="animate-drift" style={{ animationDuration: "20s" }} fill="#FFFFFF" opacity="0.8">
        <path d="M-120,252 C-40,216 80,222 140,254 C210,220 320,226 360,262 C410,252 470,262 470,292 C470,314 420,318 370,312 C320,330 190,332 140,316 C80,332 -20,328 -60,314 C-100,306 -130,284 -120,252 Z" />
      </g>
      <g className="animate-drift" style={{ animationDuration: "26s", animationDelay: "-8s" }} fill="#FFFFFF" opacity="0.65">
        <path d="M520,168 C560,144 650,150 690,174 C730,192 690,208 650,204 C610,216 530,216 505,202 C480,192 492,176 520,168 Z" />
      </g>
      <g className="animate-drift" style={{ animationDuration: "23s", animationDelay: "-14s" }} fill="#FFFFFF" opacity="0.7">
        <path d="M1180,308 C1230,282 1330,290 1370,318 C1420,300 1490,306 1510,334 C1520,352 1480,360 1430,352 C1370,368 1230,370 1170,356 C1120,344 1140,324 1180,308 Z" />
      </g>

      <g stroke="#7A6B4A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M300,118 q10,-8 20,0 q10,-8 20,0" />
        <path d="M334,98 q8,-6 16,0 q8,-6 16,0" />
        <path d="M1078,108 q9,-7 18,0 q9,-7 18,0" />
      </g>

      <path d="M0,470 L120,330 L240,420 L380,280 L500,390 L620,330 L760,410 L900,290 L1030,400 L1140,330 L1280,420 L1400,320 L1520,400 L1600,350 L1600,900 L0,900 Z" fill="#C9B8D8" />
      <g fill="#FAF3E9">
        <path d="M380,280 L410,322 L350,322 Z" />
        <path d="M900,290 L932,336 L868,336 Z" />
        <path d="M1400,320 L1432,364 L1368,364 Z" />
      </g>

      <path d="M0,560 L100,470 L220,530 L360,450 L500,520 L640,470 L780,530 L920,470 L1050,540 L1180,480 L1310,545 L1440,500 L1600,545 L1600,900 L0,900 Z" fill="#A9BFB3" />

      <g>
        <path d="M1460,560 v-46" stroke="#4E6B4E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="1476" cy="516" r="42" fill="#62937B" />
        <circle cx="1524" cy="494" r="54" fill="#79A88F" />
        <circle cx="1578" cy="524" r="46" fill="#62937B" />
        <circle cx="1438" cy="548" r="34" fill="#87B9A0" />
        <circle cx="1550" cy="452" r="26" fill="#8FBBAE" />
      </g>

      <path d="M890,300 C900,380 860,430 900,480 C940,530 900,600 890,660 C880,730 920,800 930,900 L1090,900 C1080,800 1120,730 1110,660 C1100,600 1060,530 1100,480 C1140,430 1100,380 1110,300 Z" fill="#8FC1DD" opacity="0.95" />
      <path d="M905,300 C912,380 878,430 912,480 C946,530 912,600 904,660 C897,730 930,800 938,900 L972,900 C980,800 1013,730 1006,660 C998,600 964,530 998,480 C1032,430 998,380 1005,300 Z" fill="#B7DBEC" opacity="0.8" />

      <g>
        <path d="M1002,556 q15,10 32,0 l-5,10 q-11,7 -22,0 z" fill="#8A4A2F" />
        <circle cx="1022" cy="550" r="4.5" fill="#2E3650" />
        <path d="M1022,555 v12" stroke="#2E3650" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M1016,570 q8,4 16,0" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
      </g>

      <path d="M0,600 C120,555 260,570 400,605 C260,650 120,645 0,640 Z" fill="#F0D6A0" />
      <path d="M0,650 C160,590 340,610 470,650 C330,700 160,700 0,690 Z" fill="#E8C98E" />
      <path d="M0,706 C90,686 180,696 260,716 L260,900 L0,900 Z" fill="#F2E2C4" />
      <path d="M40,668 q24,-14 48,0 M150,640 q20,-12 40,0" stroke="#DEB873" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />

      <g>
        <path d="M302,606 L362,606 L332,566 Z" fill="#D97B54" />
        <path d="M324,606 v-16 h16 v16 z" fill="#8A4A2F" />
      </g>

      <g>
        <path d="M118,800 C110,720 116,652 132,606" stroke="#5A6B4A" strokeWidth="9" strokeLinecap="round" fill="none" />
        <g fill="#4E7A5F">
          <path d="M132,606 Q100,572 74,590 Q110,586 132,606 Z" />
          <path d="M132,606 Q96,600 84,628 Q114,612 132,606 Z" />
          <path d="M132,606 Q160,566 190,580 Q160,584 132,606 Z" />
          <path d="M132,606 Q170,600 182,626 Q154,612 132,606 Z" />
          <path d="M132,606 Q130,564 150,552 Q140,584 132,606 Z" />
        </g>
      </g>
      <g>
        <path d="M216,812 C208,742 214,676 228,636" stroke="#5A6B4A" strokeWidth="7" strokeLinecap="round" fill="none" />
        <g fill="#4E7A5F">
          <path d="M228,636 Q200,608 180,620 Q208,616 228,636 Z" />
          <path d="M228,636 Q198,634 190,656 Q212,642 228,636 Z" />
          <path d="M228,636 Q252,602 274,612 Q250,616 228,636 Z" />
          <path d="M228,636 Q258,632 266,654 Q244,642 228,636 Z" />
        </g>
      </g>

      <g>
        <path d="M476,712 v-56" stroke="#5A4A3A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M448,666 q28,-24 56,0 z" fill="#E8876E" />
        <path d="M572,742 v-46" stroke="#5A4A3A" strokeWidth="3" strokeLinecap="round" />
        <path d="M548,704 q24,-20 48,0 z" fill="#8FBBAE" />
      </g>

      <g>
        <path d="M638,692 h156 v24 z" fill="#F6EDDB" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={638 + i * 22} y="692" width="11" height="24" fill={i % 2 === 0 ? "#D97B54" : "#F6EDDB"} />
        ))}
        <path d="M648,716 v36 M782,716 v36" stroke="#5A4A3A" strokeWidth="4" strokeLinecap="round" />
        <rect x="638" y="752" width="144" height="14" rx="3" fill="#8A6B54" />
        <rect x="672" y="766" width="22" height="14" rx="2" fill="#8A4A2F" />
        <rect x="702" y="770" width="16" height="10" rx="2" fill="#C4573B" />
      </g>

      <path d="M424,700 Q540,658 664,696" stroke="#5A6B4A" strokeWidth="2" fill="none" />
      {lights.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#F2C079" className="animate-glow" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}

      <path d="M1056,676 C1116,608 1286,596 1346,684 L1346,706 L1056,706 Z" fill="#8A6B54" />
      <g fill="#6B5A4A">
        <rect x="1104" y="670" width="16" height="10" />
        <rect x="1090" y="680" width="16" height="10" />
        <rect x="1076" y="690" width="16" height="10" />
      </g>
      <g fill="#2E3650">
        <rect x="1120" y="664" width="170" height="16" />
        <rect x="1140" y="556" width="120" height="108" />
        <path d="M1140,556 Q1200,486 1260,556 Z" />
        <circle cx="1200" cy="498" r="6" />
        <path d="M1200,492 v-12" stroke="#2E3650" strokeWidth="3" strokeLinecap="round" />
        <rect x="1268" y="606" width="26" height="58" />
        <path d="M1268,606 L1281,584 L1294,606 Z" />
      </g>

      <path d="M1272,668 C1312,600 1470,588 1512,672 L1512,700 L1272,700 Z" fill="#A98A6B" />
      <g fill="#B0713F">
        <rect x="1290" y="600" width="150" height="62" />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={1292 + i * 25} y="584" width="15" height="16" />
        ))}
      </g>
      <path d="M1326,662 v-34 a13,13 0 0 1 26,0 v34 z" fill="#2E3650" />
      <rect x="1394" y="604" width="52" height="10" fill="#8A4A2F" />
      <path d="M1398,604 a22,22 0 0 1 44,0 z" fill="#8A4A2F" />
      <path d="M1420,586 v-12" stroke="#8A4A2F" strokeWidth="3" strokeLinecap="round" />
      <circle cx="1420" cy="572" r="3.5" fill="#D97B54" />

      <g>
        <path d="M1228,706 v-34" stroke="#5A4A3A" strokeWidth="3" strokeLinecap="round" />
        <path d="M1208,680 q20,-17 40,0 z" fill="#F2C079" />
        <rect x="1232" y="706" width="22" height="12" rx="2" fill="#8A4A2F" />
        <rect x="1260" y="710" width="16" height="8" rx="2" fill="#C4573B" />
      </g>

      <g className="animate-float-soft">
        <ellipse cx="240" cy="200" rx="36" ry="42" fill="#D97B54" />
        <path d="M204,196 a36,42 0 0 0 72,0 v12 a36,30 0 0 1 -72,0 z" fill="#F6EDDB" />
        <path d="M232,242 L236,247 M248,242 L244,247" stroke="#8A4A2F" strokeWidth="1.5" />
        <rect x="231" y="246" width="18" height="10" rx="2" fill="#8A4A2F" />
      </g>
      <g className="animate-float-soft" style={{ animationDelay: "1.4s" }}>
        <ellipse cx="570" cy="120" rx="24" ry="28" fill="#8E6BAE" />
        <path d="M546,117 a24,28 0 0 0 48,0 v8 a24,20 0 0 1 -48,0 z" fill="#E8D5F5" />
        <path d="M564,148 L567,152 M576,148 L573,152" stroke="#8A4A2F" strokeWidth="1.5" />
        <rect x="563" y="151" width="14" height="8" rx="2" fill="#8A4A2F" />
      </g>
      <g className="animate-float-soft" style={{ animationDelay: "2.6s" }}>
        <ellipse cx="1010" cy="190" rx="29" ry="34" fill="#D9A441" />
        <path d="M981,187 a29,34 0 0 0 58,0 v10 a29,24 0 0 1 -58,0 z" fill="#F6EDDB" />
        <path d="M1003,224 L1006,228 M1017,224 L1014,228" stroke="#8A4A2F" strokeWidth="1.5" />
        <rect x="1002" y="227" width="16" height="9" rx="2" fill="#8A4A2F" />
      </g>

      {particles.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.c} className="animate-glow" style={{ animationDelay: `${p.d}s` }} />
      ))}

      <path d="M0,786 C180,758 360,782 560,768 C760,754 940,788 1140,774 C1340,760 1500,788 1600,772 L1600,900 L0,900 Z" fill="#2E3650" opacity="0.92" />
      <path d="M0,838 C260,812 520,844 780,826 C1040,808 1320,840 1600,824 L1600,900 L0,900 Z" fill="#2E3650" opacity="0.6" />
    </svg>
  )
}

function FinalCta({ id, heading, subtitle, suggestions = defaultSuggestions, embedded = false }) {
  const sectionRef = useRef(null)
  const inputRef = useRef(null)
  const timerRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [query, setQuery] = useState("")
  const [pulsing, setPulsing] = useState(false)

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
        "[data-cta-panorama]",
        { scale: 1.07, opacity: 0.5 },
        { scale: 1, opacity: 1, duration: 1.8, ease: "power2.out", clearProps: "opacity,transform" }
      )
        .fromTo(
          "[data-cta-heading]",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" },
          "-=1.1"
        )
        .fromTo(
          "[data-cta-search]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" },
          "-=0.45"
        )
        .fromTo(
          "[data-cta-chip]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.045, clearProps: "opacity,transform" },
          "-=0.4"
        )
        .fromTo(
          "[data-cta-note]",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, clearProps: "opacity,transform" },
          "-=0.3"
        )
    })

    return () => mm.revert()
  }, [revealed])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const el = section.querySelector("[data-cta-parallax]")
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight
        const r = section.getBoundingClientRect()
        if (r.bottom < 0 || r.top > vh) return
        const progress = (vh / 2 - (r.top + r.height / 2)) / (vh + r.height)
        const offset = Math.max(-0.5, Math.min(0.5, progress)) * 56
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const pick = (value) => {
    setQuery(value)
    inputRef.current?.focus()
    setPulsing(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setPulsing(false), 1100)
  }

  const surprise = () => pick(suggestions[Math.floor(Math.random() * suggestions.length)])

  const content = (
    <div data-cta-heading>
      <h2 className="font-heading text-h1 text-foreground md:text-display-md lg:text-display-lg">
        {heading || "Where Will Your Next Story Begin?"}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-body text-foreground/70 lg:text-body-lg">
        {subtitle ||
          "Whether you're searching for breathtaking landscapes, unforgettable food, rich history, or hidden gems, your next destination is waiting to be discovered."}
      </p>
    </div>
  )

  const search = (
    <form
      data-cta-search
      className="mx-auto mt-10 max-w-2xl lg:mt-12"
      onSubmit={(e) => e.preventDefault()}
    >
      <div
        className={cn(
          "flex items-center gap-2 rounded-full bg-white p-2 pl-5 shadow-[0_10px_40px_-12px_rgba(31,27,46,0.15)] ring-1 ring-black/5 backdrop-blur transition-all duration-500 hover:ring-[#D97B54]/35 hover:shadow-[0_14px_50px_-12px_rgba(217,123,84,0.28),0_10px_40px_-12px_rgba(31,27,46,0.18)] focus-within:ring-[#D97B54]/40",
          pulsing && "ring-[3px] ring-[#D97B54]/45 shadow-[0_0_0_3px_rgba(217,123,84,0.25),0_10px_40px_-12px_rgba(31,27,46,0.15)]"
        )}
      >
        <Search className="size-5 shrink-0 text-foreground/35" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any city, state, monument, food, or festival..."
          aria-label="Search destinations"
          className="w-full min-w-0 flex-1 bg-transparent py-2.5 text-input text-foreground outline-none placeholder:text-foreground/35"
        />
        <button
          type="submit"
          aria-label="Search"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-[#111111] text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#1A1A1A] active:scale-95"
        >
          <Search className="size-5" />
        </button>
      </div>
    </form>
  )

  const chips = (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:mt-7">
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          data-cta-chip
          onClick={() => pick(s)}
          className="rounded-full border border-black/10 bg-white/80 px-4 py-2 text-small font-medium text-foreground/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97B54]/50 hover:bg-white hover:text-foreground hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.25)] active:translate-y-0"
        >
          {s}
        </button>
      ))}
    </div>
  )

  const note = (
    <div data-cta-note className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 lg:mt-9">
      <p className="text-caption text-foreground/60 sm:text-small">Not sure where to go? Let us inspire you.</p>
      <button
        type="button"
        onClick={surprise}
        className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#111111] px-6 py-3 text-button font-semibold text-white shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-[0_18px_44px_-14px_rgba(0,0,0,0.55)] active:translate-y-0"
      >
        <Sparkles className="size-4 text-[#F2C079]" />
        Surprise Me
        <span aria-hidden="true" className="animate-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </button>
    </div>
  )

  if (embedded) {
    return (
      <div ref={sectionRef} className="relative mx-auto mt-24 max-w-4xl px-4 pb-28 text-center sm:px-6 lg:px-8 lg:pb-36">
        {content}
        {search}
        {chips}
        {note}
      </div>
    )
  }

  return (
    <section ref={sectionRef} id={id} className="relative scroll-mt-20 overflow-hidden bg-surface py-28 sm:py-36 lg:py-44">
      <div data-cta-parallax className="absolute inset-x-0 -inset-y-16 will-change-transform" aria-hidden="true">
        <div data-cta-panorama className="absolute inset-0 will-change-transform">
          <Panorama className="h-full w-full" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.42),transparent_62%),linear-gradient(to_bottom,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.15)_22%,rgba(255,255,255,0.35)_58%,rgba(255,255,255,0.78)_84%,var(--surface)_100%)]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {content}
        {search}
        {chips}
        {note}
      </div>
    </section>
  )
}

export default FinalCta
