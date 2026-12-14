import { useEffect, useState } from "react"

export default function TimerDisplay({ startedAt }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (!startedAt) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [startedAt])
  const secs = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0
  return <h2>Timer {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")} / 25:00</h2>
}
