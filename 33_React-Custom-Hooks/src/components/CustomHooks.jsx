import { useEffect } from "react"
import { useState } from "react"

export const useWindowSize = () =>{
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    })

    useEffect(() =>{
        const handleResize = () => {
            setWidth({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)  // Clean up the listener when the component unmounts
    },[])
    return size;
}
export default useWindowSize;