import { useEffect, useRef, useState } from "react"
import { ArrowRight, MapPin } from "lucide-react"

import mapData from "@/data/india-map.json"
import { states } from "@/data/india"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { Cover } from "./cover-art"

const BASE = "#E7E0D2"
const LINE = "#FFFFFF"

export function InteractiveMap({ onPickState = () => {} }) {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const cardRef = useRef(null)
  const lastMouse = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [selected, setSelected] = useState(null)

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-em-heading]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
    ).fromTo(
      "[data-em-map]",
      { y: 24, opacity: 0, scale: 0.985 },
      { y: 0, opacity: 1, scale: 1, duration: 0.9, clearProps: "opacity,transform" },
      "-=0.4"
    )
  })

  const moveCard = (e) => {
    const frame = frameRef.current
    const card = cardRef.current
    if (!frame || !card) return
    lastMouse.current = { x: e.clientX, y: e.clientY }
    const rect = frame.getBoundingClientRect()
    const cw = card.offsetWidth
    const ch = card.offsetHeight
    let x = e.clientX - rect.left + 18
    let y = e.clientY - rect.top + 18
    if (x + cw > rect.width - 8) x = e.clientX - rect.left - cw - 18
    if (y + ch > rect.height - 8) y = e.clientY - rect.top - ch - 18
    x = Math.max(8, Math.min(x, rect.width - cw - 8))
    y = Math.max(8, Math.min(y, rect.height - ch - 8))
    card.style.transform = `translate(${x}px, ${y}px)`
  }

  useEffect(() => {
    const card = cardRef.current
    if (!card || !lastMouse.current) return
    moveCard({ clientX: lastMouse.current.x, clientY: lastMouse.current.y })
  }, [hovered, selected])

  const entry = hovered || selected
  const entryState = entry ? states.find((s) => s.mapKey === entry) : null

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-surface-alt py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-em-heading className="mx-auto max-w-2xl text-center">
          <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
            The Map
          </span>
          <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
            Find Your State on the Map
          </h2>
          <p className="mt-5 text-body text-muted-foreground lg:text-body-lg">
            Hover any state to peek at its story — then click to dive into everything it offers.
          </p>
        </div>

        <div
          data-em-map
          ref={frameRef}
          className="relative mx-auto mt-12 max-w-4xl"
          onMouseMove={moveCard}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="relative overflow-hidden rounded-[32px] bg-white p-4 shadow-[0_30px_80px_-32px_rgba(31,27,46,0.28)] ring-1 ring-black/5 sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(233,169,110,0.08),transparent_60%)]" />
            <svg viewBox="0 0 1000 920" className="relative block h-auto w-full" role="img" aria-label="Interactive map of India's states">
              {states.map((s) => {
                const paths = mapData[s.mapKey] || []
                const isHovered = hovered === s.mapKey
                const isSelected = selected === s.mapKey
                const fill = isHovered || isSelected ? s.colors[0] : BASE
                const op = isHovered ? 0.82 : isSelected ? 0.95 : 1
                return (
                  <g
                    key={s.mapKey}
                    className="cursor-pointer transition-opacity duration-300"
                    style={{ opacity: hovered && !isHovered ? 0.45 : 1 }}
                    onMouseEnter={(e) => {
                      setHovered(s.mapKey)
                      moveCard(e)
                    }}
                    onClick={() => {
                      setSelected(s.mapKey)
                      onPickState(s.name)
                    }}
                  >
                    {paths.map((d, i) => (
                      <path
                        key={i}
                        d={d}
                        fill={fill}
                        fillOpacity={op}
                        stroke={LINE}
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                        style={{ transition: "fill 0.35s ease, fill-opacity 0.35s ease" }}
                      />
                    ))}
                  </g>
                )
              })}
            </svg>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 px-2 pb-1">
              <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
                <MapPin className="size-3.5 text-[#D97B54]" />
                {states.length} states & UTs · click to explore
              </span>
              {selected && (
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-caption font-medium text-[#D97B54] underline-offset-4 hover:underline"
                >
                  Clear selection
                </button>
              )}
            </div>
          </div>

          {entry && entryState && (
            <div
              ref={cardRef}
              className="pointer-events-none absolute left-0 top-0 z-20 w-60 overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-16px_rgba(31,27,46,0.35)] ring-1 ring-black/10"
              style={{ transform: "translate(0px, 0px)" }}
            >
              <div className="relative aspect-[4/3]">
                <Cover scene={entryState.scene} colors={entryState.colors} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-caption font-semibold text-foreground backdrop-blur">
                  {entryState.name}
                </span>
              </div>
              <div className="p-3.5">
                <p className="line-clamp-2 text-caption text-muted-foreground">{entryState.tagline}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-caption font-medium text-foreground/70">
                    {entryState.cities.length} cities
                  </span>
                  <span className="inline-flex items-center gap-1 text-caption font-semibold text-[#D97B54]">
                    Explore
                    <ArrowRight className="size-3" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default InteractiveMap
