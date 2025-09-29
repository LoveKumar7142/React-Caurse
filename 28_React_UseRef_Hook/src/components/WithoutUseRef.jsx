const WithoutUseRef = () => {
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const handleFormSubmit = (e) => {
        e.preventDefault();
        // console.log(username, email);
        console.log(username.value, email.value);
        // Reset form fields after submission
        // username.value = '';
        // email.value = '';
    }

    return (
        <>
        <h1>Hello This is Without useRef</h1>
            <form onSubmit={handleFormSubmit}>
                <input type="text" id="username" placeholder="Enter username" name="username" />
                <br />
                <br />
                <input type="text" id="email" placeholder="Enter email" name="email" />
                <br />
                <br />
                <button>Submit</button>
            </form>
        </>
    )
}

export default WithoutUseRef
