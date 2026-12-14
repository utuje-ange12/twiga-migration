import Theme from "./Theme"
import Auth from "./Auth"
import TaskList from "./TaskList"
import Timer from "./Timer"
import Stats from "./Stats"

export default function App() {
  return (
    <>
      <h1>Twiga</h1>
      <Theme />
      <Auth />
      <TaskList />
      <Timer />
      <Stats />
    </>
  )
}
