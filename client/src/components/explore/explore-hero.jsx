import { useRef, useState } from "react"
import { ArrowRight, MapPin, Mountain, Sparkles } from "lucide-react"

import mapData from "@/data/india-map.json"
import { useSectionReveal } from "@/lib/use-section-reveal"

const popular = ["Rajasthan", "Kerala", "Goa", "Uttarakhand", "Meghalaya", "Ladakh"]

function IndiaSilhouette({ className }) {
  const paths = []
  for (const list of Object.values(mapData)) {
    for (const d of list) paths.push(d)
  }
  return (
    <svg viewBox="0 0 1000 920" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <g fill="currentColor">
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  )
}

export function ExploreHero({ onSearch = () => {}, children }) {
  const sectionRef = useRef(null)
  const [query, setQuery] = useState("")

  const submit = (value) => {
    onSearch(value)
  }

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-ek-heading]",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" }
    )
      .fromTo(
        "[data-ek-search]",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" },
        "-=0.45"
      )
      .fromTo(
        "[data-ek-chips]",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, clearProps: "opacity,transform" },
        "-=0.4"
      )
  })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-surface pt-20 sm:pt-24 lg:pt-28">
      <div aria-hidden="true" className="absolute inset-0">
        <IndiaSilhouette className="absolute right-[-12%] top-[-6%] h-[120%] w-auto text-[#2E3650] opacity-[0.05] lg:right-[-6%]" />
        <IndiaSilhouette className="absolute right-[-4%] top-[-2%] h-[104%] w-auto text-[#D97B54] opacity-[0.04] lg:right-[2%]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_30%,rgba(233,169,110,0.1),transparent_55%),radial-gradient(ellipse_at_78%_62%,rgba(127,181,162,0.12),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl pb-16 pt-10 text-center sm:pt-14 lg:pb-24 lg:pt-16">
          <div data-ek-heading>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-caption font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="size-3.5 text-[#D97B54]" />
              India · 36 States & Union Territories
            </span>
            <h1 className="mt-6 font-heading text-display-lg text-foreground md:text-display-xl">
              Explore Every State.
              <br />
              Discover Every Story.
            </h1>
          </div>

          <form
            data-ek-search
            className="mx-auto mt-10 max-w-2xl"
            onSubmit={(e) => {
              e.preventDefault()
              submit(query)
            }}
          >
            <div className="flex items-center gap-2 rounded-full bg-white p-2 pl-5 shadow-[0_10px_40px_-12px_rgba(31,27,46,0.14)] ring-1 ring-black/5 transition-all duration-500 hover:ring-[#D97B54]/35 hover:shadow-[0_14px_50px_-12px_rgba(217,123,84,0.25),0_10px_40px_-12px_rgba(31,27,46,0.16)] focus-within:ring-[#D97B54]/40">
              <MapPin className="size-5 shrink-0 text-foreground/35" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a state..."
                aria-label="Search a state"
                className="w-full min-w-0 flex-1 bg-transparent py-3 text-input text-foreground outline-none placeholder:text-foreground/35"
              />
              <button
                type="submit"
                aria-label="Search"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-[#111111] text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#1A1A1A] active:scale-95"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          </form>

          <div data-ek-chips className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-caption text-muted-foreground/70">Popular:</span>
            {popular.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setQuery(name)
                  submit(name)
                }}
                className="rounded-full border border-black/10 bg-white/80 px-4 py-1.5 text-caption font-medium text-foreground/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97B54]/50 hover:bg-white hover:text-foreground hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.2)]"
              >
                {name}
              </button>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 sm:gap-12">
            {[
              { icon: MapPin, value: "36", label: "States & UTs" },
              { icon: Mountain, value: "6", label: "Regions" },
              { icon: Sparkles, value: "8", label: "Experiences" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <s.icon className="size-4 text-[#D97B54]" />
                <div className="text-left">
                  <div className="font-heading text-h4 text-foreground">{s.value}</div>
                  <div className="text-caption text-muted-foreground">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {children}
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
    </section>
  )
}

export default ExploreHero