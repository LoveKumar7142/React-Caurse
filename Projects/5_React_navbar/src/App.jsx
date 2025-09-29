import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './Layout/AppLayout';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Services from './Pages/Services';
import Login from './Pages/Login';
import Register from './Pages/Register';
const App = () => {
  const render = createBrowserRouter([
    {
      path : '/',
      element : <AppLayout />,
      children : [
        {
          path : '/',
          element : <Home />,
        },
        {
          path : '/about',
          element : <About />
        },
        {
          path : 'contact',
          element : <Contact />
        },
        {
          path : '/services',
          element : <Services />
        },
        {
          path : '/login',
          element : <Login />
        },
        {
          path : '/register',
          element : <Register />
        }
      ]
    }
  ])
  return (
    <RouterProvider router = {render} />
  )
}

export default App
