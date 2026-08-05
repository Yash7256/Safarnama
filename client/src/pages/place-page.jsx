import { useRef } from "react"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  History,
  Hotel,
  Landmark,
  Lightbulb,
  MapPin,
  Ticket,
  Wallet,
} from "lucide-react"
import { Link, useParams } from "react-router-dom"

import { states } from "@/data/india"
import { getPlaceData } from "@/data/cities"
import { useSectionReveal } from "@/lib/use-section-reveal"
import { Cover } from "@/components/explore/cover-art"
import Footer from "@/components/footer"

function FactCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FBE8DC] text-[#D97B54]">
        <Icon className="size-4.5" />
      </span>
      <div className="min-w-0">
        <p className="text-caption text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-small font-semibold text-foreground">{value}</p>
      </div>
    </div>
  )
}

function PlacePage() {
  const { name, city, place } = useParams()
  const state = states.find((s) => s.name === decodeURIComponent(name || ""))
  const cityName = decodeURIComponent(city || "")
  const placeName = decodeURIComponent(place || "")
  const detail = getPlaceData(placeName, state?.name || "Bihar")
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-pp-hero]",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" }
    ).fromTo(
      "[data-pp-block]",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, clearProps: "opacity,transform" },
      "-=0.45"
    )
  })

  if (!state) {
    return (
      <>
        <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-heading text-h3 text-foreground">Place not found</p>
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

  const backToCity = `/state/${encodeURIComponent(state.name)}/${encodeURIComponent(cityName)}`
  const gallery = ["/Hero/1.png", "/Hero/2.png", "/Hero/3.png", "/Hero/4.png"]

  return (
    <>
      <main>
        <section ref={sectionRef} className="relative overflow-hidden bg-surface pt-20 sm:pt-24 lg:pt-28">
          <div className="relative mx-auto max-w-[88rem] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
            <Link
              to={backToCity}
              className="inline-flex items-center gap-1.5 text-caption font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back to {cityName}, {state.name}
            </Link>

            <div data-pp-hero className="relative mt-6 overflow-hidden rounded-[32px] shadow-[0_30px_80px_-32px_rgba(31,27,46,0.35)]">
              <div className="absolute inset-0 scale-105">
                <Cover scene={state.scene} colors={state.colors} className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E2330]/90 via-[#1E2330]/30 to-[#1E2330]/10" />
              <div className="relative px-6 pt-40 pb-7 sm:px-10 sm:pt-56 sm:pb-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-caption font-medium text-white backdrop-blur">
                    {state.name}
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-caption font-medium text-white backdrop-blur">
                    {cityName}
                  </span>
                </div>
                <h1 className="mt-4 max-w-3xl font-heading text-display-md text-white md:text-display-lg">
                  {placeName}
                </h1>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {[
                    { Icon: CalendarDays, text: `Best: ${detail.bestTime}` },
                    { Icon: Clock, text: detail.timing },
                    { Icon: Ticket, text: detail.entryFee },
                  ].map((chip) => (
                    <span
                      key={chip.text}
                      className="flex items-center gap-1.5 text-caption font-medium text-white/85"
                    >
                      <chip.Icon className="size-3.5 text-[#F2C079]" />
                      {chip.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-surface pb-20 sm:pb-24 lg:pb-28">
          <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div data-pp-block className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <FactCard icon={CalendarDays} label="Best time to visit" value={detail.bestTime} />
              <FactCard icon={Clock} label="Opening hours" value={detail.timing} />
              <FactCard icon={Ticket} label="Entry fee" value={detail.entryFee} />
              <FactCard icon={Wallet} label="Time needed" value={detail.timeNeeded} />
              <FactCard icon={MapPin} label="How to reach" value={detail.howToReach} />
              <div className="flex items-start gap-3 rounded-2xl border border-black/5 bg-[#1E2330] p-4 text-white shadow-[0_16px_40px_-16px_rgba(31,27,46,0.45)]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F2C079]">
                  <Landmark className="size-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-caption text-white/60">Type</p>
                  <p className="mt-0.5 text-small font-semibold">Tourist Place · {state.name}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-surface py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
              <div data-pp-block>
                <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
                  <History className="size-4" />
                  The Story
                </span>
                <h2 className="mt-3 font-heading text-h1 text-foreground md:text-display-md">
                  History of {placeName}
                </h2>
                <div className="mt-6 space-y-5">
                  {detail.history.map((para, i) => (
                    <p key={i} className="text-body text-muted-foreground lg:text-body-lg">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div data-pp-block>
                <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
                  <Lightbulb className="size-4" />
                  Good to Know
                </span>
                <h2 className="mt-3 font-heading text-h1 text-foreground md:text-display-md">
                  Travel Tips
                </h2>
                <ul className="mt-6 space-y-3">
                  {detail.tips.map((tip, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                    >
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#FBE8DC] text-caption font-bold text-[#D97B54]">
                        {i + 1}
                      </span>
                      <p className="text-small text-foreground/80">{tip}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-surface py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div data-pp-block className="mx-auto max-w-2xl text-center">
              <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
                Gallery
              </span>
              <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
                A First Glimpse
              </h2>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {gallery.map((src, i) => (
                <div
                  key={src + i}
                  className={cnGallery(i)}
                >
                  <img
                    src={src}
                    alt={`${placeName} ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative bg-surface pb-24 sm:pb-28 lg:pb-36">
          <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
            <div data-pp-block className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
                <Hotel className="size-4" />
                Stay Near {placeName}
              </span>
              <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">
                Hotels Nearby
              </h2>
              <p className="mt-5 text-body text-muted-foreground lg:text-body-lg">
                Handpicked stays within easy reach of the site.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
              {detail.hotels.map((hotel, i) => (
                <div
                  key={hotel.name}
                  className="group rounded-[24px] border border-black/5 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(31,27,46,0.3)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-caption text-muted-foreground/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#FBE8DC] text-[#D97B54]">
                      <Hotel className="size-4" />
                    </span>
                  </div>
                  <h4 className="mt-4 font-heading text-h6 text-foreground">{hotel.name}</h4>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
                      <MapPin className="size-3 text-[#D97B54]" />
                      {hotel.distance} away
                    </span>
                    <span className="flex items-center gap-1.5 text-caption font-semibold text-foreground/70">
                      <Wallet className="size-3 text-[#D97B54]" />
                      {hotel.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div data-pp-block className="mt-14 flex justify-center">
              <Link
                to={backToCity}
                className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-button font-semibold text-white shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-[0_18px_44px_-14px_rgba(0,0,0,0.55)]"
              >
                Explore More in {cityName}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function cnGallery(i) {
  return `group relative h-40 overflow-hidden rounded-2xl sm:h-52 lg:h-60 ${i === 0 ? "col-span-2" : ""} ${i === 3 ? "col-span-2" : ""}`
}

export default PlacePage
