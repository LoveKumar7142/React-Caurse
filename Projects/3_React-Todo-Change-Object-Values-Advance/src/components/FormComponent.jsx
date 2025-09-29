import PropTypes from 'prop-types'
import { useState } from 'react'
import { setLocalStorageTodoData } from './TodoLocalStorage'

const FormComponent = ({storeTask,setStoreTask}) => {
    const [inValue, setInValue] = useState({})

    const handleInputBtn = (value) => {
        setInValue({id: value, content: value , change : false})
    }


    const handleSubmitData = (event) => {
        const {id , content,change} = inValue;
        event.preventDefault();

        if (!content) return;

        // its not worl in object array so we can use find method
        // if (storeTask.includes(inValue)) {
        //     setInValue('');
        //     return;
        // }

        const updateCheckValuePresentOrNot = storeTask.find((currValue) => currValue.content === content);
        if (updateCheckValuePresentOrNot) {
            setInValue({id:"",content:"",change: false});
            return;
        }

        // Traditional implementation
        // setStoreTask((prev) => [...prev, {id:id, content:content, change:change}]);

        // New way to implement
        // both are same agar key or value ja same name ho to usa hun esa bhelikh sakte h ye ecmascript2015 me aya tha ook 
        setStoreTask((prev) => [...prev, {id, content, change}]);
        setInValue({id:"",content:"",change: false});
    }


    // yaha se mena localStorage me data store kar diya h
    setLocalStorageTodoData(storeTask)
    


    return (
        <>
            <form onSubmit={handleSubmitData}className='input-container'>
                <input type="text" value={inValue.content||""}  className='input-box' autoComplete='off' onChange={(event) => { handleInputBtn(event.target.value) }} />
                <button type="submit" className='sub-btn'>Add</button>
            </form>
        </>
    )
}

FormComponent.propTypes = {
    storeTask: PropTypes.array,
    setStoreTask: PropTypes.func,
    storage: PropTypes.string
}

export default FormComponent
