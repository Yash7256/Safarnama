import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Car,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Hotel,
  Landmark,
  MapPin,
  PartyPopper,
  Snowflake,
  Sun,
  Thermometer,
  UtensilsCrossed,
} from "lucide-react"
import { Link, useNavigate, useParams } from "react-router-dom"

import { states } from "@/data/india"
import { getCityData } from "@/data/cities"
import { useSectionReveal } from "@/lib/use-section-reveal"
import Footer from "@/components/footer"

const WEATHER_META = {
  0: { label: "Clear sky", Icon: Sun },
  1: { label: "Mainly clear", Icon: Sun },
  2: { label: "Partly cloudy", Icon: CloudSun },
  3: { label: "Overcast", Icon: Cloud },
  45: { label: "Foggy", Icon: CloudFog },
  48: { label: "Icy fog", Icon: CloudFog },
  51: { label: "Light drizzle", Icon: CloudRain },
  53: { label: "Drizzle", Icon: CloudRain },
  55: { label: "Heavy drizzle", Icon: CloudRain },
  61: { label: "Light rain", Icon: CloudRain },
  63: { label: "Rain", Icon: CloudRain },
  65: { label: "Heavy rain", Icon: CloudRain },
  71: { label: "Light snow", Icon: Snowflake },
  73: { label: "Snow", Icon: Snowflake },
  75: { label: "Heavy snow", Icon: Snowflake },
  80: { label: "Rain showers", Icon: CloudRain },
  81: { label: "Rain showers", Icon: CloudRain },
  82: { label: "Violent showers", Icon: CloudLightning },
  95: { label: "Thunderstorm", Icon: CloudLightning },
  96: { label: "Thunderstorm", Icon: CloudLightning },
  99: { label: "Thunderstorm", Icon: CloudLightning },
}

function weatherInfo(code) {
  return (
    WEATHER_META[code] || { label: "Weather data", Icon: Cloud }
  )
}

const PIN_POSITIONS = [
  [70, 70],
  [150, 48],
  [228, 78],
  [292, 56],
  [332, 130],
  [300, 204],
  [238, 234],
  [158, 212],
  [88, 194],
  [58, 130],
]

