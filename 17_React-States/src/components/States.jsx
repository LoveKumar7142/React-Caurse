import {useState} from  'react';

export const States = () => {
    //     Es code me dom to increment hoga but screen pr nii dekhega kuki react dynamic values ko states ke through he leta h esa agar ekdm se update hongi to vo esa ignore kr dega ook that is the main resion we can use States. We can use state for dynamic values  if any function starts with "use" that function is hook It is very important in React. It is a special function that provides important functionality it provided by the React Js ...

    //     let count = 0;
    //     const IncrementBtn = () =>{
    //         count++;
    //         console.log(count);
    //     }
    //     return(<>
    // {/*     
    //         <h1>States in React</h1>
    //         <p>In React, we use the useState() hook to manage state.</p>
    //         <p>useState() returns an array containing the current state value and a function to update it.</p>
    //         <p>Here is an example of how to use it:</p>
    //      */}


    //         <h1>{count}</h1>
    //         <button onClick={IncrementBtn}>Increment</button>
    //     </>)





    // now we can start State 
    // console.log(useState());

    // It is an array which returns 2 elements [undefine , f] undefine is a State Variable and f is the state function

    // const array = useState();
    // console.log(array); // [undefined, f]

    // const [count, setCount] = useState(0); // Here count is state variable and setCount is state function and 0 is a initial value of count
    const [count ,Setcount] = useState(0); 

    const IncrementCount = () => {
        Setcount(() => count+1);
    };

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={IncrementCount}>Increment</button>
        </div>
    )
    
}