import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "./Pages/AppLayout";
import { ErrorPage } from "./Pages/ErrorPage";
import { Home } from "./Pages/Home";
import { About } from "./Pages/about";
import { Contact } from "./Pages/Contact";
import { Movies } from "./Pages/Movies";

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
                element : <Movies />
              }
            ]
        }
    ])

    return  <RouterProvider router={router} />
};

export default App;