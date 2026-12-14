import { configureStore } from "@reduxjs/toolkit"
import ui from "../features/uiSlice"
import tasks from "../features/tasksSlice"
import subjects from "../features/subjectsSlice"
import timer from "../features/timerSlice"
import sessions from "../features/sessionsSlice"
import auth from "../features/authSlice"

const saved = JSON.parse(localStorage.getItem("twiga-rtk")) ?? undefined

export const store = configureStore({
  reducer: { ui, tasks, subjects, timer, sessions, auth },
  preloadedState: saved,
})

let saveTimeout
store.subscribe(() => {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    const { ui, tasks, subjects, sessions } = store.getState()
    localStorage.setItem("twiga-rtk", JSON.stringify({ ui, tasks, subjects, sessions }))
  }, 500)
})
