import { useReducer } from "react"

const Use_Reducer_Object_Pass_In_Initial_Value = () => {
    const obj = {
        count : 0,
        increment: () => dispatch({type: 'INCREMENT'}),
        decrement: () => dispatch({type: 'DECREMENT'}),
        reset: () => dispatch({type: 'RESET'})
    }
    const reducer = (state, action) => {
        switch(action.type){
            case 'INCREMENT':
                return {...state, count: state.count + 1}
            case 'DECREMENT':
                return {...state, count: state.count - 1}
            case 'RESET':
                return {...state, count: 0}
            default:
                return state;
        }
    }
    const[state, dispatch] = useReducer(reducer,obj);
    const {count,increment,decrement,reset} = state;
  return (
    <div>
      <h1>Count Dynamic Value Change</h1>
      <h2>Count : {count}</h2>
      <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>        
        <button onClick={reset}>Reset</button>

    </div>
  )
}

export default Use_Reducer_Object_Pass_In_Initial_Value
