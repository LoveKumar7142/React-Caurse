import { useState } from "react"

const LoginBestWay = () => {

  const [loginData,setLoginData] = useState({
    email: '',
    password: '',
  })

  const {email, password} = loginData;

  const handleLoginForm = () =>{


        const {name,value} = event.target;

        setLoginData({...loginData ,[name] : value})
  }
const handleSubmit = (event) =>{
    event.preventDefault();

    console.log(loginData);
    setLoginData({email: '', password: ''})
}
  
  return (
    <div>
      <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
        <h2><label htmlFor="email">Email </label></h2>
        <input type="email" id="email" name="email" value={email} onChange={handleLoginForm} required />
        <h2><label htmlFor="password">Password </label></h2>
        <input type="password" id="password" name="password" value={password} onChange={handleLoginForm} required />
        <br />
        <br />
        <button type="submit">Login</button>

      </form>
    </div>
  )
}

export default LoginBestWay
