
import PropTypes from 'prop-types'
import { MdCheck, MdDelete } from "react-icons/md"
const ListingComponent = ({ storeTask, setStoreTask }) => {

    const handleDeletebtn = (value) => {
        // console.log(value)
        const updatedElem = storeTask.filter((currValue) => !(currValue.content === value))
        setStoreTask(updatedElem)
    }
    const handleCheckedbtn = (value) => {
        const updatedElem = storeTask.map((nowValue) => {
            if (nowValue.content === value) {
                return { ...nowValue, change: !nowValue.change }
            } else {
                return nowValue;
            }
        })
        setStoreTask(updatedElem);
    }

    return (
        <>

            <ul>
                {storeTask.map((currElem) => {
                    return <li key={currElem.id} className='list-item'>
                        <span style={{ textDecoration: currElem.change ? "line-through" : "none" }}>{currElem.content}</span>
                        <span className="react-btn">
                            <button onClick={() => handleCheckedbtn(currElem.content)}><MdCheck className='check-btn'/></button>
                            <button onClick={() => { handleDeletebtn(currElem.content) }}><MdDelete className='delete-btn'/></button>
                        </span>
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
