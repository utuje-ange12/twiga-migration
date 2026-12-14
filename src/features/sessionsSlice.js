import { createSelector, createSlice } from "@reduxjs/toolkit"
import { timerStopped } from "./timerSlice"

import { loggedOut } from "./authSlice"

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => [])
    builder.addCase(timerStopped, (state, action) => { state.push(action.payload) })
  },
})
export default sessionsSlice.reducer

export const selectMinutesPerSubjectThisWeek = createSelector([(s) => s.sessions], (sessions) => {
  const since = Date.now() - 7 * 864e5
  const totals = {}
  for (const x of sessions)
    if (x.startedAt >= since) totals[x.subjectId] = (totals[x.subjectId] ?? 0) + (x.stoppedAt - x.startedAt) / 60000
  return totals
})
