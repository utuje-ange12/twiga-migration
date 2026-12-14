import { createContext, useContext, useReducer, useEffect } from "react"

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

const initialState = {
  tasks: [], subjects: [{ id: "math", name: "Maths" }], sessions: [],
  filter: "all", search: "", timer: { running: false }, theme: "light", user: null,
}
const load = () => JSON.parse(localStorage.getItem("twiga")) ?? initialState

function reducer(state, a) {
  switch (a.type) {
    case "ADD_TASK": return { ...state, tasks: [...state.tasks, a.task] }
    case "TOGGLE_TASK": return { ...state, tasks: state.tasks.map((t) => (t.id === a.id ? { ...t, done: !t.done } : t)) }
    case "DELETE_TASK": return { ...state, tasks: state.tasks.filter((t) => t.id !== a.id) }
    case "ADD_SUBJECT": return { ...state, subjects: [...state.subjects, a.subject] }
    case "SET_FILTER": return { ...state, filter: a.filter }
    case "SET_SEARCH": return { ...state, search: a.search }
    case "START_TIMER": return { ...state, timer: { running: true, startedAt: Date.now(), subjectId: a.subjectId } }
    case "STOP_TIMER": return { ...state, timer: { running: false }, sessions: [...state.sessions, a.session] }
    case "TOGGLE_THEME": return { ...state, theme: state.theme === "dark" ? "light" : "dark" }
    case "LOGIN": return { ...state, user: a.user }
    case "LOGOUT": return { ...state, user: null, tasks: [], subjects: initialState.subjects, sessions: [] }
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, load)
  useEffect(() => localStorage.setItem("twiga", JSON.stringify(state)), [state])
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}
