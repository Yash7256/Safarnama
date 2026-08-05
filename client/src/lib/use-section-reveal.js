import { useLayoutEffect, useState } from "react"
import gsap from "gsap"

export function useSectionReveal(sectionRef, buildTimeline) {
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    )
    io.observe(section)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useLayoutEffect(() => {
    if (!revealed) return
    const mm = gsap.matchMedia(sectionRef)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      buildTimeline(gsap)
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed])

  return revealed
}
