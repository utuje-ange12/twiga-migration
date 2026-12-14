import { useDispatch, useSelector } from "react-redux"
import { themeToggled } from "./features/uiSlice"

export default function Theme() {
  const theme = useSelector((s) => s.ui.theme)
  const dispatch = useDispatch()
  return <button onClick={() => dispatch(themeToggled())}>Theme: {theme}</button>
}
