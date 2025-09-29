import { NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <div>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </div>
    )
}

export default Header
