import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"

import { cn } from "@/lib/utils"

const cards = [
  { img: "/Hero/1.png", alt: "Travel like a local", className: "col-span-2 row-span-2 min-h-64" },
  { img: "/Hero/2.png", alt: "Through its food", className: "min-h-44" },
  { img: "/Hero/3.png", alt: "Through its culture", className: "min-h-44" },
  { img: "/Hero/4.png", alt: "Beyond the guidebooks", className: "col-span-2 min-h-44" },
]

const marqueeItems = ["Local Attractions", "Foods", "Festivals"]

function BentoGrid({ onHoverChange }) {
  const gridRef = useRef(null)
  const [hovered, setHovered] = useState(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(gridRef)

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-bento-card]",
        { y: 32, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.1,
          clearProps: "opacity,transform",
        }
      )
    })

    return () => mm.revert()
  }, [])

  const handleEnter = (index) => {
    setHovered(index)
    onHoverChange?.(true)
  }

  const handleLeave = () => {
    setHovered(null)
    onHoverChange?.(false)
  }

  return (
    <div
      ref={gridRef}
      className="grid h-full grid-cols-2 gap-4 lg:grid-cols-4"
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={handleLeave}
    >
      {cards.map((card, index) => (
        <div
          key={card.img}
          data-bento-card
          onMouseEnter={() => handleEnter(index)}
          className={cn(
            "relative overflow-hidden rounded-lg border border-border transition-all duration-500",
            card.className,
            hovered === index && "scale-[1.02]",
            hovered !== null && hovered !== index && "blur-sm opacity-70"
          )}
        >
          <img
            src={card.img}
            alt={card.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ))}

      <div
        data-bento-card
        className={cn(
          "relative col-span-2 overflow-hidden rounded-lg border border-border bg-surface-alt py-5 transition-all duration-500 lg:col-span-4",
          "mask-x-from-5% mask-x-to-95%",
          hovered !== null && "blur-sm opacity-70"
        )}
      >
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-12 pr-12"
              aria-hidden={copy === 1}
            >
              {marqueeItems.map((item) => (
                <span key={item} className="flex items-center gap-12 whitespace-nowrap">
                  <span className="font-heading text-h4 text-foreground">{item}</span>
                  <span
                    className="size-2 shrink-0 rotate-45 bg-foreground"
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BentoGrid