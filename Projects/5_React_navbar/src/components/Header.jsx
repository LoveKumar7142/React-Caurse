import { NavLink } from "react-router-dom"
import './Css/header.css';
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
    const [showMewnu, setShowMenu] = useState(false);

    const handleHamMenuBtn = () => {
        setShowMenu(!showMewnu);
    }
    const setAlwaysShowOff = () => {
        setShowMenu(false);
    }

    return (
        <>
            <header className=" bg-gray-100 shadow-md ">
                <div className="max-w-[100rem] h-[3%] w-full flex items-center justify-between py-4 px-12 mx-auto font text-lg">
                    <div className="text-2xl font-bold w-1/3">
                        <NavLink to='/'>My Website</NavLink>
                    </div>
                    <nav className={` ${showMewnu ? `menu-mobile` : `menu-web`} flex items-center justify-between w-2/3`}>
                        <ul className={` flex items-center justify-between gap-4 neecheli`}>
                            <li className="pr-3 py-2">
                                <NavLink to='/' onClick={setAlwaysShowOff}>Home</NavLink>
                            </li>
                            <li className="pr-3 py-2">
                                <NavLink to='/about' onClick={setAlwaysShowOff}>About</NavLink>
                            </li >
                            <li className="pr-3 py-2">
                                <NavLink to='/contact' onClick={setAlwaysShowOff}>Contact</NavLink>
                            </li>
                            <li className="pr-3 py-2">
                                <NavLink to='/services' onClick={setAlwaysShowOff}>Services</NavLink>
                            </li>
                        </ul>
                        <ul className={`flex items-center justify-between gap-4 upperli`}>

                            <li className="pr-3 pl-6 py-2" onClick={setAlwaysShowOff}>
                                <NavLink to='/login'>Login</NavLink>
                            </li>
                            <li className="pr-3 py-2">
                                <NavLink to='/register' onClick={setAlwaysShowOff}>Register</NavLink>
                            </li>
                        </ul>
                    </nav>
                    <div className="ham-menu">
                        <button onClick={handleHamMenuBtn}>
                            <GiHamburgerMenu />
                        </button>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
