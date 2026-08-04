import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import {
  BedDouble,
  CalendarDays,
  CarFront,
  ChevronRight,
  CloudSun,
  Compass,
  Drama,
  Landmark,
  MapPin,
  PartyPopper,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react"

import { cn } from "@/lib/utils"

const orbitCards = [
  {
    title: "Tourist Attractions",
    line: "Hawa Mahal & Amber Fort",
    icon: Landmark,
    deep: "#B08A3E",
    pastel: "#FBF0DC",
  },
  {
    title: "Local Food",
    line: "Dal Baati, Ghewar & Kachori",
    icon: UtensilsCrossed,
    deep: "#C4573B",
    pastel: "#FBE8DC",
  },
  {
    title: "Culture",
    line: "Heritage, folk tales & art",
    icon: Drama,
    deep: "#8E6BAE",
    pastel: "#F1EAF6",
  },
  {
    title: "Festivals",
    line: "Teej, Gangaur & kite flying",
    icon: PartyPopper,
    deep: "#B5658F",
    pastel: "#F7E9F0",
  },
  {
    title: "Markets",
    line: "Johari gems & textiles",
    icon: ShoppingBag,
    deep: "#3E7B6B",
    pastel: "#E3EFE6",
  },
  {
    title: "Stay",
    line: "Palace hotels & havelis",
    icon: BedDouble,
    deep: "#5A8CA8",
    pastel: "#E3EEF6",
  },
  {
    title: "Weather",
    line: "Hot summers, mild winters",
    icon: CloudSun,
    deep: "#5B93C4",
    pastel: "#E4F0F8",
  },
  {
    title: "Best Time",
    line: "October–March is ideal",
    icon: CalendarDays,
    deep: "#6FA08A",
    pastel: "#E8F1E9",
  },
  {
    title: "Hidden Gems",
    line: "Lakes, stepwells & corners",
    icon: Compass,
    deep: "#5A5F9E",
    pastel: "#ECEBF7",
  },
  {
    title: "Nearby Places",
    line: "Ajmer, Pushkar & Ranthambore",
    icon: CarFront,
    deep: "#B0713F",
    pastel: "#F7EDDA",
  },
]

const suggestions = [
  { name: "Jaipur, Rajasthan", detail: "12,845 experiences" },
  { name: "Jaisalmer, Rajasthan", detail: "4,216 experiences" },
  { name: "Jodhpur, Rajasthan", detail: "6,982 experiences" },
  { name: "Udaipur, Rajasthan", detail: "8,154 experiences" },
]

const orbitPositions = orbitCards.map((_, i) => {
  const angle = (90 + i * 36) * (Math.PI / 180)
  const alt = i % 2 === 0 ? 1 : 0.93
  const rx = 36 * alt
  const ry = 40 * alt
  const ex = 50 + rx * Math.cos(angle)
  const ey = 50 + ry * Math.sin(angle)
  const mx = (50 + ex) / 2 + 4 * Math.cos(angle)
  const my = (50 + ey) / 2 + 4 * Math.sin(angle)
  return { angle, ex, ey, d: `M50,50 Q${mx.toFixed(2)},${my.toFixed(2)} ${ex.toFixed(2)},${ey.toFixed(2)}` }
})

function SearchMock() {
  return (
    <div data-search-mock className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-[2.5rem] bg-[radial-gradient(circle_at_top_left,rgba(217,123,84,0.12),transparent_60%),radial-gradient(circle_at_bottom_right,rgba(127,181,162,0.14),transparent_60%)] blur-2xl"
      />
      <div className="relative rounded-[1.75rem] border border-white/70 bg-white/70 p-4 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-5">
        <p className="px-1 text-caption font-medium tracking-wide text-muted-foreground uppercase">
          Try a destination
        </p>

        <div className="mt-2.5 flex items-center gap-3 rounded-2xl border border-black/5 bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
          <Search className="size-4.5 shrink-0 text-muted-foreground" />
          <span className="text-body font-medium text-foreground">Jaipur</span>
          <span
            aria-hidden="true"
            className="animate-blink ml-0.5 h-[1.15em] w-[2px] rounded-full bg-foreground shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          />
          <kbd className="ml-auto hidden rounded-md border border-black/10 bg-surface px-1.5 py-0.5 text-caption text-muted-foreground sm:inline">
            ⌘K
          </kbd>
        </div>

        <div className="mt-3 space-y-1">
          {suggestions.map((s, i) => (
            <div
              key={s.name}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200",
                i === 0
                  ? "bg-foreground text-background"
                  : "text-foreground hover:bg-black/[0.04]"
              )}
            >
              <MapPin
                className={cn("size-4 shrink-0", i === 0 ? "text-background/70" : "text-muted-foreground")}
              />
              <span className="text-small font-medium">{s.name}</span>
              <span
                className={cn(
                  "ml-auto hidden text-caption sm:inline",
                  i === 0 ? "text-background/60" : "text-muted-foreground/70"
                )}
              >
                {s.detail}
              </span>
              <ChevronRight
                className={cn(
                  "size-3.5 shrink-0",
                  i === 0 ? "text-background/60" : "text-muted-foreground/40"
                )}
              />
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 border-t border-black/5 pt-3.5 text-caption text-muted-foreground">
          <Sparkles className="size-3.5" />
          Type any city, village or monument — get its entire world
        </p>
      </div>
    </div>
  )
}

function OrbitCard({ card, index, hovered, onHover, onLeave }) {
  const { ex, ey } = orbitPositions[index]
  return (
    <div
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${ex}%`, top: `${ey}%` }}
    >
      <div
        className="animate-float-soft motion-reduce:animate-none"
        style={{ animationDelay: `${index * 0.5}s` }}
      >
        <div
          onMouseEnter={() => onHover(index)}
          onMouseLeave={onLeave}
          className={cn(
            "group/card w-[118px] rounded-2xl border border-white/70 bg-white/75 p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md transition-all duration-300",
            "hover:-translate-y-1 hover:border-white hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]",
            "md:w-[122px] xl:w-[150px]",
            hovered === index && "border-white shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
          )}
        >
          <div className="flex items-start gap-2.5">
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover/card:scale-105"
              style={{ backgroundColor: card.pastel, color: card.deep }}
            >
              <card.icon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] leading-tight font-semibold text-foreground xl:text-[13px]">
                {card.title}
              </p>
              <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{card.line}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Orbit() {
  const [hovered, setHovered] = useState(null)

  return (
    <div data-orbit-ring className="relative h-[440px] sm:h-[520px] lg:h-[560px] xl:h-[620px]">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,138,62,0.16),transparent_65%)] blur-2xl"
      />

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {orbitPositions.map((pos, i) => (
          <g
            key={i}
            className={cn(
              "transition-opacity duration-500",
              hovered === null
                ? "opacity-40"
                : hovered === i
                  ? "opacity-100"
                  : "opacity-10"
            )}
          >
            <path
              d={pos.d}
              fill="none"
              stroke={orbitCards[i].deep}
              strokeWidth="5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.15"
            />
            <path
              d={pos.d}
              fill="none"
              stroke={orbitCards[i].deep}
              strokeWidth="1.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="2.5 7"
              className="animate-flow motion-reduce:animate-none"
            />
            <g className="motion-reduce:hidden">
              {[
                { dur: "7s", begin: "-2.5s", keys: "0;0.5;1", pts: "0;1;0" },
                { dur: "10s", begin: "-5s", keys: "0;0.5;1", pts: "1;0;1" },
              ].map((dot) => (
                <circle key={dot.dur} r="0.22" fill={orbitCards[i].deep}>
                  <animateMotion
                    dur={dot.dur}
                    begin={dot.begin}
                    repeatCount="indefinite"
                    keyTimes={dot.keys}
                    keyPoints={dot.pts}
                    calcMode="linear"
                  >
                    <mpath href={`#os-line-${i}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>
            <path id={`os-line-${i}`} d={pos.d} fill="none" stroke="none" />
          </g>
        ))}
      </svg>

      <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex size-24 items-center justify-center rounded-full bg-[#111111] text-white shadow-[0_16px_40px_rgba(0,0,0,0.28)] md:size-28">
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full border border-black/20 motion-reduce:animate-none"
          />
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full border border-black/20 motion-reduce:animate-none"
            style={{ animationDelay: "-1.75s" }}
          />
          <div className="text-center">
            <p className="font-heading text-lg font-semibold md:text-xl">Jaipur</p>
            <p className="mt-0.5 text-[10px] tracking-wide text-white/60">RAJASTHAN, INDIA</p>
          </div>
        </div>
      </div>

      {orbitCards.map((card, i) => (
        <OrbitCard
          key={card.title}
          card={card}
          index={i}
          hovered={hovered}
          onHover={setHovered}
          onLeave={() => setHovered(null)}
        />
      ))}
    </div>
  )
}

