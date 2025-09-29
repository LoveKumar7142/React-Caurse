import {useState} from 'react'
import ChildComponent from './ChildComponent'

const State = () => {
    const [count,setCount] = useState(0);

  return (
    <>
    <div>
      <h1>Parent Component</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount((prevValue) => prevValue+1)}>Increment</button>
    </div>
    <ChildComponent count = {count} reset = {setCount}/> 
    </>
  )
}

export default State

export const Sibling = () =>{
    return (
        <h1>Sibling Component Par Koi Farak Nii Padega</h1>
    )
}
