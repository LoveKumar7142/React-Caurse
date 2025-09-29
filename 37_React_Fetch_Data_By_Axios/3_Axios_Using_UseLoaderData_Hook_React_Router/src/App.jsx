import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Pages/AppLayout'
import Home from './Pages/Home'
import Movies from './Pages/Movies'
import { getMovie } from './api/GetApiData'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <div>Something went wrong</div>,
      children : [
        {
          path: '/',
          element : <Home />
        },
        {
          path: '/movies',
          element : <Movies />,
          loader : getMovie
        }
      ]
    }
  ])
  return (
    <RouterProvider router={router} fallbackElement={<div>Loading...</div>} />
  )
}

export default App
