import { useRef } from "react"
import { ArrowRight, Church, Gem, Landmark, Mountain, MountainSnow, TreePine, UtensilsCrossed, Waves } from "lucide-react"

import { experiences, states } from "@/data/india"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { Cover } from "./cover-art"

const icons = { Mountain, Waves, Landmark, TreePine, Church, MountainSnow, Gem, UtensilsCrossed }

const art = {
  mountains: { scene: "mountain", colors: ["#79A88F", "#5A7A6B"] },
  beaches: { scene: "beach", colors: ["#4AB8C9", "#2E7E96"] },
  heritage: { scene: "heritage", colors: ["#B0713F", "#7A4A2F"] },
  wildlife: { scene: "wild", colors: ["#8FA86B", "#5A7A3E"] },
  spiritual: { scene: "spiritual", colors: ["#8E6BAE", "#6B4A7E"] },
  adventure: { scene: "snow", colors: ["#8E9BB0", "#6B7A93"] },
  luxury: { scene: "island", colors: ["#C9B8D8", "#8E6BAE"] },
  food: { scene: "tea", colors: ["#D97B54", "#B45A3E"] },
}

const lines = {
  mountains: "Ridge lines, high passes and alpine air.",
  beaches: "Sand, surf and slow coastal evenings.",
  heritage: "Forts, palaces and living monuments.",
  wildlife: "Tigers, rhinos and wild frontiers.",
  spiritual: "Temples, monasteries and pilgrim trails.",
  adventure: "Rafting, trekking and open skies.",
  luxury: "Palaces, private stays and five-star calm.",
  food: "Biryani to momos, a meal per state.",
}

export function Experiences({ onPickExperience }) {
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-ee-heading]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
    ).fromTo(
      "[data-ee-card]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, clearProps: "opacity,transform" },
      "-=0.4"
    )
  })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-surface-alt py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-ee-heading className="mx-auto max-w-2xl text-center">
          <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
            Explore by Experience
          </span>
          <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
            Not Everyone Starts With a State
          </h2>
          <p className="mt-5 text-body text-muted-foreground lg:text-body-lg">
            Some travellers chase a feeling first. Pick an experience and we&apos;ll find the states
            that deliver it.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {experiences.map((exp) => {
            const Icon = icons[exp.icon]
            const a = art[exp.key]
            const count = states.filter((s) => s.experiences.includes(exp.key)).length
            return (
              <button
                key={exp.key}
                data-ee-card
                type="button"
                onClick={() => onPickExperience(exp.key)}
                className="group relative overflow-hidden rounded-[28px] text-left ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-28px_rgba(31,27,46,0.35)]"
              >
                <div className="relative aspect-[4/5]">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.07]">
                    <Cover scene={a.scene} colors={a.colors} className="h-full w-full" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141824]/85 via-[#141824]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="grid size-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-foreground">
                      <Icon className="size-4.5" />
                    </span>
                    <h3 className="mt-3 font-heading text-h5 text-white">{exp.label}</h3>
                    <p className="mt-1 line-clamp-2 text-caption text-white/75">{lines[exp.key]}</p>
                    <div className="mt-3.5 flex items-center justify-between">
                      <span className="text-caption font-medium text-white/70">{count} states</span>
                      <ArrowRight className="size-4 text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experiences
