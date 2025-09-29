// import {createContext } from "react"

// export const BioContext = createContext();

// export const BioProvider = ({children}) => {
//   const myName = "Love";
//   const myAge = 30;
//   return (
//     <>
//          <BioContext.Provider value={{myName, myAge}}>
//           {/* Your component here */}
//           {children}
//          </BioContext.Provider>
//     </>
//   )
// }


//Second Way

import { createContext } from "react";
const UserContext = createContext();

export default UserContext;

