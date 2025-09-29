import { useState } from "react";


const RegistrationForm = () => {
    const [user,setUser] = useState({
        firstname: '',
        lastname: '',
        email: '',
        phonenumber: '',
        password: ''
    })
    
    const { firstname, lastname, email, phonenumber, password } = user;

    const handleFormValue = (event) => {
        const {name,value} = event.target;

        setUser({...user, [name]: value}); // yaha hum name attribute match krke value dal rahe h or ye name me closed brackets important h ook     
    }

    const handleSubmit = (event) =>{
        event.preventDefault();
        console.log(user);
        setUser({
            firstname: '',
            lastname: '',
            email: '',
            phonenumber: '',
            password: ''        
        });
    }

        
    return (
        <>
        <h1>It is not the good way to create Registration form</h1>
         <p>hello i am <span style={{color : "skyblue"}}>{firstname===""? "firstname":firstname} {lastname===""? "lastname":lastname}</span>. My email is <span style={{color : "skyblue"}}>{email===""? "email":email}</span> and my phone number is <span style={{color : "skyblue"}}>{phonenumber === ""? "Phone Number":phonenumber}</span></p>
         <h1>Registration Form</h1>
            <h1>Sign Up</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="firstname">First Name : </label>
                <input type="text" id="firstname" name="firstname" placeholder="Enter your First name" value={firstname} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="lastname">Last Name : </label>
                <input type="text" id="lastname" name="lastname" placeholder="Enter your Last name" value={lastname} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="email">Email : </label>
                <input type="email" id="email" name="email" placeholder="Enter your Email" value={email} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="phonenumber">Phone Number : </label>
                <input type="phone" id="phonenumber" name="phonenumber" placeholder="Enter your Phone number" value={phonenumber} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="password">Password : </label>
                <input type="password" id="password" name="password" placeholder="Enter your password" value={password} onChange={handleFormValue} required/>
                <br />

                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default RegistrationForm

