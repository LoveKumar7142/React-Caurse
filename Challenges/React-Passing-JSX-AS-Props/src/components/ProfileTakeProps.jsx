// export const ProfileTakeProps = (props) => {
//     console.log(props);
//     return (
//         <>
//             <h2>Name : {props.name}</h2>
//             <p>Age : {props.age}</p>
//             <div>{props.greeting}</div>
//             <div>{props.children}</div>

//         </>
//     )
// }
// export const ProfileTakeProps = (props) => {
//     const {name, age, greeting,children} = props;
//     return (
//         <>
//             <h2>Name : {name}</h2>
//             <p>Age : {age}</p>
//             <div>{greeting}</div>
//             <div>{children}</div>

//         </>
//     )
// }
export const ProfileTakeProps = ({name, age, greeting,children}) => {
    return (
        <>
            <h2>Name : {name}</h2>
            <p>Age : {age}</p>
            <div>{greeting}</div>
            <div>{children}</div>

        </>
    )
}