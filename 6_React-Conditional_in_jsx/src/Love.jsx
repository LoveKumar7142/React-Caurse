const Conditional = () =>{
    const age = 20;
    // Ternary cinditional operator
    // return (
    //     <>
    //         {/* use turnary operator  */}
    //         <p>{age>=18 ? "valid":"Invalid"}</p>
    //     </>
    // )


    // it is if else

    // if(age >= 18){
    //     return (
    //         <p>This is Valid</p>
    //     )
    // }else{
    //     return (
    //         <p>This is Invalid</p>
    //     )
    // }


    // better than if else 

    // let canValid = "This is invalid";
    // if(age >= 18) canValid = "This is valid";
    // return (
    //     <p>{canValid}</p>
    // )
    


    // best way 
    const canValid = () =>{
        if(age >= 18) return "This is valid";
        return "This is invalid";
    }
    return (
        <p>{canValid()}</p>
    )

    // or using ternary operator
    // return (
    //     <p>{age >= 18? "This is valid" : "This is invalid"}</p>
    // )

    // or using logical operator
    // return (
    //     <p>{age >= 18 && "This is valid"}</p>
    // )
    
    // or using arrow function
    // return (
    //     <p>{() => age >= 18 && "This is valid"}</p>
    // )
    
    // or using const and let
    // let canValid = age >= 18? "This is valid" : "This is invalid";
    // return (
    //     <p>{canValid}</p>
    // )
    
    // or using const and let and ternary operator
    // const canValid = age >= 18? "This is valid" : "This is invalid";
    // return (
    //     <p>{canValid}</p>
    // )
    
    // or using const and let and ternary operator and arrow function
    // const canValid = () => age >= 18? "This is valid" : "This is invalid";
    // return (
    //     <p>{canValid()}</p>
    // )
    
    // or using const and let and ternary operator and arrow function and template literal
    // const canValid = () => `${age >= 18? "This is valid" : "This is invalid"}`;
    // return (
    //     <p>{canValid()}</p>
    // )
    
    // or using const and let and ternary operator and arrow function and template literal and const
    // const age = 20;
    // const canValid = () => `${age >= 18? "This is valid" : "This is invalid"}`;
    // return (
    //     <p>{canValid()}</p>
    // )
    
    // or using const and let and ternary operator and arrow function and template literal and const and export
    // const age = 20;
    // const canValid = () => `${age >= 18? "This is valid" : "This is invalid"}`;
    // export default canValid;
    
    // or using const and let and ternary operator and arrow function and template literal and const and export and default keyword
    // const age = 20;
    // const canValid = () => `${age >= 18? "This is valid" : "This is invalid"}`;
    // export default Conditional;
    
    // or using const and let and ternary operator and arrow function and template literal and const and export and default keyword and export keyword
    // const age = 20;
    // const canValid = () => `${age >= 18? "This is valid" : "This is invalid"}`;
    // export { canValid as default };
    
    // or using const and let and ternary operator and arrow function and template literal and const and export and default keyword and export keyword and named export
    // const age = 20;
    // const canValid = () => `${age >= 18? "This is valid" : "This is invalid"}`;
    // export { canValid as default };
    // export const validMessage = canValid;
    
    // or using const and let and ternary operator and arrow function and template literal and const and export and default keyword and export keyword and named export and default export
}

export default Conditional;