import { NavLink } from "react-router-dom"

export const Header = () => {
    return (
        <>
            <NavLink to = "/" >Home</NavLink>
            <NavLink to = "/about" >About</NavLink>
            <NavLink to = "/contact" >Contact</NavLink>
            <NavLink to = "/movies" >Movies</NavLink>
        </>
    )
}