import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CtaButton } from "@/components/ui/cta-button"
import Typewriter from "@/components/typewriter"

const BentoGrid = lazy(() => import("@/components/bento-grid"))

const typedLines = [
  "Like a Local",
  "Through Its Food",
  "Through Its Culture",
  "Beyond the Guidebooks",
]

function BentoGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-hidden="true">
      <div className="col-span-2 row-span-2 min-h-64 animate-pulse rounded-lg border border-border bg-surface-alt" />
      <div className="min-h-44 animate-pulse rounded-lg border border-border bg-surface-alt" />
      <div className="min-h-44 animate-pulse rounded-lg border border-border bg-surface-alt" />
      <div className="col-span-2 min-h-44 animate-pulse rounded-lg border border-border bg-surface-alt" />
      <div className="col-span-2 h-16 animate-pulse rounded-lg border border-border bg-surface-alt lg:col-span-4" />
    </div>
  )
}

function Hero({ onBentoHover }) {
  const sectionRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const handleBentoHover = (value) => {
    setHovered(value)
    onBentoHover?.(value)
  }

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.fromTo(
        "[data-hero-title]",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, clearProps: "opacity,transform" }
      )
        .fromTo(
          "[data-hero-type]",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" },
          "-=0.5"
        )
        .fromTo(
          "[data-hero-cta]",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            clearProps: "opacity,transform",
          },
          "-=0.4"
        )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 text-left sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24"
    >
      <div
        className={cn(
          "transition-all duration-500",
          hovered && "blur-sm opacity-60"
        )}
      >
        <h1
          data-hero-title
          className="font-heading text-display-xl text-foreground"
        >
          Discover Every Destination,
        </h1>
        <Typewriter
          data-hero-type
          lines={typedLines}
          delay={600}
          className="mt-6 min-h-16 font-heading text-h4 text-foreground"
        />
        <div className="mt-10 flex flex-wrap items-center justify-start gap-3">
          <CtaButton data-hero-cta>Explore Destinations</CtaButton>
          <Button data-hero-cta variant="outline">
            Plan a Trip
          </Button>
        </div>
      </div>

      <Suspense fallback={<BentoGridSkeleton />}>
        <BentoGrid onHoverChange={handleBentoHover} />
      </Suspense>
    </section>
  )
}

export default Hero