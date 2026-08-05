import { useRef } from "react"
import { ArrowLeft, ArrowRight, CalendarDays, Landmark, MapPin, Sparkles } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router-dom"

import { states } from "@/data/india"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { Cover } from "@/components/explore/cover-art"
import Footer from "@/components/footer"

function StatePage() {
  const { name } = useParams()
  const navigate = useNavigate()
  const state = states.find((s) => s.name === decodeURIComponent(name || ""))
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-sp-heading]",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" }
    ).fromTo(
      "[data-sp-meta]",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, clearProps: "opacity,transform" },
      "-=0.45"
    )
  })

  if (!state) {
    return (
      <>
        <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-heading text-h3 text-foreground">State not found</p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-small font-semibold text-[#D97B54]"
          >
            <ArrowLeft className="size-4" />
            Back to Explore India
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <main>
        <section ref={sectionRef} className="relative overflow-hidden bg-surface pt-20 sm:pt-24 lg:pt-28">
          <div aria-hidden="true" className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_25%,rgba(233,169,110,0.1),transparent_55%),radial-gradient(ellipse_at_80%_65%,rgba(127,181,162,0.12),transparent_55%)]" />
          </div>

          <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl pb-14 pt-8 text-center sm:pt-10 lg:pb-20">
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-caption font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                Back to Explore India
              </Link>

              <div data-sp-heading>
                <h1 className="mt-6 font-heading text-display-lg text-foreground md:text-display-xl">
                  {state.name}
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
                  {state.tagline}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {state.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-caption font-medium text-foreground/85 backdrop-blur"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                {[
                  { icon: MapPin, label: "Capital", value: state.capital },
                  { icon: CalendarDays, label: "Best time", value: state.bestTime },
                  { icon: Landmark, label: "Famous for", value: state.famousFor },
                  { icon: Sparkles, label: "Cities", value: String(state.cities.length) },
                ].map((m) => (
                  <div key={m.label} data-sp-meta className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-white text-[#D97B54] shadow-[0_8px_20px_-8px_rgba(31,27,46,0.25)] ring-1 ring-black/5">
                      <m.icon className="size-4" />
                    </span>
                    <div className="text-left">
                      <div className="text-caption text-muted-foreground">{m.label}</div>
                      <div className="max-w-44 text-small font-semibold text-foreground">{m.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        </section>

        <section className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
                Cities & Towns
              </span>
              <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
                Cities of {state.name}
              </h2>
              <p className="mt-5 text-body text-muted-foreground lg:text-body-lg">
                {state.cities.length} cities and towns, each with its own story waiting to be
                discovered.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {state.cities.map((city, i) => {
                const isCapital = city === state.capital
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() =>
                      navigate(
                        `/state/${encodeURIComponent(state.name)}/${encodeURIComponent(city)}`
                      )
                    }
                    className="group relative overflow-hidden rounded-[28px] text-left transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_36px_80px_-32px_rgba(31,27,46,0.35)]"
                  >
                    <div className="relative aspect-[16/9]">
                      <div className="absolute inset-0">
                        <Cover scene={state.scene} colors={state.colors} className="h-full w-full" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E2330]/85 via-[#1E2330]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                        <span className="font-mono text-caption text-white/60">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-1.5 font-heading text-h4 text-white">{city}</h3>
                        {isCapital && (
                          <span className="mt-2 inline-flex rounded-full bg-[#D97B54]/90 px-2.5 py-1 text-caption font-semibold text-white">
                            Capital
                          </span>
                        )}
                        <div className="mt-4 translate-y-2 opacity-0 transition-all duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
                          <span className="inline-flex items-center gap-1.5 text-small font-semibold tracking-wide text-[#F2C079]">
                            Explore {city}
                            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default StatePage
