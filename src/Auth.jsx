import { useDispatch, useSelector } from "react-redux"
import { loggedIn, loggedOut } from "./features/authSlice"

export default function Auth() {
  const user = useSelector((s) => s.auth.user)
  const dispatch = useDispatch()
  return user ? (
    <button onClick={() => dispatch(loggedOut())}>Log out {user.name}</button>
  ) : (
    <button onClick={() => dispatch(loggedIn({ name: "Student" }))}>Log in</button>
  )
}
