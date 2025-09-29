import {useState} from 'react'


const DrivedState = () => {
  const [user,setUser] = useState([
    {name : 'John', age : 39},
    {name : 'Jane', age : 35},
    {name : 'Tom', age : 40}
  ])


  // Drived state
  // This data is drived by upper data that is a drived state 
  const userCount = user.length;

  // Updating drived state
  const userAverage = (user.reduce((acc,user) => acc+user.age,0))/userCount;
  
  return (
    <>
      {
        user.map((user, ind )=>{
          return (
            <div key ={ind}>
              {user.name} - {user.age} years old

            </div>
          )
        })
      }
      <h2>Total Users is {userCount}</h2>
      <h2>Average Age is {userAverage}</h2>
    </>
  )
}

export default DrivedState;
