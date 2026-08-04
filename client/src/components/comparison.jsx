import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import {
  CalendarDays,
  CarFront,
  Check,
  Compass,
  Drama,
  Landmark,
  Lightbulb,
  Lock,
  PartyPopper,
  UtensilsCrossed,
} from "lucide-react"

import { cn } from "@/lib/utils"

const rightCards = [
  { title: "Attractions", icon: Landmark, deep: "#B08A3E", pastel: "#FBF0DC", x: 16.67, y: 16.67 },
  { title: "Local Food", icon: UtensilsCrossed, deep: "#C4573B", pastel: "#FBE8DC", x: 50, y: 16.67 },
  { title: "Culture", icon: Drama, deep: "#8E6BAE", pastel: "#F1EAF6", x: 83.33, y: 16.67 },
  { title: "Festivals", icon: PartyPopper, deep: "#B5658F", pastel: "#F7E9F0", x: 83.33, y: 50 },
  { title: "Hidden Gems", icon: Compass, deep: "#5A5F9E", pastel: "#ECEBF7", x: 83.33, y: 83.33 },
  { title: "Best Time", icon: CalendarDays, deep: "#6FA08A", pastel: "#E8F1E9", x: 50, y: 83.33 },
  { title: "Nearby Places", icon: CarFront, deep: "#B0713F", pastel: "#F7EDDA", x: 16.67, y: 83.33 },
  { title: "Travel Tips", icon: Lightbulb, deep: "#5A8CA8", pastel: "#E3EEF6", x: 16.67, y: 50 },
]

const labels = [
  { text: "Tourist Places", left: "0%", top: "30%", rot: -6, dot: "#C4573B" },
  { text: "Food", left: "58%", top: "30%", rot: 4, dot: "#D9A441" },
  { text: "Hotels", left: "33%", top: "8%", rot: 2, dot: "#B08A3E" },
  { text: "Weather", left: "62%", top: "64%", rot: -4, dot: "#5A8CA8" },
  { text: "Reviews", left: "-2%", top: "66%", rot: 5, dot: "#8E6BAE" },
  { text: "History", left: "44%", top: "82%", rot: -3, dot: "#3E7B6B" },
  { text: "Culture", left: "70%", top: "50%", rot: 6, dot: "#B5658F" },
]

const tabNames = ["Google", "Blog", "YouTube", "Maps", "Zomato", "Hotels", "Weather", "Notes"]

function Topography() {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full text-foreground"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M560,60 C600,30 660,40 690,80 C720,120 710,180 670,210 C630,240 570,230 540,190 C510,150 520,90 560,60 Z" />
        <path d="M575,80 C600,60 645,68 665,95 C685,122 678,168 650,188 C622,208 585,200 565,172 C545,144 550,100 575,80 Z" />
        <path d="M590,100 C605,90 630,95 642,112 C654,129 650,155 633,168 C616,181 598,175 586,158 C574,141 575,110 590,100 Z" />
        <path d="M60,380 C100,350 170,355 200,395 C230,435 220,500 175,525 C130,550 65,540 40,495 C15,450 20,410 60,380 Z" />
        <path d="M76,398 C105,375 158,379 181,410 C204,441 197,492 163,510 C129,528 80,520 61,486 C42,452 47,421 76,398 Z" />
        <path d="M90,414 C110,397 148,400 165,424 C182,448 177,486 153,499 C129,512 93,506 79,480 C65,454 70,431 90,414 Z" />
        <path d="M330,280 C360,258 402,262 426,292 C450,322 444,366 416,390 C388,414 344,408 322,378 C300,348 300,302 330,280 Z" opacity="0.7" />
        <path d="M342,296 C364,280 394,283 412,306 C430,329 426,362 406,380 C386,398 354,394 338,372 C322,350 320,312 342,296 Z" opacity="0.7" />
      </g>
      <g stroke="currentColor" strokeWidth="1" strokeDasharray="5 9" opacity="0.6">
        <path d="M120,540 C280,480 440,560 620,470" />
        <path d="M150,140 C300,200 480,120 680,180" />
      </g>
      <g fill="currentColor" opacity="0.7">
        <circle cx="120" cy="540" r="3" />
        <circle cx="620" cy="470" r="3" />
        <circle cx="150" cy="140" r="3" />
        <circle cx="680" cy="180" r="3" />
      </g>
    </svg>
  )
}

