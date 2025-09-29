import { useState } from "react"

const ContactForm = () => {
    const [username,setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmitForm = (event) => {
        event.preventDefault()
        const contactData = {
            username,
            email,
            message
        }
        console.log(contactData);

        // Clear the form
        setUserName('')
        setEmail('')
        setMessage('')
  
    }
  return (
    <>
      <h1>Contact Form</h1>
      <form onSubmit={handleSubmitForm}>
        <h2><label htmlFor="username">User Name</label></h2>
        <input type="text" id="username" name="username" value={username} onChange={(e)=>setUserName(e.target.value)} required />
        <h2><label htmlFor="email">Email Address</label></h2>
        <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <h2><label htmlFor="message">Message</label></h2>
        <textarea id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default ContactForm
