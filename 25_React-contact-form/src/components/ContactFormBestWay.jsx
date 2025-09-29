import { useState } from "react"

const ContactFormBestWay = () => {
    const [contactData,setContactData] = useState({
        username: '',
        email: '',
        message: ''
    })
    
    const {username, email, message} = contactData;

    const handleContactFormData = (event) => {
        const {name, value} = event.target;

        setContactData({...contactData, [name]:value})

    }

    const handleSubmitForm = (event) => {
        event.preventDefault();

        console.log(contactData)

        // Reset form after submission
        setContactData({
            username: '',
            email: '',
            message: ''
        })
  
    }

  return (
    <>
      <h1>Contact Form</h1>
      <form onSubmit={handleSubmitForm}>
        <h2><label htmlFor="username">User Name</label></h2>
        <input type="text" id="username" name="username" value={username} onChange={handleContactFormData} required />
        <h2><label htmlFor="email">Email Address</label></h2>
        <input type="email" id="email" name="email" value={email} onChange={handleContactFormData} required />
        <h2><label htmlFor="message">Message</label></h2>
        <textarea id="message" name="message" value={message} onChange={handleContactFormData} required></textarea>
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default ContactFormBestWay
