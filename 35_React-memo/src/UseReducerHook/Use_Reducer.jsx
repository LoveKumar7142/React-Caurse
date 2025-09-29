import { useReducer } from "react"

const Use_Reducer = () => {
    const reducer = (state,action) =>{
        console.log(action + " " + state);
        switch(action.type){
            case "INCREMENT":
                return state + 1;
            case "DECREMENT":
                return state - 1;
            case "RESET":
                return 0;
            default:
                return state;
        }
    }
    const[count, dispatch] = useReducer(reducer,0);
  return (
    <div>
      <h1>Count Increment</h1>
      <h2>{count}</h2>
      <button onClick={()=> dispatch({type :"INCREMENT"})}>Increment</button>
      <button onClick={()=> dispatch({type : "DECREMENT"})}>Decrement</button>
      <button onClick={()=> dispatch({type : "RESET"})}>Reset</button>
    </div>
  )
}

export default Use_Reducer ;
