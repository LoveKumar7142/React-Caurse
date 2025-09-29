import { NavLink } from "react-router-dom"

const Header = () => {
  return (
    <div className="flex justify-center items-center bg-slate-800 text-white p-4 gap-x-5">
        <NavLink to = "/">Home</NavLink>
        <NavLink to = "/about">About</NavLink>
        <NavLink to = "/contact">Contact</NavLink>
        <NavLink to = "/movies">Movies</NavLink>

    </div>
  )
}

export default Header
