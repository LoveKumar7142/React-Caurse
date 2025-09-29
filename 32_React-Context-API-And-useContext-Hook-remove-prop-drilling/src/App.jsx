// import './App.css'
// import Home from './components/Home'
// import { BioProvider } from './components/UseContextHook'

// function App() {
//   return (
//     <>
//       <BioProvider >
//         <Home />
//       </BioProvider>
//     </>
//   )
// }

// export default App



import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import UserContext from './components/UseContextHook'

function App() {
  const [user,setUser] = useState("Love Kumar")
  return (
    <UserContext.Provider value={{user,setUser}}>
        <Home />
    </UserContext.Provider>
  )
}

export default App
