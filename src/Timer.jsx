import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { timerStarted, timerStopped } from "./features/timerSlice"
import TimerDisplay from "./TimerDisplay"

export default function Timer() {
  const timer = useSelector((s) => s.timer)
  const subjects = useSelector((s) => s.subjects)
  const dispatch = useDispatch()
  const [picked, setPicked] = useState("math")
  return (
    <section>
      <TimerDisplay startedAt={timer.startedAt} />
      <select aria-label="Timer subject" value={picked} onChange={(e) => setPicked(e.target.value)}>
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <button onClick={() => dispatch(timer.running ? timerStopped(timer) : timerStarted(picked))}>
        {timer.running ? "Stop" : "Start"}
      </button>
    </section>
  )
}
