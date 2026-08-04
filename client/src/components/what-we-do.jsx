import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"

import { cn } from "@/lib/utils"
import {
  CultureIllustration,
  FestivalsIllustration,
  FoodIllustration,
  TouristPlacesIllustration,
  TravelEssentialsIllustration,
} from "@/components/illustrations"

const chipColors = ["#D97B54", "#3E7B6B", "#D9A441", "#8E6BAE"]

const cards = [
  {
    title: "Tourist Places",
    description:
      "Discover iconic attractions, hidden gems, scenic viewpoints, museums, forts, temples, beaches, waterfalls, and unforgettable places.",
    illustration: <TouristPlacesIllustration />,
    chips: ["Attractions", "Hidden Gems", "Viewpoints", "Heritage"],
    large: true,
  },
  {
    title: "Famous Food",
    description:
      "Explore authentic local cuisine, famous street food, regional specialties, desserts, and must-try dishes.",
    illustration: <FoodIllustration />,
  },
  {
    title: "Local Culture",
    description:
      "Learn traditions, local history, customs, languages, architecture, and cultural experiences.",
    illustration: <CultureIllustration />,
  },
  {
    title: "Festivals & Events",
    description:
      "Discover the best festivals, celebrations, fairs, and seasonal events worth planning your trip around.",
    illustration: <FestivalsIllustration />,
  },
  {
    title: "Travel Essentials",
    description:
      "Find the best time to visit, transportation, nearby places, travel tips, budget estimates, and itinerary suggestions.",
    illustration: <TravelEssentialsIllustration />,
  },
]

function WorldMap() {
  return (
    <svg
      viewBox="0 0 800 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full text-foreground"
      aria-hidden="true"
    >
      <defs>
        <pattern id="wwd-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="currentColor" />
        </pattern>
      </defs>
      <g stroke="currentColor" strokeOpacity="0.3">
        <path d="M200,0 V400 M400,0 V400 M600,0 V400 M0,100 H800 M0,200 H800 M0,300 H800" strokeWidth="1" />
      </g>
      <g fill="url(#wwd-dots)">
        <path d="M160 38 C168 28 182 30 186 40 C190 52 182 60 172 58 C162 56 156 48 160 38 Z" />
        <path d="M60 95 C55 70 70 45 95 38 C115 33 128 45 135 60 C143 78 138 92 150 105 C162 118 165 135 158 152 C150 170 132 175 118 168 C106 162 108 148 100 138 C90 125 92 112 82 105 C72 99 64 100 60 95 Z" />
        <path d="M118 168 C122 180 120 190 128 200 C133 207 126 210 122 205 C115 196 112 180 118 168 Z" />
        <path d="M148 205 C138 200 130 215 133 235 C136 255 128 270 135 290 C142 310 152 318 163 305 C174 292 172 270 168 248 C165 230 160 210 148 205 Z" />
        <path d="M270 58 C262 44 250 50 252 68 C254 82 248 90 258 98 C268 106 280 98 278 82 C277 70 278 66 270 58 Z" />
        <path d="M258 30 C264 24 272 30 270 40 C268 48 260 46 258 38 C257 34 257 33 258 30 Z" />
        <path d="M268 108 C252 96 240 112 244 135 C247 155 240 170 244 195 C248 220 255 235 255 255 C255 270 268 278 278 270 C288 262 288 245 285 225 C282 205 288 190 292 165 C296 140 282 118 268 108 Z" />
        <path d="M300 240 C304 238 306 248 304 258 C301 268 296 264 298 252 C299 245 300 241 300 240 Z" />
        <path d="M278 82 C276 58 292 40 318 38 C344 36 360 30 380 40 C398 50 404 68 396 84 C388 100 376 92 362 100 C348 108 342 120 330 118 C318 116 312 108 302 104 C292 100 280 96 278 82 Z" />
        <path d="M302 118 C310 118 318 128 314 145 C310 162 300 170 294 158 C289 148 295 132 302 118 Z" />
        <path d="M348 118 C356 112 366 116 364 128 C362 140 354 148 350 138 C347 130 344 126 348 118 Z" />
        <path d="M394 44 C398 41 402 46 400 53 C398 59 393 57 394 44 Z" />
        <path d="M445 235 C432 228 422 245 428 262 C435 280 458 286 472 276 C486 266 484 246 468 238 C458 233 452 238 445 235 Z" />
        <path d="M500 275 C503 273 505 280 502 288 C499 294 495 290 497 283 Z" />
        <path d="M60 380 C150 368 300 365 400 372 C500 380 620 375 740 382 L740 400 L60 400 Z" />
      </g>
    </svg>
  )
}

