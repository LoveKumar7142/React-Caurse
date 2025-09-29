import { memo, useCallback, useState } from "react"
import PropTypes from "prop-types";

export const Button = memo(({onClick,children}) =>{
    return <button onClick={onClick} >{children}</button>
});
Button.propTypes = {
    onClick: PropTypes.func,
    children: PropTypes.node.isRequired,
}

export const UseCallback = () => {
    const [count,setCount] = useState(0);
    const increment = useCallback(()=>{
        console.log("pressed increment !");
        setCount(prev => prev+1);
    },[])
    const decrement = useCallback(()=>{
        console.log("pressed decrease !");
        setCount(prev => prev - 1);
    },[])
  return (
    <div>
        <h1>{count}</h1>
        <Button onClick={increment}>Incerement</Button>
        <Button onClick={decrement}>Decrement</Button>
    </div>
  )
}

export default UseCallback;
