import { useEffect, useRef } from "react";
import { Form, useActionData } from "react-router-dom"

export const ContactData = async({request})=>{
    try{
        const res = await request.formData();
        const data = Object.fromEntries(res);
        console.log(data);
        // return null;
        return {success : true}
    }catch(err){
        console.log(err.message);
        return {success : false}
    }
}

export const Contact = () => {
    const formRef = useRef(null);
    const actionData = useActionData()
    useEffect(() =>{
        if(actionData?.success){
            formRef.current.reset()
            alert('Form submitted successfully')
        }else if(actionData?.success === false){
            alert('Form submission failed')
        }
    })
    return (
        <>
            <div>
                <h1>Contact</h1>
                <h3>Get in touch with us.</h3>

            </div>
            <div>
                <Form method="post" action="/contact" id="contact-form" ref={formRef}>
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" id="name" autoComplete="off" placeholder="Enter your full name" required />
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="email" autoComplete="off" placeholder="abc@email.com" required />
                    </div>
                    <div>
                        <label htmlFor="message">Message</label>
                        <textarea name="message" id="message" cols="30" rows="10" required></textarea>
                    </div>
                    <div>
                        <button type="submit">Send</button>
                    </div>

                </Form>

            </div>
        </>
    )
}
export default Contact
