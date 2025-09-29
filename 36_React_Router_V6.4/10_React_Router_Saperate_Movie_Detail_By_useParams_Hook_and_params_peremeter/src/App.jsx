import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Pages/AppLayout'
import ErrorPage from './Pages/ErrorPage'
import Movies from './Pages/Movies'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Home from './Pages/Home'
import { getAPIdata} from './apis/Get_API_Data'
import MovieDetails from './UI/MovieDetails'
import { getMovieData } from './apis/Get_Movies_Details'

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
          loader : getAPIdata,
        },
        {
          path : '/movies/:movieID',
          element : <MovieDetails />,
          loader : getMovieData
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