function MobileChips() {
  return (
    <div className="sm:hidden">
      <div className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#111111] text-white shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
        <p className="font-heading text-base font-semibold">Jaipur</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2.5">
        {orbitCards.map((card) => (
          <div
            key={card.title}
            className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/75 p-2.5 backdrop-blur-md"
          >
            <span
              className="flex size-7 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: card.pastel, color: card.deep }}
            >
              <card.icon className="size-3.5" />
            </span>
            <p className="text-[12px] leading-tight font-medium text-foreground">{card.title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function OneSearch() {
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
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
        "[data-os-heading]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
      )
        .fromTo(
          "[data-search-mock]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" },
          "-=0.4"
        )
        .fromTo(
          "[data-orbit-ring]",
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.9, clearProps: "opacity,transform" },
          "-=0.4"
        )
    })

    return () => mm.revert()
  }, [revealed])

  return (
    <section
      id="one-search"
      ref={sectionRef}
      className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(233,169,110,0.10),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(127,181,162,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05)_1px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div
          className="animate-drift motion-reduce:animate-none absolute -top-24 right-[12%] size-96 rounded-full bg-[radial-gradient(circle,rgba(183,154,200,0.22),transparent_65%)] blur-3xl"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="animate-drift motion-reduce:animate-none absolute bottom-0 left-[8%] size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(217,123,84,0.16),transparent_65%)] blur-3xl"
          style={{ animationDelay: "-9s", animationDirection: "reverse" }}
        />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-os-heading className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-h1 text-foreground md:text-display-md">
            One Search. Everything Connected.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
            Search any city, state, village, monument, or destination, and instantly unlock
            everything you need — from places to visit to local food, culture, festivals, travel
            tips, and nearby attractions.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-2">
            <SearchMock />
          </div>
          <div className="lg:col-span-3">
            <div className="hidden sm:block">
              <Orbit />
            </div>
            <MobileChips />
          </div>
        </div>
      </div>
    </section>
  )
}

export default OneSearch