function Card({ card, index }) {
  return (
    <article
      data-what-card
      className={cn(
        "group relative rounded-[24px] p-px",
        "bg-[linear-gradient(120deg,rgba(217,123,84,0.22),rgba(127,181,162,0.22),rgba(142,107,174,0.22),rgba(127,181,162,0.22),rgba(217,123,84,0.22))]",
        "[background-size:220%_220%] [background-position:0%_50%]",
        "transition-[transform,box-shadow,background-position] duration-500 ease-out",
        "hover:[background-position:100%_50%] hover:-translate-y-1.5",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_30px_-10px_rgba(0,0,0,0.10)]",
        "hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_24px_48px_-16px_rgba(0,0,0,0.16)]",
        card.large && "rounded-[32px] sm:col-span-2 lg:col-span-1 lg:row-span-2"
      )}
    >
      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[23px] bg-white",
          card.large && "rounded-[31px]"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 via-white/30 to-transparent"
        />
        <div className="relative flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
          <div
            className={cn(
              "animate-float-slow motion-reduce:animate-none",
              card.large && "animate-float"
            )}
            style={{ animationDelay: `${index * 0.6}s` }}
          >
            {card.illustration}
          </div>
          <div className="mt-auto pt-5 lg:pt-6">
            <h3 className={cn("font-heading text-h6 text-foreground", card.large && "text-h5")}>
              {card.title}
            </h3>
            <p
              className={cn(
                "mt-2 line-clamp-3 text-small text-muted-foreground lg:text-body",
                card.large && "max-w-md"
              )}
            >
              {card.description}
            </p>
            {card.chips && (
              <ul className="mt-4 flex flex-wrap gap-2 lg:translate-y-1 lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                {card.chips.map((chip, i) => (
                  <li
                    key={chip}
                    style={{ transitionDelay: `${i * 70}ms` }}
                    className="flex items-center gap-1.5 rounded-full border border-black/10 bg-surface px-3 py-1 text-caption font-medium text-muted-foreground"
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: chipColors[i % chipColors.length] }}
                    />
                    {chip}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function WhatWeDo() {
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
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
        "[data-what-heading]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
      ).fromTo(
        "[data-what-card]",
        { y: 24, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          clearProps: "opacity,transform",
        },
        "-=0.35"
      )
    })

    return () => mm.revert()
  }, [revealed])

  return (
    <section
      id="destination"
      ref={sectionRef}
      className="relative overflow-hidden bg-surface-alt py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.04]">
          <WorldMap />
        </div>
        <div
          className="animate-drift motion-reduce:animate-none absolute -top-40 -left-40 size-[42rem] rounded-full bg-[radial-gradient(circle,rgba(233,169,110,0.35),transparent_65%)] blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="animate-drift motion-reduce:animate-none absolute top-1/3 -right-48 size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(127,181,162,0.32),transparent_65%)] blur-3xl"
          style={{ animationDelay: "-2s", animationDirection: "reverse" }}
        />
        <div
          className="animate-drift motion-reduce:animate-none absolute -bottom-56 left-1/3 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(183,154,200,0.28),transparent_65%)] blur-3xl"
          style={{ animationDelay: "-10s" }}
        />
        <div className="absolute -bottom-20 -left-16 size-80 bg-[radial-gradient(circle,rgba(0,0,0,0.10)_1px,transparent_1.5px)] bg-[size:18px_18px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
        <div className="absolute -top-20 -right-14 size-72 bg-[radial-gradient(circle,rgba(0,0,0,0.10)_1px,transparent_1.5px)] bg-[size:18px_18px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-what-heading className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-h1 text-foreground md:text-display-md">
            Everything You Need to Know About a Destination
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
            Search once and discover tourist attractions, local food, culture, festivals, travel
            tips, hidden gems, nearby places, and everything else that makes a destination worth
            visiting.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-fr lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {cards.map((card, index) => (
            <Card key={card.title} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhatWeDo
