import { useId,forwardRef } from "react"
import { useRef } from "react"

export const ForwordRef = () => {
    const username = useRef(null);
    const email = useRef(null);
    const handleFormSubmit = (e) => {
        e.preventDefault();
        console.log("username: ", username.current.value);
        console.log("email: ", email.current.value);
    }
  return (
    <>
        <h1>This is forwordRef component</h1>
         {/*Ye ab use nii hota react 19 me ook*/}
         <form onSubmit={handleFormSubmit}>
            {/* <BeforeReact19Input label = "username" ref ={username} />
            <BeforeReact19Input label = "email" ref ={email} /> */}


            {/* dont use forwardRef in react version 19 */}
            <AfterReact19Input label = "username" ref ={username} />
            <AfterReact19Input label = "email" ref ={email} />
            <button>Submit</button>
         </form>
         
    </>
  )
}

// const BeforeReact19Input = forwardRef((props,ref) => {
//     const id = useId();
//     return (
//         <div>
//             <label htmlFor={id}>{props.label}:</label>
//             <input type="text" id={id} ref={ref} />
//         </div>
//     )

// })

// dont use forwardRef in react version 19
const AfterReact19Input = ({ label,ref}) => {
    const id = useId();
    return (
        <div>
            <label htmlFor={id}>{label}:</label>
            <input type="text" id={id} ref={ref} />
        </div>
    )
}

