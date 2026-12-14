import { useState } from "react"
import { useApp } from "./context/AppContext"

export default function TaskList() {
  const { state, dispatch } = useApp()
  const [title, setTitle] = useState("")
  const [due, setDue] = useState("")
  const [subjectId, setSubjectId] = useState("math")
  const [name, setName] = useState("")

  const addTask = () => {
    if (!title.trim()) return
    dispatch({ type: "ADD_TASK", task: { id: crypto.randomUUID(), title, due, subjectId, done: false } })
    setTitle("")
  }
  const addSubject = () => {
    if (!name.trim()) return
    dispatch({ type: "ADD_SUBJECT", subject: { id: crypto.randomUUID(), name } })
    setName("")
  }
  const shown = state.tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(state.search.toLowerCase()) &&
      (state.filter === "all" || t.done === (state.filter === "done")),
  )

  return (
    <section>
      <h2>Tasks</h2>
      <input placeholder="New subject" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={addSubject}>Add subject</button>
      <br />
      <input placeholder="New task" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="date" aria-label="Due date" value={due} onChange={(e) => setDue(e.target.value)} />
      <select aria-label="Subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
        {state.subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <button onClick={addTask}>Add task</button>
      <br />
      <input placeholder="Search" value={state.search} onChange={(e) => dispatch({ type: "SET_SEARCH", search: e.target.value })} />
      <select aria-label="Filter" value={state.filter} onChange={(e) => dispatch({ type: "SET_FILTER", filter: e.target.value })}>
        <option>all</option><option>open</option><option>done</option>
      </select>
      <ul>
        {shown.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <input type="checkbox" aria-label={t.title} checked={t.done} onChange={() => dispatch({ type: "TOGGLE_TASK", id: t.id })} />
            <span>{t.title} ({state.subjects.find((s) => s.id === t.subjectId)?.name}) {t.due}</span>
            <button onClick={() => dispatch({ type: "DELETE_TASK", id: t.id })}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
