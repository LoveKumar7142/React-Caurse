import { useState } from "react"

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const loginiData = {
      email,
      password,
    }
    console.log(loginiData)

    // Clear the form fields
    setEmail('')
    setPassword('')
  }
  return (
    <div>
      <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
        <h2><label htmlFor="email">Email </label></h2>
        <input type="email" id="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <h2><label htmlFor="password">Password </label></h2>
        <input type="password" id="password" name="password" value={password} onChange={(e)=> setPassword(e.target.value)} required />
        <br />
        <br />
        <button type="submit">Login</button>

      </form>
    </div>
  )
}

export default LoginForm
