import { useApp } from "./context/AppContext"

export default function Stats() {
  const { state } = useApp()
  const since = Date.now() - 7 * 864e5
  return (
    <section>
      <h2>Last 7 days</h2>
      {state.subjects.map((s) => {
        const ms = state.sessions
          .filter((x) => x.subjectId === s.id && x.startedAt >= since)
          .reduce((n, x) => n + x.stoppedAt - x.startedAt, 0)
        return <p key={s.id}>{s.name}: {Math.round(ms / 60000)} min</p>
      })}
    </section>
  )
}
