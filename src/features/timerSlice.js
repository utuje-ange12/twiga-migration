import { createSlice, nanoid } from "@reduxjs/toolkit"

const timerSlice = createSlice({
  name: "timer",
  initialState: { running: false },
  reducers: {
    timerStarted: {
      reducer: (state, action) => ({ running: true, ...action.payload }),
      prepare: (subjectId) => ({ payload: { subjectId, startedAt: Date.now() } }),
    },
    timerStopped: {
      reducer: () => ({ running: false }),
      prepare: ({ subjectId, startedAt }) => ({
        payload: { id: nanoid(), subjectId, startedAt, stoppedAt: Date.now() },
      }),
    },
  },
})
export const { timerStarted, timerStopped } = timerSlice.actions
export default timerSlice.reducer
