import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./Pages/AppLayout"
import ErrorPage from "./Pages/ErrorPage"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Movies from "./Pages/Movies"
import { getAPIdata } from "./api/GetAPIData"

const App = () => {
  const router = createBrowserRouter([
    {
      path : '/',
      element : <AppLayout />,
      errorElement : <ErrorPage />,
      children : [
        {
          path : '/',
          element : <Home />
        },
        {
          path : '/about',
          element : <About />
        },
        {
          path : '/contact',
          element : <Contact />
        },
        {
          path : '/movies',
          element : <Movies />,
          loader: getAPIdata,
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
