import { createBrowserRouter, RouterProvider } from "react-router-dom"
import About from "./Pages/About"
import AppLayout from "./Pages/AppLayout"
import Contact from "./Pages/Contact"
import Home from "./Pages/Home"
import Movies from "./Pages/Movies"
import ErrorPage from "./Pages/ErrorPage"

const App = () => {
  const router = createBrowserRouter([
    {
      path : "/",
      element : <AppLayout />,
      errorElement : <ErrorPage />,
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