function BrowserWindow({ rotate, top, left, delay, children }) {
  return (
    <div className="absolute" style={{ top, left, transform: `rotate(${rotate}deg)` }}>
      <div
        className="animate-float-soft motion-reduce:animate-none"
        style={{ animationDelay: `${delay}s` }}
      >
        <div className="w-[150px] overflow-hidden rounded-xl border border-black/5 bg-white/85 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.14)] backdrop-blur xl:w-[172px]">
          <div className="flex items-center gap-1 border-b border-black/5 px-2.5 py-2">
            <span className="size-1.5 rounded-full bg-[#E8876E]/70" />
            <span className="size-1.5 rounded-full bg-[#EAC68F]/70" />
            <span className="size-1.5 rounded-full bg-[#7FB5A2]/70" />
            <span className="ml-1.5 h-1 w-16 rounded-full bg-black/5" />
          </div>
          <div className="p-2.5">{children}</div>
        </div>
      </div>
    </div>
  )
}

function Bar({ className }) {
  return <div className={cn("h-1.5 rounded-full bg-black/10", className)} />
}

function LeftPanel() {
  return (
    <div data-compare-left className="relative h-[500px] sm:h-[540px] lg:h-[600px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.045),transparent_70%)]"
      />

      <div className="absolute inset-x-0 top-0 hidden justify-center gap-1 sm:flex">
        {tabNames.map((t) => (
          <span
            key={t}
            className="flex h-6 w-14 items-center justify-center rounded-t-md border border-black/5 border-b-0 bg-white/60 text-caption text-muted-foreground/80 backdrop-blur-sm"
          >
            {t}
          </span>
        ))}
      </div>

      <BrowserWindow rotate={-3} top="13%" left="6%" delay={0}>
        <div className="space-y-1.5">
          <div className="flex h-5 items-center gap-1.5 rounded-full bg-black/5 px-2">
            <span className="size-2 rounded-full border border-black/20" />
            <span className="h-1 w-10 rounded-full bg-black/10" />
          </div>
          <Bar className="w-full" />
          <Bar className="w-[85%]" />
          <Bar className="w-[70%]" />
          <Bar className="w-1/2 bg-[#5A8CA8]/30" />
        </div>
      </BrowserWindow>

      <BrowserWindow rotate={2} top="7%" left="46%" delay={0.9}>
        <div className="space-y-1.5">
          <div className="relative flex h-12 items-center justify-center rounded-md bg-[#2E3650]">
            <span className="ml-1 size-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white/70" />
          </div>
          <Bar className="w-4/5" />
          <Bar className="w-12 bg-[#C4573B]/30" />
        </div>
      </BrowserWindow>

      <BrowserWindow rotate={-2} top="35%" left="32%" delay={1.8}>
        <div className="space-y-1.5">
          <div className="h-10 rounded-md bg-gradient-to-br from-[#F3D9C2]/80 to-[#F6E7D6]" />
          <Bar className="w-4/5" />
          <Bar className="w-3/5" />
          <Bar className="w-16 bg-[#B08A3E]/30" />
        </div>
      </BrowserWindow>

      <BrowserWindow rotate={1.5} top="48%" left="5%" delay={2.7}>
        <div className="space-y-1.5">
          <div className="rounded-md bg-[#EAF1F6] p-0.5">
            <svg viewBox="0 0 100 52" className="h-12 w-full" aria-hidden="true">
              <g stroke="#5A8CA8" strokeOpacity="0.2" strokeWidth="1">
                <path d="M20,0 V52 M40,0 V52 M60,0 V52 M80,0 V52 M0,13 H100 M0,26 H100 M0,39 H100" />
              </g>
              <path
                d="M18,38 C40,34 58,18 82,14"
                fill="none"
                stroke="#5A8CA8"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <circle cx="18" cy="38" r="3" fill="#C4573B" />
              <circle cx="82" cy="14" r="3" fill="#3E7B6B" />
            </svg>
          </div>
          <Bar className="w-2/3" />
        </div>
      </BrowserWindow>

      <BrowserWindow rotate={-1.5} top="41%" left="52%" delay={3.6}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="size-4 rounded-full bg-[#F2C079]/80" />
              <span className="text-[11px] font-semibold text-foreground/70">37°</span>
            </div>
            <div className="mt-1.5 h-1 w-10 rounded-full bg-black/10" />
          </div>
          <div className="flex items-end gap-1">
            <span className="h-3 w-1.5 rounded-full bg-black/10" />
            <span className="h-4 w-1.5 rounded-full bg-black/15" />
            <span className="h-5 w-1.5 rounded-full bg-black/10" />
          </div>
        </div>
      </BrowserWindow>

      <BrowserWindow rotate={2.5} top="64%" left="38%" delay={4.5}>
        <div className="space-y-1.5">
          <div className="h-9 rounded-md bg-gradient-to-br from-[#DCEAF7] to-[#EAF3F8]" />
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((s) => (
              <span key={s} className="size-1.5 rounded-full bg-[#D9A441]/60" />
            ))}
          </div>
          <Bar className="w-3/4" />
          <Bar className="w-14 bg-[#5A8CA8]/30" />
        </div>
      </BrowserWindow>

      <BrowserWindow rotate={-1} top="70%" left="14%" delay={0.5}>
        <div className="space-y-1.5 rounded-md bg-[#FBF3DC] p-2">
          <Bar className="w-full bg-black/10" />
          <div className="relative w-4/5">
            <Bar className="bg-black/10" />
            <span className="absolute top-1/2 left-0 h-px w-full bg-black/25" />
          </div>
          <Bar className="w-3/4" />
          <Bar className="w-1/2" />
        </div>
      </BrowserWindow>

      {labels.map((l, i) => (
        <div key={l.text} className="absolute" style={{ left: l.left, top: l.top, transform: `rotate(${l.rot}deg)` }}>
          <div
            className="animate-float-soft motion-reduce:animate-none"
            style={{ animationDelay: `${(i % 5) * 0.7 + 0.3}s` }}
          >
            <span className="flex items-center gap-1.5 rounded-full border border-black/5 bg-white/80 px-3 py-1.5 text-small text-muted-foreground shadow-[0_4px_14px_rgba(0,0,0,0.06)] backdrop-blur">
              <span className="size-1.5 rounded-full" style={{ backgroundColor: l.dot }} />
              {l.text}
            </span>
          </div>
        </div>
      ))}

      <p className="absolute right-0 bottom-0 text-caption italic text-muted-foreground/50">
        12 tabs open. Still searching.
      </p>
    </div>
  )
}

