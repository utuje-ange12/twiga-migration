import { createSelector, createSlice, nanoid } from "@reduxjs/toolkit"

import { loggedOut } from "./authSlice"

const tasksSlice = createSlice({
  name: "tasks",
  initialState: [],
  reducers: {
    taskAdded: {
      reducer(state, action) { state.push(action.payload) },
      prepare: (task) => ({ payload: { ...task, id: nanoid(), createdAt: Date.now(), done: false } }),
    },
    taskToggled(state, action) {
      const task = state.find((t) => t.id === action.payload)
      if (task) task.done = !task.done
    },
    taskDeleted: (state, action) => state.filter((t) => t.id !== action.payload),
  },
  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => tasksSlice.getInitialState())
  },
})
export const { taskAdded, taskToggled, taskDeleted } = tasksSlice.actions
export default tasksSlice.reducer

const selectTasks = (s) => s.tasks
export const selectTasksBySubject = (subjectId) =>
  createSelector([selectTasks], (tasks) => tasks.filter((t) => t.subjectId === subjectId))
export const selectCompletedCount = createSelector([selectTasks], (tasks) => tasks.filter((t) => t.done).length)
export const selectOverdueTasks = createSelector([selectTasks], (tasks) => {
  const today = new Date().toLocaleDateString("en-CA")
  return tasks.filter((t) => !t.done && t.due && t.due < today)
})
