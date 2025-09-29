import PropTypes from 'prop-types'
import { useState } from 'react'

const FormComponent = ({storeTask,setStoreTask}) => {
    const [inValue, setInValue] = useState('')
    const handleSubmitData = (event) => {
        event.preventDefault();

        if (!inValue) return;

        if (storeTask.includes(inValue)) {
            setInValue('');
            return;
        }
        setStoreTask((prev) => [...prev, inValue]);
        setInValue('');
    }
    return (
        <>
            <form onSubmit={handleSubmitData}>
                <input type="text" value={inValue} onChange={(event) => { setInValue(event.target.value) }} />
                <button type="submit">Add</button>
            </form>
        </>
    )
}

FormComponent.propTypes = {
    storeTask: PropTypes.array,
    setStoreTask: PropTypes.func
}

export default FormComponent
