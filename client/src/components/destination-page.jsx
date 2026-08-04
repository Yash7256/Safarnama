import { useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  Car,
  Check,
  ChevronRight,
  Clock,
  CloudRain,
  Compass,
  Drama,
  Flower2,
  Globe,
  Image as ImageIcon,
  Landmark,
  Lightbulb,
  MapPin,
  PartyPopper,
  Share,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Umbrella,
  UtensilsCrossed,
  Wallet,
  Wind,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { CtaButton } from "@/components/ui/cta-button"

const navItems = [
  { id: "overview", label: "Overview", icon: Globe },
  { id: "attractions", label: "Attractions", icon: Landmark },
  { id: "food", label: "Food", icon: UtensilsCrossed },
  { id: "culture", label: "Culture", icon: Drama },
  { id: "festivals", label: "Festivals", icon: PartyPopper },
  { id: "best-time", label: "Best Time", icon: CalendarDays },
  { id: "nearby", label: "Nearby", icon: MapPin },
  { id: "travel-tips", label: "Travel Tips", icon: Lightbulb },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
]

const attractions = [
  { name: "Hawa Mahal", note: "The Palace of Winds — 953 honeycomb windows", img: "/Hero/1.png", rating: "4.8", time: "2h" },
  { name: "Amber Fort", note: "Rajput grandeur atop a rugged hillside", img: "/Hero/2.png", rating: "4.9", time: "4h" },
  { name: "City Palace", note: "Royal courtyards, museums & the Chandra Mahal", img: "/Hero/3.png", rating: "4.7", time: "3h" },
  { name: "Jantar Mantar", note: "Giant astronomical instruments of the 18th century", img: "/Hero/4.png", rating: "4.6", time: "1h" },
]

const foods = [
  { name: "Dal Baati Churma", note: "The iconic Rajasthani platter, baked & ghee-doused", icon: UtensilsCrossed, price: "₹₹", score: "4.9", deep: "#C4573B", pastel: "#FBE8DC" },
  { name: "Ghewar", note: "The honeycomb dessert of every Jaipur festival", icon: Sparkles, price: "₹", score: "4.8", deep: "#D9A441", pastel: "#FBF3DC" },
  { name: "Pyaaz Kachori", note: "Flaky, spicy onion kachori from the old city", icon: Sun, price: "₹", score: "4.9", deep: "#8E6BAE", pastel: "#F1EAF6" },
]

const festivals = [
  { name: "Teej", note: "Monsoon festival of swings, mehndi & folk song", icon: Flower2, when: "Aug – Sep", deep: "#3E7B6B", pastel: "#E3EFE6" },
  { name: "Gangaur", note: "An 18-day spring celebration of the goddess", icon: Sparkles, when: "Mar – Apr", deep: "#C4573B", pastel: "#FBE8DC" },
  { name: "Kite Festival", note: "14 January — skies of Jaipur fill with kites", icon: Wind, when: "14 Jan", deep: "#5A8CA8", pastel: "#E3EEF6" },
]

const seasons = [
  { name: "Winter", icon: Sun, temps: "8 – 24°C", note: "Crisp days, clear skies", tone: "#D9A441", when: "Oct – Feb", best: true },
  { name: "Summer", icon: Umbrella, temps: "28 – 42°C", note: "Hot & dry — stay indoors at noon", when: "Mar – Jun" },
  { name: "Monsoon", icon: CloudRain, temps: "24 – 34°C", note: "Humid, with sudden showers", when: "Jul – Sep" },
]

const dayTrips = [
  { name: "Ajmer", note: "The Sharif Dargah & Ana Sagar lake", time: "2 hr drive" },
  { name: "Ranthambore", note: "Tiger safaris through the old fort", time: "3 hr drive" },
  { name: "Samode", note: "A hidden palace village, half-day", time: "1.5 hr drive" },
]

const weekendDestinations = [
  { name: "Pushkar", note: "The holy lake & the famous camel fair", time: "2.5 hr drive" },
  { name: "Bundi", note: "Stepwells, murals & a sleepy old town", time: "4 hr drive" },
  { name: "Sariska", note: "A wildlife reserve with ruined temples", time: "3.5 hr drive" },
]

const budgets = [
  { label: "Budget", perDay: "₹3,500 / day", tone: "#5A8CA8", pastel: "#E3EEF6", items: ["Homestays & hostels", "Street food & thalis", "Public transport"] },
  { label: "Mid-range", perDay: "₹7,500 / day", tone: "#3E7B6B", pastel: "#E3EFE6", items: ["Heritage hotels", "Curated restaurant meals", "Rented cabs"] },
  { label: "Luxury", perDay: "₹20,000 / day", tone: "#B08A3E", pastel: "#FBF0DC", items: ["Palace stays", "Private guides", "Chauffeured cars"] },
]

const tips = [
  { title: "Local advice", icon: Lightbulb, text: "Auto-rickshaw fares are negotiated — settle the price before you sit." },
  { title: "Safety", icon: ShieldCheck, text: "Very safe for solo travel; keep valuables close in the bazaars." },
  { title: "Transportation", icon: Car, text: "Metro covers the old city; book cabs for day trips out of town." },
]

const comfort = [55, 60, 45, 25, 15, 8, 6, 8, 20, 50, 65, 70]
const monthLabels = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]

