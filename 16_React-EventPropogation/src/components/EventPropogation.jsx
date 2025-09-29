export const EventPropogation = () => {
    function handleGrandParent(){
        console.log("Cilcked GrandParent");
    }

    const handleParent = () =>{
        console.log("Cilcked Parent");
    }
    
    const handleChild = (event) => {
        event.stopPropagation();  // to stop the propagation of event to parent
        console.log("Cilcked Child");
    }

    function handleGrandParen_1(){
        console.log("Cilcked GrandParent");
    }

    const handleParent_1 = () =>{
        console.log("Cilcked Parent");
    }
    
    const handleChild_1 = () => {
        console.log("Child Clicked");
    }
      
    const grand_Style = {
        backgroundColor: "lightblue",
        cursor: "pointer",
        width: "800px",
        height: "500px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "Column"
    }
    const paren_Style = {
        backgroundColor: "red",
        cursor: "pointer",
        width: "500px",
        height: "300px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
        
    }
    const child = {
        backgroundColor: "yellow",
        color: "black"
    }
    return(
        <>

         {/* Bubbling Phase */}
         {/* If we can click on button so all the click button are called that is Bubbling Phase pahle chile fir parent then fir grand parent */}

            <div className="GrandParent" style = {grand_Style} onClick={handleGrandParent}>
                <h1>Grand Parent</h1>
                <div className="Parent" style = {paren_Style} onClick={handleParent}>
                    <h1>Parent</h1>
                    <button style = {child} onClick={handleChild}>
                        Click Me Es button ke function k aandar mena event.stopPropogation() lagaya h bubbling rokne ke liye but eske parent pr click krne pr eske garnd parent pr bhe click hoga 
                    </button>
                </div>
            </div>
         {/* Capturing Phase */}

         {/* If we can click on button so all the click button are called that is Capturing Phase pahle Grand parent fir parent then fir child */}

            <div className="GrandParent" style = {grand_Style} onClickCapture={handleGrandParen_1}>
                <h1>Grand Parent Capturing</h1>
                <div className="Parent" style = {paren_Style} onClickCapture={handleParent_1}>
                    <h1>ParentCapturing</h1>
                    <button style = {child} onClickCapture={handleChild_1}>
                        Click Me Capturing
                    </button>
                </div>
            </div>
        </>
    )
}