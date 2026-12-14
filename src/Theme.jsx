import { useEffect } from "react"
import { useApp } from "./context/AppContext"

export default function Theme() {
  const { state, dispatch } = useApp()
  useEffect(() => { document.body.classList.toggle("dark", state.theme === "dark") }, [state.theme])
  return <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>Theme: {state.theme}</button>
}
