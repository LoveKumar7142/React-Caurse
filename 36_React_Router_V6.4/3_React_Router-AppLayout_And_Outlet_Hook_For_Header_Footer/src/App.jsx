import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import AppLayout from "./Pages/AppLayout"
const App = () => {
  const router = createBrowserRouter([
    {
      path : "/",
      element : <AppLayout />,
      children : [
        {
          path : "/",
          element : <Home />
        },
        {
          path : "/about",
          element : <About />
        },
        {
          path : "/contact",
          element : <Contact />
        }
      ]
    }
    
  ])
  return (
    <div>
      <RouterProvider router = {router} />
    </div>
  )
}

export default App
