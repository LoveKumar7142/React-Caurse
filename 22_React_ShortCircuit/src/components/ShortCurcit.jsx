import { useState } from "react"

const ShortCurcit = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [user, setUser] = useState("");
  return (
    <div>
        {/* <h1>ShortCurcit Component</h1>
        <p>This is a short curry component.</p>
        <p>It takes a function as a prop and returns a new function that accepts parameters.</p>
        <p>This is useful when you want to reuse the same function with different parameters.</p>
        we can use AND OR and ?? operator to achive the Shortcurt  */}

        <h1>Welcome to Short Curcit Evaluation</h1>

          {!isLoggedIn && <p>You are now logged in!</p>}
          {user && !isLoggedIn ? `Hello ${user}`:"Please log in"}


        <div style={{margin : "40px 0"}}>
            <button style={{margin : "0 10px"}} onClick={()=>setIsLoggedIn(!isLoggedIn)}>
            Toggle login state
            </button>
            <button style={{margin : "0 10px"}} onClick={()=>setUser("Love Kumar")}>
                set user 
            </button>
            <button style={{margin : "0 10px"}} onClick={()=>setUser("")}>
                clear user 
            </button>
        </div>



    </div>
  )
}

export default ShortCurcit
