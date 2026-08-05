import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { states } from "@/data/india"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { Cover } from "./cover-art"

export function ExploreRegions() {
  const navigate = useNavigate()
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-er-card]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.05, clearProps: "opacity,transform" }
    )
  })

  return (
    <div ref={sectionRef} className="relative mt-16 sm:mt-20 lg:mt-24">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {states.filter((s) => s.name === "Bihar").map((state) => (
            <button
              key={state.mapKey}
              data-er-card
              type="button"
              onClick={() => navigate(`/state/${encodeURIComponent(state.name)}`)}
              className="group relative overflow-hidden rounded-[28px] bg-[#1E2330] text-left ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_36px_80px_-32px_rgba(31,27,46,0.45)]"
            >
              <div className="relative aspect-[4/3]">
                <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                  <Cover scene={state.scene} colors={state.colors} className="h-full w-full" />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2330]/80 via-[#1E2330]/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2330]/95 via-[#1E2330]/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <div className="flex flex-wrap gap-1.5">
                    {state.chips.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-caption font-medium text-white/85 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-3 font-heading text-h3 text-white">{state.name}</h3>
                  <p className="mt-1 text-caption font-medium text-white/70">
                    {state.capital} · {state.cities.length} {state.cities.length === 1 ? "city" : "cities"}
                  </p>

                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-2.5 line-clamp-2 text-small text-white/80">
                        {state.tagline}
                      </p>
                      <div className="mt-4 translate-y-2 border-t border-white/15 pt-3.5 opacity-0 transition-all duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 text-small font-semibold tracking-wide text-[#F2C079]">
                          Explore
                          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ExploreRegions
