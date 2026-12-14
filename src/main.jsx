import { createRoot } from "react-dom/client"
import { AppProvider } from "./context/AppContext"
import { Provider } from "react-redux"
import { store } from "./app/store"
import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AppProvider>
      <App />
    </AppProvider>
  </Provider>,
)
