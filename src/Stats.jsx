import { useSelector } from "react-redux"
import { selectMinutesPerSubjectThisWeek } from "./features/sessionsSlice"

export default function Stats() {
  const subjects = useSelector((s) => s.subjects)
  const minutes = useSelector(selectMinutesPerSubjectThisWeek)
  return (
    <section>
      <h2>Last 7 days</h2>
      {subjects.map((s) => <p key={s.id}>{s.name}: {Math.round(minutes[s.id] ?? 0)} min</p>)}
    </section>
  )
}
