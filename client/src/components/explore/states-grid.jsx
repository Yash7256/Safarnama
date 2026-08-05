import { useRef } from "react"
import { ArrowRight, CalendarDays, Landmark, MapPin, SearchX } from "lucide-react"

import { regions, states } from "@/data/india"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { Cover } from "./cover-art"

const chipStyles = {
  Food: { fg: "#B45A3E", bg: "rgba(217,123,84,0.14)", ring: "rgba(217,123,84,0.3)" },
  Heritage: { fg: "#8A6B1E", bg: "rgba(217,164,65,0.14)", ring: "rgba(217,164,65,0.32)" },
  Nature: { fg: "#3E6B4E", bg: "rgba(111,160,138,0.16)", ring: "rgba(111,160,138,0.32)" },
  Wildlife: { fg: "#8A3A28", bg: "rgba(196,87,59,0.14)", ring: "rgba(196,87,59,0.3)" },
  Spiritual: { fg: "#6B4A7E", bg: "rgba(142,107,174,0.15)", ring: "rgba(142,107,174,0.3)" },
  Adventure: { fg: "#3E6B8A", bg: "rgba(127,181,217,0.16)", ring: "rgba(127,181,217,0.34)" },
}

function StateCard({ state, onExplore }) {
  return (
    <article
      data-es-card
      className="group flex flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-28px_rgba(31,27,46,0.3)]"
    >
      <div className="relative overflow-hidden">
        <div className="aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.05]">
          <Cover scene={state.scene} colors={state.colors} className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 backdrop-blur">
          <MapPin className="size-3 text-[#D97B54]" />
          <span className="text-caption font-semibold text-foreground">
            {state.region ? regions.find((r) => r.key === state.region).label : ""}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-heading text-h5 text-white drop-shadow-sm">{state.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 text-small text-muted-foreground">{state.tagline}</p>

        <dl className="mt-4 space-y-2.5 border-t border-black/5 pt-4">
          <div className="flex items-center gap-2.5">
            <Landmark className="size-3.5 shrink-0 text-[#D97B54]" />
            <dt className="sr-only">Famous for</dt>
            <dd className="truncate text-small text-foreground/85">{state.famousFor}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="size-3.5 shrink-0 text-[#D97B54]" />
            <dt className="sr-only">Capital</dt>
            <dd className="truncate text-small text-foreground/85">{state.capital}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <CalendarDays className="size-3.5 shrink-0 text-[#D97B54]" />
            <dt className="sr-only">Best time</dt>
            <dd className="text-small text-foreground/85">{state.bestTime}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {state.chips.map((chip) => {
            const s = chipStyles[chip] || chipStyles.Food
            return (
              <span
                key={chip}
                className="rounded-full px-2.5 py-1 text-caption font-medium"
                style={{ color: s.fg, backgroundColor: s.bg, boxShadow: `inset 0 0 0 1px ${s.ring}` }}
              >
                {chip}
              </span>
            )
          })}
        </div>

        <div className="mt-5 flex-1" />
        <button
          type="button"
          onClick={() => onExplore(state)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-button font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-[#1A1A1A] hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.45)] active:scale-[0.98]"
        >
          Explore {state.name}
          <ArrowRight className="size-4" />
        </button>
      </div>
    </article>
  )
}

export function StatesGrid({ query, region, experience, onClear, onExplore }) {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useSectionReveal(sectionRef, (gsap) => {
    gsap.fromTo(
      "[data-es-heading]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
    )
    gsap.fromTo(
      "[data-es-card]",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, clearProps: "opacity,transform" },
      "-=0.35"
    )
  })

  const q = query.trim().toLowerCase()
  const filtered = states.filter(
    (s) =>
      (!region || s.region === region) &&
      (!experience || s.experiences.includes(experience)) &&
      (!q || [s.name, s.tagline, s.famousFor, s.capital, s.chips.join(" ")].join(" ").toLowerCase().includes(q))
  )
  const hasFilter = q || region || experience
  const regionLabel = region ? regions.find((r) => r.key === region)?.label : ""

  return (
    <section ref={sectionRef} id="states" className="relative scroll-mt-20 overflow-hidden bg-surface-alt py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-es-heading className="mx-auto max-w-2xl text-center">
          <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
            All States & Territories
          </span>
          <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
            The Complete Map of India
          </h2>
          <p className="mt-5 text-body text-muted-foreground lg:text-body-lg">
            Every state and union territory, ready for its close-up. Facts, flavours and the best
            time to visit.
          </p>
        </div>

        {hasFilter && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {q && (
              <span className="rounded-full bg-[#111111] px-3.5 py-1.5 text-caption font-medium text-white">
                “{query.trim()}”
              </span>
            )}
            {regionLabel && (
              <span className="rounded-full bg-[#111111] px-3.5 py-1.5 text-caption font-medium text-white">
                {regionLabel}
              </span>
            )}
            {experience && (
              <span className="rounded-full bg-[#111111] px-3.5 py-1.5 text-caption font-medium text-white">
                {experience}
              </span>
            )}
            <button
              type="button"
              onClick={onClear}
              className="rounded-full border border-black/10 px-3.5 py-1.5 text-caption font-medium text-muted-foreground transition-colors hover:border-[#D97B54]/50 hover:text-foreground"
            >
              Clear filters
            </button>
            <span className="ml-2 text-caption text-muted-foreground">
              {filtered.length} of {states.length} states
            </span>
          </div>
        )}

        {filtered.length > 0 ? (
          <div ref={gridRef} className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
            {filtered.map((s) => (
              <StateCard key={s.mapKey} state={s} onExplore={onExplore} />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center justify-center rounded-[32px] bg-white px-6 py-20 text-center ring-1 ring-black/5">
            <span className="grid size-14 place-items-center rounded-full bg-[#D97B54]/10">
              <SearchX className="size-6 text-[#D97B54]" />
            </span>
            <h3 className="mt-5 font-heading text-h4 text-foreground">No states match your search</h3>
            <p className="mt-2 max-w-md text-small text-muted-foreground">
              Try a different name, region or experience — or clear the filters and browse the whole
              country.
            </p>
            <button
              type="button"
              onClick={onClear}
              className="mt-6 rounded-full bg-[#111111] px-6 py-2.5 text-button font-semibold text-white transition-all duration-300 hover:bg-[#1A1A1A]"
            >
              Show all states
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default StatesGrid
