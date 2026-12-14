import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useApp } from "./context/AppContext"

export default function Timer() {
  const { state, dispatch } = useApp()
  const subjects = useSelector((s) => s.subjects)
  const { running, startedAt, subjectId } = state.timer
  const [picked, setPicked] = useState("math")
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [running])

  const stop = () =>
    dispatch({ type: "STOP_TIMER", session: { id: crypto.randomUUID(), subjectId, startedAt, stoppedAt: Date.now() } })
  const secs = running ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0

  return (
    <section>
      <h2>Timer {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")} / 25:00</h2>
      <select aria-label="Timer subject" value={picked} onChange={(e) => setPicked(e.target.value)}>
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <button onClick={running ? stop : () => dispatch({ type: "START_TIMER", subjectId: picked })}>
        {running ? "Stop" : "Start"}
      </button>
    </section>
  )
}
