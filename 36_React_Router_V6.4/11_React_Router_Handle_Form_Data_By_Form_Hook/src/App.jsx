import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Pages/AppLayout'
import Home from './Pages/Home'
import Contact, {ContactData}  from './Contact'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <div>Page not found</div>,
      children : [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/contact',
          element: <Contact />,
          // action : async ({ request }) => {
          //   const formData = await request.formData()
          //   const name = formData.get('name')
          //   const email = formData.get('email')
          //   const message = formData.get('message')

          //   console.log(name, email, message)

          //   return null
          // }
          action : ContactData,
        }
      ]
    }
  ])

  return (
    <RouterProvider router={router} fallbackElement={<div>Loading...</div>} />
  )
}

export default App