function Divider() {
  return (
    <div data-compare-arrow className="flex flex-col items-center justify-center gap-6 py-4">
      <p className="text-center font-heading text-h6 text-foreground lg:text-h5">
        One Search
        <br />
        Changes Everything
      </p>
      <div className="rotate-90 lg:rotate-0">
        <svg viewBox="0 0 160 64" className="h-16 w-40" fill="none" aria-hidden="true">
          <path
            d="M8,32 H116"
            stroke="#111111"
            strokeOpacity="0.25"
            strokeWidth="10"
            strokeLinecap="round"
            className="animate-glow motion-reduce:animate-none"
          />
          <path d="M8,32 H116" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M112,26 L122,32 L112,38"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="32" r="2.5" fill="#111111" opacity="0.4" />
        </svg>
      </div>
    </div>
  )
}

function Dashboard() {
  return (
    <div data-compare-right className="group relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_center,rgba(176,138,62,0.12),transparent_65%)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/70 p-4 shadow-[0_32px_80px_-32px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_96px_-32px_rgba(0,0,0,0.3)] sm:p-5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="size-1.5 rounded-full bg-black/10" />
            <span className="size-1.5 rounded-full bg-black/10" />
            <span className="size-1.5 rounded-full bg-black/10" />
          </div>
          <div className="mx-auto flex items-center gap-1.5 rounded-full border border-black/5 bg-surface px-3 py-1 text-caption text-muted-foreground">
            <Lock className="size-3" />
            safarnama.app/jaipur
          </div>
          <span className="rounded-full bg-[#111111] px-2.5 py-1 text-caption font-medium text-white">
            1 search
          </span>
        </div>

        <div className="relative mt-4 aspect-[4/3]">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {rightCards.map((c, i) => (
              <g
                key={i}
                className="opacity-25 transition-opacity duration-500 group-hover:opacity-80"
              >
                <path
                  d={`M50,50 L${c.x},${c.y}`}
                  fill="none"
                  stroke="#111111"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="3 8"
                  className="motion-reduce:animate-none lg:group-hover:animate-flow"
                />
                <circle cx={c.x} cy={c.y} r="0.45" fill="#111111" />
              </g>
            ))}
          </svg>

          <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="flex flex-col items-center rounded-2xl bg-[#111111] px-5 py-3 text-white shadow-[0_16px_40px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-105">
              <p className="font-heading text-lg font-semibold xl:text-xl">Jaipur</p>
              <p className="mt-0.5 text-[9px] tracking-widest text-white/60 uppercase">
                Rajasthan, India
              </p>
            </div>
          </div>

          {rightCards.map((c, i) => (
            <div
              key={c.title}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            >
              <div
                className="animate-pulse-soft motion-reduce:animate-none"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <div className="flex w-[86px] flex-col items-center gap-1.5 rounded-2xl border border-white/70 bg-white/85 px-2 py-2.5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.06)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.12)] xl:w-[96px]">
                  <span
                    className="flex size-7 items-center justify-center rounded-lg"
                    style={{ backgroundColor: c.pastel, color: c.deep }}
                  >
                    <c.icon className="size-3.5" />
                  </span>
                  <span className="text-[10px] leading-tight font-medium text-foreground xl:text-[11px]">
                    {c.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-3">
          <p className="text-caption text-muted-foreground">8 dimensions · 1 destination page</p>
          <p className="flex items-center gap-1 text-caption font-medium text-foreground">
            <Check className="size-3.5" />
            Everything connected
          </p>
        </div>
      </div>
    </div>
  )
}

function Comparison() {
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
        "[data-compare-heading]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
      )
        .fromTo(
          "[data-compare-left]",
          { x: -28, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" },
          "-=0.35"
        )
        .fromTo(
          "[data-compare-arrow]",
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, clearProps: "opacity,transform" },
          "-=0.55"
        )
        .fromTo(
          "[data-compare-right]",
          { x: 28, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" },
          "-=0.55"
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
        <div className="absolute inset-0 opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black,transparent_88%)]">
          <Topography />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(233,169,110,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(127,181,162,0.08),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-compare-heading className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-h1 text-foreground md:text-display-md">
            Why Jump Between 10 Websites?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
            Planning a trip shouldn't mean opening dozens of tabs. Discover everything about a
            destination in one organized place — from attractions and local food to culture,
            festivals, travel tips, and nearby experiences.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_220px_minmax(0,1fr)] lg:items-center lg:gap-6">
          <LeftPanel />
          <Divider />
          <Dashboard />
        </div>
      </div>
    </section>
  )
}

export default Comparison
