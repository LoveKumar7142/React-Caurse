import { useState } from "react";


const RegistrationForm = () => {
    const [firstname,setFirstname] = useState('');
    const [lastname,setLastname] = useState('');
    const [email,setEmail] = useState('');
    const [phonenumber,setPhonenumber] = useState('');
    const [password,setPassword] = useState('');

    const handleFormValue = (event) => {
        const {name,value} = event.target;
        switch(name) {
            case 'firstname':
                setFirstname(value);
                break;
            case 'lastname':
                setLastname(value);
                break;
            case 'email':
                setEmail(value);
                break;
            case 'phonenumber':
                setPhonenumber(value);
                break;
            case 'password':
                setPassword(value);
                break;
            default:
                return;
        }
    }

    const handleSubmit = (event) =>{
        event.preventDefault();
        const data = {
            firstname,
            lastname,
            email,
            phonenumber,
            password
        }

        console.log(data);

        setFirstname('');
        setLastname('');
        setEmail('');
        setPhonenumber('');
        setPassword('');

        event.target.reset(); // to clear the form after submission
    }
    return (
        <>
        <h1>It is not the good way to create Registration form</h1>
         <p>hello i am <span style={{color : "skyblue"}}>{firstname===""? "firstname":firstname} {lastname===""? "lastname":lastname}</span>. My email is <span style={{color : "skyblue"}}>{email===""? "email":email}</span> and my phone number is <span style={{color : "skyblue"}}>{phonenumber === ""? "Phone Number":phonenumber}</span></p>
         <h1>Registration Form</h1>
            <h1>Sign Up</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="firstname">First Name : </label>
                <input type="text" name="firstname" placeholder="Enter your First name" value={firstname} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="lastname">Last Name : </label>
                <input type="text" name="lastname" placeholder="Enter your Last name" value={lastname} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="email">Email : </label>
                <input type="email" name="email" placeholder="Enter your Email" value={email} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="phonenumber">Phone Number : </label>
                <input type="phone" name="phonenumber" placeholder="Enter your Phone number" value={phonenumber} onChange={handleFormValue} required/>
                <br />

                <label htmlFor="password">Password : </label>
                <input type="password" name="password" placeholder="Enter your password" value={password} onChange={handleFormValue} required/>
                <br />

                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default RegistrationForm

