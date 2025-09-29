// import { useContext } from "react"
// import { BioContext } from "./UseContextHook"


// const Home = () => {
//     const {myName,myAge} = useContext(BioContext)
//   return <h1>Hello My name is {myName} and I am {myAge} yrs old </h1>
// }

// export default Home

//Second Way
import { useContext } from "react"
import UserContext from "./UseContextHook"


const Home = () => {
    const {user,setUser} = useContext(UserContext)
  return (
    <>
        <h1>Hello My name is {user}</h1>
        <button onClick={() => setUser('John Doe')}>Change Name</button>
    </>
  )

}

export default Home
