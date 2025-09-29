import { createContext, use, useState } from "react";

export const ThemeContexzt = createContext();

export const ThemeProvider = ({children}) =>{

    const [theme,setTheme] = useState("dark");
    const handleToggleButton = () =>{
        return setTheme((prevTheme) =>(prevTheme === "dark" ? "light" : "dark"));
    }

    return <ThemeContexzt.Provider value={{theme , handleToggleButton}}>
        {children}
    </ThemeContexzt.Provider>
}



export const Theme = () =>{

    const {theme,handleToggleButton } = use(ThemeContexzt)
    return(
        <div className = {`p-4 flex justify-center flex-col items-center h-lvh text-5xl gap-5
        ${theme==="dark"?"bg-gray-800 text-white":"bg-slate-300- text-black"}`}>
            <h1>Theme Changing Web</h1>
            <p>Hello I am {theme}</p>

            <button onClick={handleToggleButton} className="p-5 bg-blue-400 rounded-[12px] text-white">switch to {theme === "dark"?"light":"dark"}</button>
        </div>
    )
}
