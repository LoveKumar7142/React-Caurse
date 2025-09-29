import { useEffect, useState } from "react"
import { MdCheck, MdDelete } from "react-icons/md"


const DeleteElements = () => {
    const [inValue, setInValue] = useState('')
    const [storeTask, setStoreTask] = useState([])

    const [updatetimeDate,setUpdateTimeDate] = useState('')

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

    // Time and Date setInterva se data leak hone ke chances hote h eseliye hun useEffect ka use krte h clean krne ke liye 
    useEffect(() =>{
        const interval = setInterval(() => {
            const dateTime = new Date;
            const setDate = dateTime.toLocaleDateString();
            const setTime = dateTime.toLocaleTimeString();
            setUpdateTimeDate(`${setDate} - ${setTime}`)
        }, 1000);
        return () =>clearInterval(interval);
    })
    const handleDeletebtn=(value)=>{
        // console.log(value)
        const updatedElem = storeTask.filter((currValue)=>!(currValue===value))
        setStoreTask(updatedElem)
    }

    const deleteAll=()=>{
        setStoreTask([]);
    }

    return (

        <>
            <h1>Todo List</h1>
            <h2>{updatetimeDate}</h2>
            <section>
                <form onSubmit={handleSubmitData}>
                    <input type="text" value={inValue} onChange={(event) => { setInValue(event.target.value) }} />
                    <button type="submit">Add</button>
                </form>
            </section>
            <section>
                <ul>
                    {storeTask.map((currElem, index)=>{
                        return <li key={index}>
                            {currElem}
                            <button ><MdCheck /></button>
                            <button onClick={()=>{handleDeletebtn(currElem)}}><MdDelete /></button>
                        </li>
                    })}
                </ul>
            </section>
            <section>
                <button onClick={deleteAll}>Clean All</button>
            </section>
        </>
    )
}

export default DeleteElements;
