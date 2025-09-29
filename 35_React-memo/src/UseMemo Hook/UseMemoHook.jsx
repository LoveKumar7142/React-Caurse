import { useMemo, useReducer } from "react";

export const Expensive_Component = () =>{
    let i = 0;
    const sum = () => {
        for(i = 0;i<1000000000;i++){
            i = i+ 1;
        }
        return i;
    };
    // ye bhot he expensive function h sum wala eseliye etna time le raha h re render krne me so eseliy ehum yaha useMemo ka use krange 
    // const total = sum();

    // use useMemo 
    const total = useMemo(() =>sum(),[])

    return (<>
        <h1>Expensive Component</h1>
        <h2>Sum: {total}</h2>    
    </>)
}



const UseMemoHook = () => {
    const obj = {
        count : 0,
        increment : () => dispatcher({type: "increment"}),
        decrement : () => dispatcher({type: "decrement"}),
        reset : () => dispatcher({type: "reset"}),
    }
    const reducer = (state,action) =>{
        console.log(action + " " + state);
        switch(action.type){
            case 'increment':
                return {...state,count: state.count + 1}
            case 'decrement':
                return {...state,count: state.count - 1}
            case 'reset':
                return {...state,count: 0}
            default:
                return state;
        }
        

    }
    const [state, dispatcher] = useReducer(reducer,obj);
    const {count,increment,decrement,reset} = state;
  return (
    <>
        <Expensive_Component />
        <h1>Count Dynamic Value Change</h1>
        <h2>Count : {count}</h2>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>

    </>
  )
}

export default UseMemoHook
