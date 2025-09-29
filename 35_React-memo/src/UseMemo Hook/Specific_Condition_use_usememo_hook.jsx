import { memo,useMemo,useReducer, useRef } from "react";


export const Specific_Condition_use_usememo_hook = () => {

    const obj = {
        count : 0,
        increment : () => dispatch({type : "INCREMENT"})
    }
    const reducer = (state,action) => {
        switch(action.type){
            case "INCREMENT":
                return {...state, count: state.count + 1}
            default:
                return state;
        }
    }
    const[state,dispatch] = useReducer(reducer,obj);
    const {count,increment} = state;
    const object = useMemo(()=>{
        return {
            name : "John",
            age : 25,
            city : "New York"
        };
    },[]);

  return (
    <>
        <h1>Count Dynamic Value Change</h1>
        <h2>Count : {count}</h2>
        <button onClick={increment}>Increment</button>
        <Child_memo objectDetail = {object}/> 
    </>
  )
}

export const Child_memo = memo(({objectDetail}) => {
    console.log("Child Component Rendered")
    const value = useRef(0);
    return (
        <>
            <h1>Child Component</h1>
            <h2>Name : {objectDetail.name}</h2>
            <h2>Age : {objectDetail.age}</h2>
            <h2>City : {objectDetail.city}</h2>
            <p>
                {value.current++} times rendered by Child Component if usememo is not work, esme mena child component me props pass kiya h or vo prop ek object h jis wagha se memory reference bar bar change ho raha h re-render hone pr or memo function memory reference se he pta lagata h ki props change hua h ki nii so es wagha se memo yaha work nii kr raha h so esko solve krne ke liye hume us object ko jo hum pass kr rahe h use useMemo hook ke sath use krna hoga then fir ye memo hook sai se kam krega ok!
            </p>
        </>
    )
})
