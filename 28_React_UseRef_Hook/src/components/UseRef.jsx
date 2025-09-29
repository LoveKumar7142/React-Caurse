import { useRef } from "react"

export const UseRef = () =>{
    const username = useRef(null);
    const email = useRef(null);

    const handleFormSubmit = (e) =>{
        e.preventDefault();
        // console.log(username , email);
        // console.log(username.current , email.current);
        console.log(username.current.value + " " + email.current.value);
    }
    return(
        <>
            <h1>Hello useRef hook</h1>
            <form onSubmit={handleFormSubmit}>
                <input type = "text" id="username" ref={username} placeholder="Enter the name" /><br /><br />
                <input type="text" id="email" ref={email} placeholder="Enter the email"/><br /><br />
                <button type = "submit">Submit</button>
            </form>
        
        </>
    )
}