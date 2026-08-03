import { useEffect, useState } from "react"

const TYPE_SPEED = 70
const DELETE_SPEED = 35
const HOLD_DURATION = 2000
const PAUSE_BETWEEN_LINES = 400

function Typewriter({ lines, className, delay = 0, ...props }) {
  const [ready, setReady] = useState(delay === 0)
  const [lineIndex, setLineIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (delay <= 0) return undefined
    const timer = setTimeout(() => setReady(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (!ready || !lines?.length) return undefined

    const current = lines[lineIndex % lines.length]

    if (!deleting && text === current) {
      const timer = setTimeout(() => setDeleting(true), HOLD_DURATION)
      return () => clearTimeout(timer)
    }

    if (deleting && text === "") {
      const timer = setTimeout(() => {
        setDeleting(false)
        setLineIndex((index) => (index + 1) % lines.length)
      }, PAUSE_BETWEEN_LINES)
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(
      () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
      deleting ? DELETE_SPEED : TYPE_SPEED
    )
    return () => clearTimeout(timer)
  }, [text, deleting, lineIndex, lines, ready])

  if (!lines?.length) return null

  return (
    <p {...props} aria-live="polite" className={className}>
      <span>{text}</span>
      <span aria-hidden="true" className="animate-pulse text-primary">
        |
      </span>
    </p>
  )
}

export default Typewriter