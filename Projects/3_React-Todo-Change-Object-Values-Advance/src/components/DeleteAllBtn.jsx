
import PropTypes from 'prop-types'
const DeleteAllBtn = ({ setStoreTask }) => {
    const deleteAll=()=>{
        setStoreTask([]);
    }
    return (
        <>
            <button onClick={deleteAll} className='clean-all'>Clean All</button>
        </>
    )
}

DeleteAllBtn.propTypes = {
    setStoreTask: PropTypes.func
}

export default DeleteAllBtn
