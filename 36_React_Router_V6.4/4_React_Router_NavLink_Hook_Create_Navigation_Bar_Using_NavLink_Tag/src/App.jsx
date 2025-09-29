import {RouterProvider,createBrowserRouter} from "react-router-dom";
import About from "./Pages/About"
import AppLayout from "./Pages/AppLayout"
import Home from "./Pages/Home"
import Contact from "./Pages/Contact";
import Movies from "./Pages/Movies";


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
        },
        {
          path : "/movies",
          element : <Movies />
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