function SectionHeading({ index, title, description }) {
  return (
    <div className="mb-5 flex items-baseline gap-3 sm:mb-6">
      <span className="font-mono text-caption text-muted-foreground/60">
        {String(index).padStart(2, "0")}
      </span>
      <div>
        <h3 className="font-heading text-h6 text-foreground sm:text-h5">{title}</h3>
        {description && <p className="mt-1 text-small text-muted-foreground">{description}</p>}
      </div>
    </div>
  )
}

function CardShell({ className, children }) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-black/5 bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] sm:p-7",
        className
      )}
    >
      {children}
    </div>
  )
}

function DestinationPage() {
  const sectionRef = useRef(null)
  const heroImgRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [active, setActive] = useState("overview")

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        setRevealed(true)
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const ids = navItems.map((n) => n.id)

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    )
    ids.forEach((id) => {
      const el = section.querySelector(`[data-dest-section="${id}"]`)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const img = heroImgRef.current
    if (!section || !img) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const progress = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight
        const offset = Math.max(-36, Math.min(36, progress * 90))
        img.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  useLayoutEffect(() => {
    if (!revealed) return
    const mm = gsap.matchMedia(sectionRef)

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.fromTo(
        "[data-dest-heading]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
      )
        .fromTo(
          "[data-dest-chrome]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, clearProps: "opacity,transform" },
          "-=0.35"
        )
        .fromTo(
          "[data-dest-block]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.07,
            clearProps: "opacity,transform",
          },
          "-=0.3"
        )
        .fromTo(
          "[data-dest-nav]",
          { x: 24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" },
          "-=0.6"
        )
    })

    return () => mm.revert()
  }, [revealed])

  const scrollTo = (id) => {
    setActive(id)
    document.getElementById(`dest-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-36">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(233,169,110,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(127,181,162,0.09),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05)_1px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-dest-heading className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-h1 text-foreground md:text-display-md">
            Every Destination. One Complete Companion.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
            Every destination page follows the same organized structure — attractions, food,
            culture, festivals, budgets, and travel tips, all in one place. This is what opens
            when you search Jaipur.
          </p>
        </div>

        <div className="mt-14 lg:mt-16">
          <div
            data-dest-chrome
            className="mx-auto mb-8 flex w-max items-center gap-3 rounded-full border border-black/5 bg-white/80 py-1.5 pr-1.5 pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.06)] backdrop-blur"
          >
            <span className="flex gap-1">
              <span className="size-2 rounded-full bg-[#E8876E]/70" />
              <span className="size-2 rounded-full bg-[#EAC68F]/70" />
              <span className="size-2 rounded-full bg-[#7FB5A2]/70" />
            </span>
            <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
              <ArrowLeft className="size-3" />
              safarnama.app/destination/jaipur
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#111111] px-2.5 py-1 text-caption font-medium text-white">
              <Share className="size-3" />
              Live preview
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
            <nav
              data-dest-nav
              aria-label="Destination sections"
              className="sticky top-16 z-40 -mx-4 flex gap-1.5 overflow-x-auto px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-caption font-medium transition-all duration-300",
                    active === item.id
                      ? "bg-[#111111] text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                      : "border border-black/5 bg-white/80 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon className="size-3.5" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="min-w-0 space-y-6">
              <div id="dest-overview" data-dest-section="overview" className="scroll-mt-32">
                <CardShell className="overflow-hidden p-0">
                  <div className="relative h-56 overflow-hidden sm:h-72">
                    <img
                      ref={heroImgRef}
                      src="/Hero/1.png"
                      alt="Jaipur skyline"
                      className="h-full w-full object-cover will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 flex w-full flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
                      <div>
                        <p className="text-caption font-medium tracking-widest text-white/70 uppercase">
                          Rajasthan, India
                        </p>
                        <h3 className="mt-1 font-heading text-h4 text-white">Jaipur</h3>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {["Pink City", "UNESCO Heritage", "Bazaars & Palaces"].map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full bg-white/15 px-2.5 py-1 text-caption font-medium text-white backdrop-blur"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-small font-medium text-white backdrop-blur">
                        <Star className="size-3.5 fill-current" />
                        4.8
                        <span className="text-white/60">· 12k reviews</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-7">
                    {[
                      { icon: CalendarDays, label: "Best time", value: "Oct – Mar" },
                      { icon: Clock, label: "Ideal trip", value: "4 – 5 days" },
                      { icon: Wallet, label: "Budget from", value: "₹3,500 / day" },
                    ].map((m) => (
                      <div key={m.label} className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-surface-alt text-muted-foreground">
                          <m.icon className="size-4" />
                        </span>
                        <div>
                          <p className="text-caption text-muted-foreground">{m.label}</p>
                          <p className="text-small font-semibold text-foreground">{m.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardShell>
              </div>

              <div id="dest-attractions" data-dest-section="attractions" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={1}
                    title="Tourist Attractions"
                    description="The icons, the hidden corners, and everything in between."
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    {attractions.map((a) => (
                      <div
                        key={a.name}
                        className="group overflow-hidden rounded-3xl border border-black/5 bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.18)]"
                      >
                        <div className="h-36 overflow-hidden">
                          <img
                            src={a.img}
                            alt={a.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-small font-semibold text-foreground">{a.name}</h4>
                            <span className="flex shrink-0 items-center gap-1 text-caption font-medium text-muted-foreground">
                              <Star className="size-3 fill-foreground text-foreground" />
                              {a.rating}
                            </span>
                          </div>
                          <p className="mt-1 text-caption text-muted-foreground">{a.note}</p>
                          <p className="mt-2 flex items-center gap-1 text-caption font-medium text-muted-foreground/80">
                            <Clock className="size-3" />
                            {a.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-caption font-medium text-muted-foreground">
                    + 47 more attractions · forts, stepwells, viewpoints & hidden gems
                  </p>
                </CardShell>
              </div>

              <div id="dest-food" data-dest-section="food" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={2}
                    title="Famous Food"
                    description="Where to eat in Jaipur, from street corners to royal kitchens."
                  />
                  <div className="grid gap-4 sm:grid-cols-3">
                    {foods.map((f) => (
                      <div
                        key={f.name}
                        className="group rounded-3xl border border-black/5 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.18)]"
                      >
                        <span
                          className="flex size-10 items-center justify-center rounded-2xl"
                          style={{ backgroundColor: f.pastel, color: f.deep }}
                        >
                          <f.icon className="size-5" />
                        </span>
                        <h4 className="mt-3.5 text-small font-semibold text-foreground">{f.name}</h4>
                        <p className="mt-1 text-caption text-muted-foreground">{f.note}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-caption font-semibold text-foreground/70">
                            {f.price}
                          </span>
                          <span className="text-caption font-medium text-muted-foreground">
                            {f.score} ★
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardShell>
              </div>

              <div id="dest-culture" data-dest-section="culture" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={3}
                    title="Local Culture"
                    description="Traditions you'll carry home — not just photos."
                  />
                  <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#F6EEF4] via-[#FBF3DC] to-[#E3EFE6] p-6 sm:p-8">
                    <p className="max-w-xl text-body text-foreground/80">
                      Blue pottery, miniature paintings, ghoomar folk dance, and courtyard
                      hospitality — the Pink City is a living museum, and every bazaar is its
                      exhibit.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {[
                        ["Languages", "Hindi · Rajasthani"],
                        ["Craft", "Blue Pottery"],
                        ["Art", "Miniature painting"],
                        ["Music", "Folk & Ghoomar"],
                      ].map(([k, v]) => (
                        <span
                          key={k}
                          className="rounded-full border border-black/5 bg-white/70 px-3 py-1.5 text-caption backdrop-blur"
                        >
                          <span className="font-medium text-foreground">{k}: </span>
                          <span className="text-muted-foreground">{v}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </CardShell>
              </div>

              <div id="dest-festivals" data-dest-section="festivals" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={4}
                    title="Festivals & Events"
                    description="Plan your trip around the year's brightest moments."
                  />
                  <div className="grid gap-4 sm:grid-cols-3">
                    {festivals.map((f) => (
                      <div
                        key={f.name}
                        className="group rounded-3xl border border-black/5 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.18)]"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="flex size-10 items-center justify-center rounded-2xl"
                            style={{ backgroundColor: f.pastel, color: f.deep }}
                          >
                            <f.icon className="size-5" />
                          </span>
                          <span className="rounded-full bg-surface-alt px-2.5 py-1 text-caption font-medium text-muted-foreground">
                            {f.when}
                          </span>
                        </div>
                        <h4 className="mt-3.5 text-small font-semibold text-foreground">{f.name}</h4>
                        <p className="mt-1 text-caption text-muted-foreground">{f.note}</p>
                      </div>
                    ))}
                  </div>
                </CardShell>
              </div>

              <div id="dest-best-time" data-dest-section="best-time" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={5}
                    title="Best Time to Visit"
                    description="Comfort across the year — and when to book early."
                  />
                  <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                    <div>
                      <div className="relative flex h-32 items-end gap-1.5">
                        <span className="absolute -top-1 left-[16.6%] hidden w-[41.6%] text-center text-caption font-medium text-muted-foreground sm:block">
                          Peak season
                        </span>
                        {comfort.map((v, i) => {
                          const peak = i === 0 || i === 1 || i === 9 || i === 10 || i === 11
                          return (
                            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                              <div
                                className={cn(
                                  "w-full rounded-full",
                                  peak ? "bg-[#111111]" : "bg-black/10"
                                )}
                                style={{ height: `${v}%` }}
                              />
                              <span className="text-caption text-muted-foreground/70">
                                {monthLabels[i]}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {[
                          ["Best — Oct to Mar", "bg-[#111111]"],
                          ["Hot — Apr to Jun", "bg-black/20"],
                          ["Monsoon — Jul to Sep", "bg-black/10"],
                        ].map(([label, dot]) => (
                          <span
                            key={label}
                            className="flex items-center gap-1.5 rounded-full border border-black/5 bg-surface px-2.5 py-1 text-caption text-muted-foreground"
                          >
                            <span className={cn("size-1.5 rounded-full", dot)} />
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3">
                      {seasons.map((s) => (
                        <div
                          key={s.name}
                          className="flex items-center gap-3.5 rounded-2xl border border-black/5 bg-surface px-4 py-3"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-alt text-muted-foreground">
                            <s.icon className="size-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 text-small font-semibold text-foreground">
                              {s.name}
                              <span className="text-caption font-normal text-muted-foreground">
                                {s.when}
                              </span>
                            </p>
                            <p className="text-caption text-muted-foreground">{s.temps}</p>
                          </div>
                          {s.best && (
                            <span className="ml-auto shrink-0 rounded-full bg-[#111111] px-2.5 py-1 text-caption font-medium text-white">
                              Best
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardShell>
              </div>

              <div id="dest-nearby" data-dest-section="nearby" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={6}
                    title="Nearby Attractions"
                    description="Day trips and weekend escapes, all within a few hours."
                  />
                  <div className="grid gap-5 lg:grid-cols-2">
                    <div>
                      <p className="mb-3 text-caption font-semibold tracking-wide text-muted-foreground uppercase">
                        Day trips
                      </p>
                      <div className="space-y-3">
                        {dayTrips.map((d) => (
                          <div
                            key={d.name}
                            className="group flex items-center gap-3.5 rounded-2xl border border-black/5 bg-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.16)]"
                          >
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E3EEF6] text-[#5A8CA8]">
                              <MapPin className="size-4.5" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-small font-semibold text-foreground">{d.name}</p>
                              <p className="text-caption text-muted-foreground">{d.note}</p>
                            </div>
                            <span className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-surface-alt px-2.5 py-1 text-caption font-medium text-muted-foreground">
                              <Clock className="size-3" />
                              {d.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-3 text-caption font-semibold tracking-wide text-muted-foreground uppercase">
                        Weekend destinations
                      </p>
                      <div className="space-y-3">
                        {weekendDestinations.map((d) => (
                          <div
                            key={d.name}
                            className="group flex items-center gap-3.5 rounded-2xl border border-black/5 bg-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.16)]"
                          >
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E3EFE6] text-[#3E7B6B]">
                              <Compass className="size-4.5" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-small font-semibold text-foreground">{d.name}</p>
                              <p className="text-caption text-muted-foreground">{d.note}</p>
                            </div>
                            <span className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-surface-alt px-2.5 py-1 text-caption font-medium text-muted-foreground">
                              <Clock className="size-3" />
                              {d.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardShell>
              </div>

              <div id="dest-travel-tips" data-dest-section="travel-tips" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={7}
                    title="Travel Tips & Budget Guide"
                    description="Everything practical — planned before you land."
                  />
                  <div className="grid gap-4 sm:grid-cols-3">
                    {tips.map((t) => (
                      <div
                        key={t.title}
                        className="rounded-3xl border border-black/5 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.18)]"
                      >
                        <span className="flex size-9 items-center justify-center rounded-xl bg-surface-alt text-muted-foreground">
                          <t.icon className="size-4" />
                        </span>
                        <h4 className="mt-3 text-small font-semibold text-foreground">{t.title}</h4>
                        <p className="mt-1 text-caption text-muted-foreground">{t.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {budgets.map((b) => (
                      <div
                        key={b.label}
                        className="group rounded-3xl border border-black/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.18)]"
                        style={{ backgroundColor: b.pastel }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Wallet className="size-4" style={{ color: b.tone }} />
                            <span className="text-small font-semibold text-foreground">
                              {b.label}
                            </span>
                          </span>
                          <span className="text-caption font-semibold" style={{ color: b.tone }}>
                            {b.perDay}
                          </span>
                        </div>
                        <ul className="mt-3.5 space-y-1.5">
                          {b.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-1.5 text-caption text-muted-foreground"
                            >
                              <Check className="size-3 shrink-0" style={{ color: b.tone }} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardShell>
              </div>

              <div id="dest-gallery" data-dest-section="gallery" className="scroll-mt-32">
                <CardShell>
                  <SectionHeading
                    index={8}
                    title="Gallery"
                    description="A first glimpse of the city."
                  />
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {["/Hero/1.png", "/Hero/2.png", "/Hero/3.png", "/Hero/4.png"].map((src, i) => (
                      <div
                        key={src}
                        className={cn(
                          "group relative h-28 overflow-hidden rounded-2xl sm:h-36",
                          i === 0 && "col-span-2 row-span-2 sm:col-span-2 sm:row-span-2"
                        )}
                      >
                        <img
                          src={src}
                          alt={`Jaipur gallery ${i + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      className="flex h-28 flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-black/10 bg-surface text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-black/[0.03] sm:h-36"
                    >
                      <Camera className="size-5" />
                      <span className="text-caption font-medium">View all 52 photos</span>
                    </button>
                  </div>
                </CardShell>
              </div>

              <div className="flex justify-center pt-2 pb-4">
                <CtaButton>Plan a Trip to Jaipur</CtaButton>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div data-dest-nav className="sticky top-24">
                <div className="rounded-[24px] border border-black/5 bg-white/80 p-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                  <p className="px-3 pb-2.5 pt-1 text-caption font-semibold tracking-wide text-muted-foreground uppercase">
                    On this page
                  </p>
                  <nav className="space-y-0.5">
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollTo(item.id)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-small transition-all duration-300",
                          active === item.id
                            ? "bg-[#111111] font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                            : "text-muted-foreground hover:bg-black/[0.04] hover:text-foreground"
                        )}
                      >
                        <item.icon
                          className={cn(
                            "size-3.5",
                            active === item.id ? "text-white/80" : "text-muted-foreground/70"
                          )}
                        />
                        {item.label}
                        <ChevronRight
                          className={cn(
                            "ml-auto size-3 transition-opacity duration-300",
                            active === item.id ? "opacity-70" : "opacity-0"
                          )}
                        />
                      </button>
                    ))}
                  </nav>
                </div>
                <p className="mt-4 px-3 text-caption text-muted-foreground">
                  Same structure, every destination — so you always know where to look.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DestinationPage
