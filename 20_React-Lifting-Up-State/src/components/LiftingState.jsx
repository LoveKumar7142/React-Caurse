import {useState} from 'react'
import PropTypes from 'prop-types'

const LiftingState = () => {
    const [inputValue, setInputValue] = useState("");
  return (
    <>
        {/* <h1>Lifting State Example</h1>
        <p>This is a simple example of lifting state up from child components.</p> */}

        <InputComponent inputValue={inputValue} setInputValue={setInputValue} />
       <DisplayComponent inputValue={inputValue} />
    </>
  )
}

export default LiftingState

export const InputComponent = ({inputValue, setInputValue}) =>{
    return (<>
        <input type="text" placeholder="Enter your name " value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
    </>)
}

export const  DisplayComponent = ({inputValue}) =>{
    return (<>
        <h1>Hello {inputValue}!</h1>
    </>)
}

InputComponent.propTypes = {
    inputValue: PropTypes.string,
    setInputValue: PropTypes.func
}

DisplayComponent.propTypes = {
    inputValue: PropTypes.string
}