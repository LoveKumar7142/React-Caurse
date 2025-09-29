import { useState } from "react"

const UseStateIncrementDecrement = () => {
    const [count, setCount] = useState(0);
    const [steps, setSteps] = useState(1);

    const handleIncrement = () => {
        setCount((prevCount) => prevCount + steps);
    }
    const handleDecrement = () => {
        setCount((prevCount) => prevCount - steps);
    }
    const handleReset = () => {
        setCount(0);
        setSteps(1);
    }
    return (
        <div>
            <h1>UseState Count Increment Decrement and Reset By any value</h1>

            <h2>Count : {count}</h2>

            <div className="steps">
                <h2>
                    <label htmlFor="steps">Step : </label>
                        <input type="number" value={steps<=0?'' : steps} onChange={(e) => setSteps(Number(e.target.value))} style={{ padding: "5px" }}placeholder="Enter the value"/>
                    </h2>

            </div>

            <div className="buttons" style={{ margin: "30px 0" }}>
                <button onClick={handleIncrement} style={{ margin: "0 10px" }} disabled = {count >= 100}>
                    Increment
                </button>
                <button onClick={handleDecrement} style={{ margin: "0 10px" }} disabled = {count <=0}>
                    Decrement
                </button>
                <button onClick={handleReset} style={{ margin: "0 10px" }}>
                    Reset
                </button>
            </div>
        </div>
    )
}

export default UseStateIncrementDecrement
