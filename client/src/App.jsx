import { useNavigate } from "react-router-dom"
import AppRoutes from "./router/router.jsx"
import RunMusic from "./components/music.jsx"
function App() {
  //her chel if Data User  in localeStorge or no 
  const navigate = useNavigate()
  if (!(localStorage.getItem("UserData"))) {
      navigate('/')
  }
  return (
    // her get router go to roter
      <div>
        <AppRoutes/>
      <RunMusic/>
      </div>
  )
}

export default App
