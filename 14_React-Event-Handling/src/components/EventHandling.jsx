export const EventHandling = () => {
    // function handleEventClick(){
    //     alert("Hey I am onClick Event");
    //     console.log(event);
    // }

    const handleEventClick = (event) => {
        alert("Hey I am onClick Event");
        console.log(event);
    }

    const handleWelcomeUser = (name, strings) => {
        alert(`Welcome ${name} ${strings}`);
    }    
    return (
        <>
            <button onClick={handleEventClick}>
                Click Me!
            </button>


            {/* passing argument in button click  */}
            
            {/* This is wrong way  */}
            {/* <button onClick={handleWelcomeUser("Love")}>
                click Me 2
            </button> */}

            {/* passing argument in button click using arrow function  */}
            {/* This is correct way  */}
            <button onClick={() => handleWelcomeUser("Love", "How are You")}>
                click Me 2
            </button>
        </>
    )
}
