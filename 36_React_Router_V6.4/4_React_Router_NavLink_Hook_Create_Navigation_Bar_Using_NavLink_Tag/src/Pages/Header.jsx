import {NavLink } from "react-router-dom"
import "./Header.css";

const Header = () => {
    const style = ({isActive}) =>{
      return {
        // textDecoration : "none",
        // padding : "6px 10px",
        // borderRadius : "5px",
        color : isActive ? "green" : "blue",
        // fontSize : "20px",
        // fontWeight : "bold",
        // backgroundColor : isActive ? "blue":"#85334fa1"
        // backgroundColor : isActive ? "green":"blue"
      }
    } 
  return (
    <div className="flex justify-center items-center gap-x-5 my-4">
        <NavLink to = "/" className={({isActive})=>
            isActive ? "text-red-500" : "text-blue-500"
        }>Home</NavLink>
        <NavLink to = "/about" style={style}>About</NavLink>
        <NavLink to = "/contact" style={({isActive})=>{
            return {
                color : isActive ? "purple" : "blue",
                // fontSize : isActive ? "30px" : "20px",
                // fontWeight : isActive ? "bold" : "normal",
                // textDecoration : isActive ? "underline" : "none"
            }
        }}>Contact</NavLink>
        <NavLink to = "/movies" className= "movie">Movies</NavLink>
    </div>
  )
}

export default Header
