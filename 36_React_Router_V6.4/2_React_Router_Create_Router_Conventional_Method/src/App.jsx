  import {
  RouterProvider,
  Route,
  createBrowserRouter,
  createRoutesFromElements
} from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";


const App = () => {
  // if we can use helper function conventiional method to create react router dom
   const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path = "/" element = {<Home />} />
        <Route path = "/about" element = {<About />} />
        <Route path = "/contact" element = {<Contact />} />
      </Route>
    )
  ) 
  return <RouterProvider router = {router} />
}

export default App
