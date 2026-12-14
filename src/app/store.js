import { configureStore } from "@reduxjs/toolkit"
import ui from "../features/uiSlice"
import tasks from "../features/tasksSlice"
import subjects from "../features/subjectsSlice"

const saved = JSON.parse(localStorage.getItem("twiga-rtk")) ?? undefined

export const store = configureStore({
  reducer: { ui, tasks, subjects },
  preloadedState: saved,
})

let saveTimeout
store.subscribe(() => {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    const { ui, tasks, subjects } = store.getState()
    localStorage.setItem("twiga-rtk", JSON.stringify({ ui, tasks, subjects }))
  }, 500)
})