function CityMap({ places, selected, onSelect }) {
  const pins = places.slice(0, PIN_POSITIONS.length)
  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label={`Stylized map of the city with ${pins.length} tourist pins`}>
      <rect width="400" height="300" fill="#F6EDDB" rx="20" />
      <path d="M0,180 C70,150 150,210 220,180 C290,150 350,200 400,170 L400,300 L0,300 Z" fill="#8FC1DD" opacity="0.85" />
      <path d="M0,190 C70,162 150,220 220,192 C290,164 350,212 400,184 L400,300 L0,300 Z" fill="#7FB5D9" opacity="0.5" />
      <g stroke="#FFFFFF" strokeWidth="3" opacity="0.9">
        <path d="M0,60 L400,60" />
        <path d="M0,110 L400,110" />
        <path d="M0,250 L400,250" />
        <path d="M60,0 L60,300" />
        <path d="M130,0 L130,300" />
        <path d="M250,0 L250,300" />
        <path d="M350,0 L350,300" />
      </g>
      <g stroke="#E3D5B8" strokeWidth="2">
        <path d="M0,30 L400,30 M0,140 L400,140 M0,280 L400,280 M190,0 L190,300 M310,0 L310,300" />
      </g>
      <g fill="#E8C98E" opacity="0.8">
        <rect x="68" y="70" width="40" height="26" rx="4" />
        <rect x="138" y="118" width="52" height="30" rx="4" />
        <rect x="258" y="68" width="44" height="28" rx="4" />
        <rect x="140" y="40" width="30" height="16" rx="4" />
        <rect x="318" y="128" width="36" height="22" rx="4" />
      </g>
      {pins.map((place, i) => {
        const [x, y] = PIN_POSITIONS[i]
        const active = selected === i
        return (
          <g
            key={place.name}
            className="cursor-pointer"
            onClick={() => onSelect(active ? null : i)}
          >
            <circle cx={x} cy={y} r="14" fill={active ? "#D97B54" : "#111111"} opacity={active ? 1 : 0.85} />
            <circle cx={x} cy={y} r="14" fill="none" stroke="#F6EDDB" strokeWidth="2" />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#FFFFFF"
            >
              {i + 1}
            </text>
            {active && (
              <text
                x={x}
                y={y - 22}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#111111"
              >
                {pins[i].name.length > 18 ? pins[i].name.slice(0, 18) + "…" : pins[i].name}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

function TemperatureCard({ coords, cityName, stateName }) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setFailed(false)
    const [lat, lon] = coords
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return
        if (!data?.current) throw new Error("no data")
        setWeather(data.current)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [coords[0], coords[1]])

  const { label, Icon } = weather ? weatherInfo(weather.weather_code) : { label: "Loading…", Icon: Thermometer }

  return (
    <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
      <div>
        <p className="text-caption font-semibold tracking-wide text-muted-foreground uppercase">
          Current Weather
        </p>
        <div className="mt-4 flex items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#FBE8DC] text-[#D97B54]">
            <Icon className="size-8" />
          </span>
          <div>
            {loading ? (
              <p className="font-heading text-h2 text-foreground">…</p>
            ) : failed ? (
              <p className="font-heading text-h2 text-foreground">--°</p>
            ) : (
              <p className="font-heading text-h2 text-foreground">
                {Math.round(weather.temperature_2m)}°C
              </p>
            )}
            <p className="text-small font-medium text-muted-foreground">
              {failed ? "Live weather unavailable" : label}
            </p>
          </div>
        </div>
        <p className="mt-4 text-caption text-muted-foreground">
          {cityName}, {stateName}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-black/5 bg-surface px-4 py-3">
          <p className="text-caption text-muted-foreground">Feels like</p>
          <p className="mt-0.5 text-small font-semibold text-foreground">
            {loading || failed ? "—" : `${Math.round(weather.apparent_temperature)}°C`}
          </p>
        </div>
        <div className="rounded-2xl border border-black/5 bg-surface px-4 py-3">
          <p className="text-caption text-muted-foreground">Wind</p>
          <p className="mt-0.5 text-small font-semibold text-foreground">
            {loading || failed ? "—" : `${Math.round(weather.wind_speed_10m)} km/h`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full bg-surface px-4 py-2.5">
        <MapPin className="size-3.5 text-[#D97B54]" />
        <span className="text-caption text-muted-foreground">
          Live from Open-Meteo · updated hourly
        </span>
      </div>
    </div>
  )
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-caption font-semibold uppercase tracking-[0.18em] text-[#D97B54]">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-heading text-h1 text-foreground md:text-display-md">{title}</h2>
      {description && (
        <p className="mt-5 text-body text-muted-foreground lg:text-body-lg">{description}</p>
      )}
    </div>
  )
}

function CityPage() {
  const { name, city } = useParams()
  const navigate = useNavigate()
  const decodedCity = decodeURIComponent(city || "")
  const state = states.find((s) => s.name === decodeURIComponent(name || ""))
  const data = state ? getCityData(state.name, decodedCity) : null
  const [selectedPin, setSelectedPin] = useState(null)
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, (gsap) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      "[data-cp-heading]",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, clearProps: "opacity,transform" }
    ).fromTo(
      "[data-cp-card]",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, clearProps: "opacity,transform" },
      "-=0.45"
    )
  })

  if (!state || !data) {
    return (
      <>
        <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-heading text-h3 text-foreground">City not found</p>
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

  const backToState = `/state/${encodeURIComponent(state.name)}`
  const selectedPlace = selectedPin !== null ? data.places[selectedPin] : null

  const sections = [
    {
      eyebrow: "Tourist Places",
      title: `Places to See in ${decodedCity}`,
      description: `${data.places.length} landmarks and hidden corners worth your time.`,
      Icon: Landmark,
      items: data.places.map((p, i) => ({
        key: p.name,
        index: String(i + 1).padStart(2, "0"),
        name: p.name,
        note: p.note,
        to: `/state/${encodeURIComponent(state.name)}/${encodeURIComponent(decodedCity)}/${encodeURIComponent(p.name)}`,
      })),
    },
    {
      eyebrow: "Famous Food",
      title: `What ${decodedCity} Eats`,
      description: "Local specialities and street favourites you must try.",
      Icon: UtensilsCrossed,
      items: data.foods.map((f, i) => ({
        key: f.name,
        index: String(i + 1).padStart(2, "0"),
        name: f.name,
        note: f.note,
      })),
    },
    {
      eyebrow: "Cabs",
      title: "Getting Around",
      description: "Cab and ride options with approximate fares.",
      Icon: Car,
      items: data.cabs.map((c, i) => ({
        key: c.name,
        index: String(i + 1).padStart(2, "0"),
        name: c.name,
        note: c.note,
        price: c.price,
      })),
    },
    {
      eyebrow: "Hotels",
      title: "Where to Stay",
      description: "Stays for every budget, handpicked by vibe.",
      Icon: Hotel,
      items: data.hotels.map((h, i) => ({
        key: h.name,
        index: String(i + 1).padStart(2, "0"),
        name: h.name,
        note: h.note,
        price: h.price,
      })),
    },
    {
      eyebrow: "Local Festivals",
      title: "Festivals of the Season",
      description: "When the city comes alive — plan your visit around it.",
      Icon: PartyPopper,
      items: data.festivals.map((f, i) => ({
        key: f.name,
        index: String(i + 1).padStart(2, "0"),
        name: f.name,
        note: f.note,
        when: f.month,
      })),
    },
  ]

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
                to={backToState}
                className="inline-flex items-center gap-1.5 text-caption font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                Back to {state.name}
              </Link>

              <div data-cp-heading>
                <h1 className="mt-6 font-heading text-display-lg text-foreground md:text-display-xl">
                  {decodedCity}
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-body text-muted-foreground lg:text-body-lg">
                  {state.name}, India · {state.tagline}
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
            </div>
          </div>

          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        </section>

        <section className="relative bg-surface pb-20 sm:pb-24 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              data-cp-card
              className="grid overflow-hidden rounded-[32px] border border-black/5 bg-white shadow-[0_30px_80px_-32px_rgba(31,27,46,0.28)] lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div className="border-b border-black/5 p-5 sm:p-8 lg:border-r lg:border-b-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-caption font-semibold tracking-wide text-muted-foreground uppercase">
                      Interactive Map
                    </p>
                    <h3 className="mt-1 font-heading text-h5 text-foreground">
                      {decodedCity} at a Glance
                    </h3>
                  </div>
                  <span className="rounded-full bg-surface px-3 py-1.5 text-caption font-medium text-muted-foreground">
                    Tap a pin to explore
                  </span>
                </div>
                <div className="mt-5">
                  <CityMap
                    places={data.places}
                    selected={selectedPin}
                    onSelect={setSelectedPin}
                  />
                </div>
                <div className="mt-4 flex min-h-16 items-center gap-3 rounded-2xl border border-black/5 bg-surface p-4">
                  {selectedPlace ? (
                    <Link
                      to={`/state/${encodeURIComponent(state.name)}/${encodeURIComponent(decodedCity)}/${encodeURIComponent(selectedPlace.name)}`}
                      className="group flex min-w-0 items-center gap-3"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FBE8DC] text-[#D97B54]">
                        <MapPin className="size-4.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-small font-semibold text-foreground">
                          {selectedPlace.name}
                        </p>
                        <p className="text-caption text-muted-foreground">{selectedPlace.note}</p>
                      </div>
                      <ArrowRight className="ml-auto size-4 shrink-0 text-[#D97B54] transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  ) : (
                    <p className="text-small text-muted-foreground">
                      Tap any numbered pin to see the tourist place it marks.
                    </p>
                  )}
                </div>
              </div>

              <TemperatureCard
                coords={data.coords}
                cityName={decodedCity}
                stateName={state.name}
              />
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <section key={section.eyebrow} className="relative bg-surface py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
              <SectionHeader
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
              />
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
                {section.items.map((item) => (
                  <div
                    key={item.key}
                    onClick={item.to ? () => navigate(item.to) : undefined}
                    className={`group rounded-[24px] border border-black/5 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(31,27,46,0.3)] sm:p-7 ${
                      item.to ? "cursor-pointer" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-caption text-muted-foreground/60">
                        {item.index}
                      </span>
                      <span className="flex size-9 items-center justify-center rounded-xl bg-[#FBE8DC] text-[#D97B54]">
                        <section.Icon className="size-4" />
                      </span>
                    </div>
                    <h4 className="mt-4 font-heading text-h6 text-foreground">{item.name}</h4>
                    <p className="mt-1.5 text-small text-muted-foreground">{item.note}</p>
                    {(item.price || item.when) && (
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-caption font-semibold text-foreground/70">
                        {item.when ? (
                          <CalendarDays className="size-3 text-[#D97B54]" />
                        ) : (
                          <ArrowRight className="size-3 text-[#D97B54]" />
                        )}
                        {item.price || item.when}
                      </span>
                    )}
                    {item.to && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-caption font-semibold text-[#D97B54]">
                        View place details
                        <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}

export default CityPage
