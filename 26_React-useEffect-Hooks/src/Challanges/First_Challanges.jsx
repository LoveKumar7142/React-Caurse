import { useEffect, useState } from "react"

const First_Challanges = () => {
    const [count,setCount] = useState(0);
    const [string, setString] = useState('');

    // ab yaha side Effect kam aaiga 
    useEffect(()=>{
      document.title = `Count : ${count}`;
    },[count])


    useEffect(()=>{
      console.log(string)
    },[string])
  return (
    <>
        <h1>Increment Count and Name</h1>
        <h2>Count : {count}</h2>
        <button onClick={()=>setCount((prev)=>prev+1)}>Increment</button>
         <br /> 
         <br />
        <h2>String : {string}</h2>
        
        <h2>Enter the Stirng : <input type="text" id="name" value={string} onChange={(e)=>setString(e.target.value)} placeholder="Enter Your Name" /></h2>

    </>
  )
}

export default First_Challanges;
