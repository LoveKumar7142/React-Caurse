import { useReducer } from "react"
import {Memo_count} from "./Memo_count"

const React_memo = () => {
    const obj = {
        count : 0,
        increment :  ()=>dispatch({type : "Increment"})
    }
    const reducer = (state,action) => {
        switch(action.type){
            case "Increment":
                return {...state, count: state.count + 1}
            default:
                return state;
        }
    }

    const [state,dispatch] = useReducer(reducer , obj);
    const {count,increment} = state;
  return (
    <div>
      <h1>Increment</h1>
        <h2>{count}</h2>
        <button onClick={increment}>Increment</button>
        <Memo_count />
    </div>

  )
}

export default React_memo
