// First Way 
// const users = [
//     { name: 'John', age: 50 },
//     { name: 'Mike', age: 30 },
//     { name: 'Alice', age: 45 },
//     { name: 'Bob', age: 25 },
//     { name: 'Emily', age: 55 },
//     { name: 'Daniel', age: 40 },
    
// ]
// const UsersData = () => {
//     return (
//         <>
//             <h1>Users Data</h1>
//             {
//                 users.map((CurUsers, userIndex) => {
//                     return (
//                         <div key={userIndex}>
//                             {CurUsers.name} - {CurUsers.age}
//                         </div>
//                     )
//                 })
//             }
//         </>
//     )
// }
// export default UsersData


// Second Way
import {useState} from 'react'
const UsersData = () => {

    const  [users, setusers] = useState([
        { name: 'John', age: 50 },
        { name: 'Mike', age: 30 },
        { name: 'Alice', age: 45 },
        { name: 'Bob', age: 25 },
        { name: 'Emily', age: 55 },
        { name: 'Daniel', age: 40 },
    ])
    return (
        <>
            <h1>Users Data</h1>
            {
                users.map((CurUsers, userIndex) => {
                    return (
                        <div key={userIndex}>
                            {CurUsers.name} - {CurUsers.age}
                        </div>
                    )
                })
            }
        </>
    )
}
export default UsersData
