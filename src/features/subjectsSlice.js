import { createSlice, nanoid } from "@reduxjs/toolkit"

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: [{ id: "math", name: "Maths" }],
  reducers: {
    subjectAdded: {
      reducer(state, action) { state.push(action.payload) },
      prepare: (name) => ({ payload: { id: nanoid(), name } }),
    },
  },
})
export const { subjectAdded } = subjectsSlice.actions
export default subjectsSlice.reducer
