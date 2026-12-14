import { useApp } from "./context/AppContext"

export default function Auth() {
  const { state, dispatch } = useApp()
  return state.user ? (
    <button onClick={() => dispatch({ type: "LOGOUT" })}>Log out {state.user.name}</button>
  ) : (
    <button onClick={() => dispatch({ type: "LOGIN", user: { name: "Student" } })}>Log in</button>
  )
}
