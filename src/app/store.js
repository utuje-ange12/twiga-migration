import { configureStore } from "@reduxjs/toolkit"
import ui from "../features/uiSlice"

const saved = JSON.parse(localStorage.getItem("twiga-rtk")) ?? undefined

export const store = configureStore({
  reducer: { ui },
  preloadedState: saved,
})

let saveTimeout
store.subscribe(() => {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    const { ui } = store.getState()
    localStorage.setItem("twiga-rtk", JSON.stringify({ ui }))
  }, 500)
})
