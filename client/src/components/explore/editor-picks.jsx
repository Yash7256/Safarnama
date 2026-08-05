import { useRef } from "react"
import { ArrowRight } from "lucide-react"

import { states } from "@/data/india"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { cn } from "@/lib/utils"
import { Cover } from "./cover-art"

function PickCard({ state, index, large, onPick }) {
  return (
    <button
      type="button"
      data-ep-card
      onClick={() => onPick(state)}
      className={cn(
        "group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[28px] text-left ring-1 ring-black/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_36px_80px_-30px_rgba(31,27,46,0.45)]",
        large && "lg:min-h-0"
      )}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
        <Cover scene={state.scene} colors={state.colors} className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#141824]/90 via-[#141824]/30 to-transparent" />
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-t from-[#141824]/60 to-transparent" />

      <div className={cn("relative p-6 sm:p-8", large && "sm:p-10")}>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white/15 px-3 py-1 text-caption font-semibold text-white backdrop-blur-sm">
            Editor&apos;s Pick · {String(index).padStart(2, "0")}
          </span>
          <span className="hidden h-px w-10 bg-white/30 sm:block" />
        </div>
        <h3 className={cn("mt-3 font-heading text-white", large ? "text-h3 md:text-display-md" : "text-h4")}>
          {state.name}
        </h3>
        <p className="mt-2 line-clamp-2 max-w-md text-small text-white/80">{state.pickLine}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-button font-semibold text-foreground transition-all duration-300 group-hover:gap-3 group-hover:bg-white group-hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)]">
          Explore
          <ArrowRight className="size-4" />
        </span>
      </div>
    </button>
  )
}

export function EditorPicks({ onPick }) {
  const sectionRef = useRef(null)
  const featured = states.filter((s) => s.featured)
  const [first, ...rest] = featured

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-ep-heading]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
    ).fromTo(
      "[data-ep-card]",
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, clearProps: "opacity,transform" },
      "-=0.4"
    )
  })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-ep-heading className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
              Editor&apos;s Picks
            </span>
            <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
              Six States We Can&apos;t Stop Talking About
            </h2>
          </div>
          <p className="max-w-sm text-small text-muted-foreground">
            Not every state is equal in a traveller&apos;s heart. These six earned their cover
            stories.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-6 lg:grid-rows-3 lg:gap-6">
          <div className="lg:col-span-4 lg:row-span-2">
            <PickCard state={first} index={1} large onPick={onPick} />
          </div>
          <div className="lg:col-span-2 lg:row-span-1">
            <PickCard state={rest[0]} index={2} onPick={onPick} />
          </div>
          <div className="lg:col-span-2 lg:row-span-1">
            <PickCard state={rest[1]} index={3} onPick={onPick} />
          </div>
          {rest.slice(2).map((s, i) => (
            <div key={s.mapKey} className="lg:col-span-2 lg:row-span-1">
              <PickCard state={s} index={i + 4} onPick={onPick} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EditorPicks
