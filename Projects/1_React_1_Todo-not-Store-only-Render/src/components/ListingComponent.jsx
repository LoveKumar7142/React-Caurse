
import PropTypes from 'prop-types'
import { MdCheck, MdDelete } from "react-icons/md"
const ListingComponent = ({storeTask,setStoreTask}) => {
    
    const handleDeletebtn=(value)=>{
        // console.log(value)
        const updatedElem = storeTask.filter((currValue)=>!(currValue===value))
        setStoreTask(updatedElem)          
    }
    return (
        <>

            <ul>
                {storeTask.map((currElem, index) => {
                    return <li key={index}>
                        {currElem}
                        <button ><MdCheck /></button>
                        <button onClick={() => { handleDeletebtn(currElem) }}><MdDelete /></button>
                    </li>
                })}
            </ul>

        </>
    )
}

ListingComponent.propTypes = {
    storeTask: PropTypes.array,
    setStoreTask: PropTypes.func
}

export default ListingComponent
