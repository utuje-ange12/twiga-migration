import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { selectCompletedCount, selectOverdueTasks, taskAdded, taskDeleted, taskToggled } from "./features/tasksSlice"
import { subjectAdded } from "./features/subjectsSlice"

export default function TaskList() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState(() => new URLSearchParams(location.search).get("filter") ?? "all")
  const reduxDispatch = useDispatch()
  const tasks = useSelector((s) => s.tasks)
  const subjects = useSelector((s) => s.subjects)
  const completed = useSelector(selectCompletedCount)
  const overdue = useSelector(selectOverdueTasks)
  const [title, setTitle] = useState("")
  const [due, setDue] = useState("")
  const [subjectId, setSubjectId] = useState("math")
  const [name, setName] = useState("")

  const changeFilter = (value) => {
    setFilter(value)
    history.replaceState(null, "", `?filter=${value}`)
  }
  const addTask = () => {
    if (!title.trim()) return
    reduxDispatch(taskAdded({ title, due, subjectId }))
    setTitle("")
  }
  const addSubject = () => {
    if (!name.trim()) return
    reduxDispatch(subjectAdded(name))
    setName("")
  }
  const shown = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || t.done === (filter === "done")),
  )

  return (
    <section>
      <h2>Tasks</h2>
      <p>{completed} done, {overdue.length} overdue</p>
      <input placeholder="New subject" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={addSubject}>Add subject</button>
      <br />
      <input placeholder="New task" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="date" aria-label="Due date" value={due} onChange={(e) => setDue(e.target.value)} />
      <select aria-label="Subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <button onClick={addTask}>Add task</button>
      <br />
      <input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select aria-label="Filter" value={filter} onChange={(e) => changeFilter(e.target.value)}>
        <option>all</option><option>open</option><option>done</option>
      </select>
      <ul>
        {shown.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <input type="checkbox" aria-label={t.title} checked={t.done} onChange={() => reduxDispatch(taskToggled(t.id))} />
            <span>{t.title} ({subjects.find((s) => s.id === t.subjectId)?.name}) {t.due}</span>
            <button onClick={() => reduxDispatch(taskDeleted(t.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
