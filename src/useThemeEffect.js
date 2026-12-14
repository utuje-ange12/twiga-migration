import { useEffect } from "react"
import { useSelector } from "react-redux"

export function useThemeEffect() {
  const theme = useSelector((s) => s.ui.theme)
  useEffect(() => { document.body.classList.toggle("dark", theme === "dark") }, [theme])
}
