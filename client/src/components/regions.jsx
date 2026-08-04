import { useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

const regions = [
  {
    title: "Himalayan Escapes",
    desc: "Snow peaks, mountain villages and trekking trails in the high north.",
    img: "/Hero/1.png",
    ratio: "aspect-[3/4]",
  },
  {
    title: "Coastal Retreats",
    desc: "Long beaches, fishing towns and the calm of the Arabian Sea.",
    img: "/Hero/2.png",
    ratio: "aspect-[4/3]",
  },
  {
    title: "Desert Landscapes",
    desc: "Golden dunes, fort cities and nights under open skies.",
    img: "/Hero/4.png",
    ratio: "aspect-square",
  },
  {
    title: "Forest & Wildlife",
    desc: "Tiger reserves, sanctuaries and dense green canopies.",
    scene: "forest",
    ratio: "aspect-[3/4]",
  },
  {
    title: "Heritage Cities",
    desc: "Palaces, bazaars and cities that read like history books.",
    img: "/Hero/3.png",
    ratio: "aspect-[4/3]",
  },
  {
    title: "Spiritual Destinations",
    desc: "Temples, monasteries and pilgrim trails across the land.",
    scene: "spiritual",
    ratio: "aspect-square",
  },
  {
    title: "Regional Cuisine",
    desc: "Thalis, street food and recipes passed down generations.",
    scene: "cuisine",
    ratio: "aspect-[3/4]",
  },
  {
    title: "Local Festivals",
    desc: "Lights, colors and celebrations in every season.",
    scene: "festivals",
    ratio: "aspect-square",
  },
  {
    title: "Scenic Journeys",
    desc: "Toy trains, mountain roads and routes worth the ride.",
    scene: "journey",
    ratio: "aspect-[4/3]",
  },
  {
    title: "Hidden Villages",
    desc: "Off-map hamlets where traditions still shape daily life.",
    scene: "village",
    ratio: "aspect-[3/4]",
  },
]

function Scene({ kind }) {
  const common = { viewBox: "0 0 300 300", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full" }

  if (kind === "forest") {
    return (
      <svg {...common} aria-hidden="true">
        <defs>
          <linearGradient id="rf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8F0E3" />
            <stop offset="100%" stopColor="#F6F2E4" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#rf-sky)" />
        <circle cx="248" cy="80" r="22" fill="#F2C079" />
        <circle cx="248" cy="80" r="40" fill="#F2C079" opacity="0.3" />
        <path d="M0,210 C60,180 120,190 180,170 C240,150 270,160 300,145 L300,300 L0,300 Z" fill="#C9DED5" />
        <path d="M0,240 C70,215 140,225 210,205 C260,190 285,200 300,190 L300,300 L0,300 Z" fill="#A9C9C0" />
        <path d="M150,112 v88" stroke="#7FB5D9" strokeWidth="5" strokeLinecap="round" />
        <path d="M150,118 q5,8 0,14 M150,150 q5,8 0,14" stroke="#A9CBE7" strokeWidth="3" strokeLinecap="round" fill="none" />
        <ellipse cx="150" cy="212" rx="46" ry="12" fill="#7FB5D9" opacity="0.8" />
        <path d="M66,300 v-120" stroke="#5A6B4A" strokeWidth="14" strokeLinecap="round" />
        <circle cx="66" cy="128" r="52" fill="#6FA08A" />
        <circle cx="96" cy="96" r="40" fill="#7FB5A2" />
        <circle cx="38" cy="100" r="34" fill="#8FBBAE" />
        <path d="M220,300 v-90" stroke="#5A6B4A" strokeWidth="10" strokeLinecap="round" />
        <circle cx="220" cy="166" r="36" fill="#6FA08A" />
        <circle cx="246" cy="136" r="28" fill="#8FBBAE" />
        <path d="M0,278 h300" stroke="#C2D6B8" strokeWidth="3" strokeLinecap="round" />
        <path d="M30,30 q5,-4 10,0 M240,24 q4,-3 8,0" stroke="#5A6B4A" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  }
  if (kind === "spiritual") {
    return (
      <svg {...common} aria-hidden="true">
        <defs>
          <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6B5B95" />
            <stop offset="100%" stopColor="#4A3B6B" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#rs-sky)" />
        <circle cx="80" cy="70" r="30" fill="#F2E3C7" opacity="0.9" />
        <circle cx="80" cy="70" r="46" fill="#F2E3C7" opacity="0.2" />
        <circle cx="222" cy="52" r="1.8" fill="#FFFFFF" opacity="0.7" />
        <circle cx="248" cy="86" r="1.8" fill="#FFFFFF" opacity="0.5" />
        <circle cx="190" cy="38" r="1.8" fill="#FFFFFF" opacity="0.6" />
        <path d="M120,240 v-40 h8 v-22 h6 v-10 l8,-10 l8,10 v10 h6 v22 h8 v40 z" fill="#E8B4C8" />
        <path d="M142,158 l8,-12 l8,12 z" fill="#F2E3C7" />
        <circle cx="150" cy="142" r="4" fill="#D9A441" />
        <rect x="112" y="240" width="76" height="14" rx="3" fill="#B79AC8" />
        <path d="M40,300 v-52" stroke="#3E3A44" strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="226" r="7" fill="#F2C079" />
        <path d="M260,300 v-44" stroke="#3E3A44" strokeWidth="4" strokeLinecap="round" />
        <circle cx="260" cy="234" r="7" fill="#F2C079" />
        <path d="M0,268 q75,-12 150,0 q75,12 150,0 v32 h-300 z" fill="#2E3650" />
        <path d="M130,268 l8,12 h-16 z M150,268 l8,12 h-16 z M170,268 l8,12 h-16 z" fill="#F2C079" />
        <path d="M60,258 q8,-10 16,0 q-8,-10 -16,0 z M230,254 q8,-10 16,0 q-8,-10 -16,0 z" fill="#F2C079" opacity="0.8" />
      </svg>
    )
  }
  if (kind === "cuisine") {
    return (
      <svg {...common} aria-hidden="true">
        <defs>
          <radialGradient id="rc-bg" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#FDF1E3" />
            <stop offset="100%" stopColor="#FBF3DC" />
          </radialGradient>
        </defs>
        <rect width="300" height="300" fill="url(#rc-bg)" />
        <circle cx="150" cy="168" r="100" fill="#F6EDDB" />
        <circle cx="150" cy="168" r="84" fill="#FAF6EC" stroke="#E0CFAE" strokeWidth="2" />
        <circle cx="118" cy="156" r="27" fill="#E9B949" />
        <circle cx="118" cy="156" r="15" fill="#F0C97A" />
        <circle cx="186" cy="172" r="30" fill="#C4573B" />
        <circle cx="186" cy="168" r="14" fill="#D9644C" />
        <ellipse cx="150" cy="128" rx="24" ry="12" fill="#FAFAF7" />
        <circle cx="150" cy="216" r="15" fill="#6FA08A" />
        <circle cx="150" cy="213" r="7" fill="#8FBBAE" />
        <ellipse cx="52" cy="78" rx="24" ry="11" fill="#F6D9A8" transform="rotate(-16 52 78)" />
        <path d="M126,72 q6,-9 0,-18 M152,70 q6,-9 0,-18" stroke="#D9A441" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M232,96 q12,3 11,17 q-1,11 -12,9 q-9,-4 -5,-15 q1,-8 6,-11 z" fill="#C4573B" />
        <path d="M62,180 q-18,-9 -12,-24 q5,-13 21,-8 q-4,17 -9,32 z" fill="#7FB5A2" />
        <circle cx="196" cy="86" r="3" fill="#B0713F" />
        <circle cx="106" cy="92" r="3" fill="#B0713F" />
        <circle cx="150" cy="252" r="3" fill="#D97B54" />
        <path d="M262,150 l0,10 M257,155 l10,0" stroke="#D9A441" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M38,238 l0,9 M33.5,242.5 l9,0" stroke="#E8876E" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }
  if (kind === "festivals") {
    return (
      <svg {...common} aria-hidden="true">
        <defs>
          <linearGradient id="rv-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3D3A6E" />
            <stop offset="100%" stopColor="#8E6BAE" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#rv-sky)" />
        <circle cx="52" cy="44" r="1.6" fill="#FFFFFF" opacity="0.7" />
        <circle cx="120" cy="30" r="1.6" fill="#FFFFFF" opacity="0.5" />
        <circle cx="248" cy="40" r="1.6" fill="#FFFFFF" opacity="0.6" />
        <path d="M20,56 q65,20 130,10 q65,-10 130,14" stroke="#F4E3C7" strokeOpacity="0.5" strokeWidth="2" fill="none" />
        {[
          { x: 52, y: 62, c: "#E8876E" },
          { x: 112, y: 66, c: "#F2C079" },
          { x: 170, y: 62, c: "#D99BC0" },
          { x: 228, y: 70, c: "#E8B4C8" },
        ].map((l) => (
          <g key={l.x}>
            <circle cx={l.x} cy={l.y + 8} r="13" fill={l.c} opacity="0.35" />
            <rect x={l.x - 6} y={l.y + 4} width="12" height="16" rx="5" fill={l.c} />
            <path d={`M${l.x},${l.y + 20} v4`} stroke={l.c} strokeWidth="2" />
            <circle cx={l.x} cy={l.y + 27} r="2" fill="#F4E3C7" />
          </g>
        ))}
        <g strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="70" y1="130" x2={70 + 18 * Math.cos((a * Math.PI) / 180)} y2={130 + 18 * Math.sin((a * Math.PI) / 180)} stroke="#F2C079" strokeWidth="2.5" />
          ))}
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1="230" y1="110" x2={230 + 15 * Math.cos((a * Math.PI) / 180)} y2={110 + 15 * Math.sin((a * Math.PI) / 180)} stroke="#E8876E" strokeWidth="2.5" />
          ))}
        </g>
        <circle cx="70" cy="130" r="3.5" fill="#F2C079" />
        <circle cx="230" cy="110" r="3" fill="#E8876E" />
        <path d="M186,240 v-36 a11,11 0 0 1 22,0 v36 z" fill="#2E3650" />
        <path d="M190,206 h14 l-3,7 h-8 z" fill="#2E3650" />
        <path d="M0,262 q75,-12 150,0 q75,12 150,0 v38 h-300 z" fill="#2E3650" opacity="0.7" />
        <path d="M96,256 l10,14 h-20 z M156,258 l10,14 h-20 z" fill="#F2C079" />
        <rect x="36" y="180" width="7" height="7" rx="1.5" fill="#D99BC0" transform="rotate(24 40 184)" />
        <rect x="250" y="176" width="7" height="7" rx="1.5" fill="#8FBBAE" transform="rotate(-18 254 180)" />
        <circle cx="98" cy="196" r="3" fill="#E8876E" />
        <circle cx="210" cy="196" r="3" fill="#D99BC0" />
        <circle cx="150" cy="184" r="3" fill="#F2C079" />
      </svg>
    )
  }
  if (kind === "journey") {
    return (
      <svg {...common} aria-hidden="true">
        <defs>
          <linearGradient id="rj-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E4F0F8" />
            <stop offset="100%" stopColor="#F6EFE0" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#rj-sky)" />
        <circle cx="60" cy="70" r="20" fill="#F2C079" />
        <path d="M120,110 C150,96 190,98 220,112 L240,150 C190,132 150,130 120,146 Z" fill="#8FBBAE" />
        <path d="M70,180 C120,150 190,156 250,180 L270,215 C200,190 110,190 60,215 Z" fill="#A9C9C0" />
        <path d="M0,212 q50,-14 100,0 q50,14 100,0 q50,-14 100,0 v22 q-50,14 -100,0 q-50,-14 -100,0 q-50,14 -100,0 z" fill="#C9DED5" />
        <path d="M30,215 h240" stroke="#5A6B4A" strokeWidth="5" strokeLinecap="round" />
        <g stroke="#7A6B4A" strokeWidth="2" strokeLinecap="round" opacity="0.6">
          <path d="M44,224 l6,-9 M72,224 l6,-9 M100,224 l6,-9 M128,224 l6,-9 M156,224 l6,-9 M184,224 l6,-9 M212,224 l6,-9 M240,224 l6,-9" />
        </g>
        <g>
          <path d="M96,208 h74 a8,8 0 0 1 8,8 v12 h-90 v-12 a8,8 0 0 1 8,-8 z" fill="#B5442E" />
          <rect x="104" y="200" width="6" height="18" rx="2" fill="#7A2E1F" />
          <rect x="120" y="200" width="6" height="18" rx="2" fill="#7A2E1F" />
          <rect x="152" y="200" width="6" height="18" rx="2" fill="#7A2E1F" />
          <circle cx="112" cy="232" r="7" fill="#2E3650" />
          <circle cx="158" cy="232" r="7" fill="#2E3650" />
          <path d="M158,200 q16,-14 26,0" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
        <circle cx="186" cy="192" r="6" fill="#FFFFFF" opacity="0.8" />
        <circle cx="196" cy="182" r="4.5" fill="#FFFFFF" opacity="0.6" />
        <circle cx="203" cy="172" r="3" fill="#FFFFFF" opacity="0.45" />
        <path d="M40,40 q5,-4 10,0 M230,56 q5,-4 10,0" stroke="#5A6B4A" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M0,262 q50,-10 100,0 q50,10 100,0 q50,-10 100,0 v38 h-300 z" fill="#E3EFE6" />
      </svg>
    )
  }
  return (
    <svg {...common} aria-hidden="true">
      <defs>
        <linearGradient id="rg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF6EC" />
          <stop offset="100%" stopColor="#F3EADB" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="url(#rg-sky)" />
      <circle cx="240" cy="64" r="22" fill="#F2C079" />
      <circle cx="240" cy="64" r="40" fill="#F2C079" opacity="0.3" />
      <path d="M0,200 C70,170 150,180 220,160 C260,150 280,160 300,150 L300,300 L0,300 Z" fill="#C9DED5" />
      <path d="M0,235 C80,210 170,220 240,200 C270,192 290,198 300,192 L300,300 L0,300 Z" fill="#A9C9C0" />
      <path d="M150,300 v-26 l20,16 z M150,300 v-26 l-20,16 z" fill="#E4D2AE" />
      <path d="M126,300 v-30 h14 v-10 h20 v10 h14 v30 z" fill="#F6EDDB" stroke="#DCC89E" strokeWidth="1.5" />
      <path d="M132,300 v-24 h8 v-8 h20 v8 h8 v24 z" fill="#2E3650" opacity="0.75" />
      <path d="M52,300 v-38 h34 v38 z" fill="#F6EDDB" stroke="#DCC89E" strokeWidth="1.5" />
      <path d="M58,300 v-30 h22 v30 z" fill="#8A4A2F" opacity="0.85" />
      <path d="M58,262 l-6,-10 h34 l-6,10 z" fill="#D9A441" />
      <path d="M232,300 v-32 h34 v32 z" fill="#F6EDDB" stroke="#DCC89E" strokeWidth="1.5" />
      <path d="M238,300 v-24 h22 v24 z" fill="#8A4A2F" opacity="0.85" />
      <path d="M238,268 l-6,-10 h34 l-6,10 z" fill="#C4573B" />
      <path d="M150,248 q30,-6 60,-2" stroke="#B0713F" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="170" r="26" fill="#6FA08A" />
      <circle cx="60" cy="146" r="20" fill="#7FB5A2" />
      <path d="M252,180 v-30" stroke="#5A6B4A" strokeWidth="6" strokeLinecap="round" />
      <circle cx="252" cy="128" r="18" fill="#6FA08A" />
      <path d="M30,38 q5,-4 10,0 M180,52 q5,-4 10,0" stroke="#B0713F" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function RegionCard({ region, index }) {
  return (
    <article
      data-region-card
      className="group mb-5 inline-block w-full break-inside-avoid rounded-[24px] border border-black/5 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.22)] sm:mb-6 lg:rounded-[28px]"
    >
      <div className={cn("relative overflow-hidden rounded-t-[24px] lg:rounded-t-[28px]", region.ratio)}>
        <div data-parallax-img className="h-full w-full will-change-transform">
          {region.img ? (
            <>
              <img
                src={region.img}
                alt={region.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-[#D97B54]/15" />
            </>
          ) : (
            <Scene kind={region.scene} />
          )}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-caption text-muted-foreground/50">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-black/5" />
        </div>
        <h3 className="mt-3 font-heading text-h6 text-foreground">{region.title}</h3>
        <p className="mt-1 text-caption text-muted-foreground">{region.desc}</p>
        <span className="mt-3.5 inline-flex items-center gap-1.5 text-caption font-semibold text-foreground">
          Explore
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}

function Regions() {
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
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
        "[data-regions-heading]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: "opacity,transform" }
      ).fromTo(
        "[data-region-card]",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          clearProps: "opacity,transform",
        },
        "-=0.35"
      )
    })

    return () => mm.revert()
  }, [revealed])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const imgs = Array.from(section.querySelectorAll("[data-parallax-img]"))
    if (!imgs.length) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight
        imgs.forEach((img) => {
          const r = img.getBoundingClientRect()
          if (r.bottom < 0 || r.top > vh) return
          const progress = (vh / 2 - (r.top + r.height / 2)) / vh
          const offset = Math.max(-0.5, Math.min(0.5, progress)) * 30
          img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
        })
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-36">
      <div aria-hidden="true" className="absolute inset-0">
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full text-foreground opacity-[0.04] [mask-image:radial-gradient(ellipse_at_center,black,transparent_88%)]"
        >
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M540,80 C580,50 650,60 680,100 C710,140 700,200 658,230 C616,260 548,250 518,206 C488,162 500,110 540,80 Z" />
            <path d="M554,100 C582,78 634,86 656,118 C678,150 671,196 640,216 C609,236 556,228 536,196 C516,164 526,122 554,100 Z" />
            <path d="M120,420 C160,388 236,394 268,436 C300,478 288,548 240,574 C192,600 120,588 94,540 C68,492 80,452 120,420 Z" />
            <path d="M136,442 C166,418 224,423 248,456 C272,489 263,540 227,559 C191,578 134,569 115,532 C96,495 106,466 136,442 Z" />
          </g>
          <g stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 10" strokeLinecap="round" opacity="0.7">
            <path d="M150,160 C320,120 480,200 660,150" />
            <path d="M120,530 C300,480 480,550 680,490" />
          </g>
          <g fill="currentColor" opacity="0.8">
            <circle cx="150" cy="160" r="3.5" />
            <circle cx="660" cy="150" r="3.5" />
            <path d="M660,142 l10,8 -10,8 z" />
            <circle cx="120" cy="530" r="3.5" />
            <circle cx="680" cy="490" r="3.5" />
            <path d="M680,482 l10,8 -10,8 z" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(233,169,110,0.06),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(127,181,162,0.06),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <div data-regions-heading className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-h1 text-foreground md:text-display-md">
            From Every Corner of India
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
            Every region has its own story. Explore destinations through their landscapes,
            flavors, traditions, and unforgettable experiences.
          </p>
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 sm:gap-5 lg:mt-16 lg:columns-3 lg:gap-6">
          {regions.map((region, i) => (
            <RegionCard key={region.title} region={region} index={i} />
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <a
            href="#destination"
            className="group inline-flex items-center gap-2 text-small font-medium text-foreground underline-offset-4 hover:underline"
          >
            Browse every region of India
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Regions
