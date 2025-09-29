import { useEffect, useState } from "react"
import { MdCheck, MdDelete } from "react-icons/md"


const TodoAddTimeAndDate = () => {


    const [inputValue, setInputValue] = useState('')
    const [storeValue, setStoreValue] = useState([])
    const [dateTime, setDateTime] = useState('')
    const handleInputValue = (value) => {
        setInputValue(value);
    }
    const handleSubmitData = (event) => {
        event.preventDefault();

        if (!inputValue) return;
        if (storeValue.includes(inputValue)) {
            setInputValue('');
            return;
        }

        setStoreValue(prevVal => [...prevVal, inputValue])
        setInputValue('')
    }


    useEffect(() => {
        const interval = setInterval(() => {
            // Time And Date
            const now = new Date();
            const dateFormate = now.toLocaleDateString();
            const timeFormate = now.toLocaleTimeString();
            setDateTime(`${dateFormate} - ${timeFormate}`)
        }, 1000);

        return () => clearInterval(interval);
    }, [])


    const deleteOneElement = (value, index) => {
        // const index = storeValue.indexOf(value);
        // storeValue.splice(index,1);
        // console.log(storeValue)
        // console.log(value)
        console.log(index)


        // by using filter method 

        const updatedElem = storeValue.filter((currElm) => !(currElm === value))
        setStoreValue(updatedElem)
    }
    const DeleteAll = () => {
        setStoreValue([]);
    }
    return (
        <>
            <h1>Todo List</h1>
            <section>
                <h2>{dateTime}</h2>
            </section>
            <section>
                <form onSubmit={handleSubmitData}>
                    <input type="text" value={inputValue} onChange={(event) => { handleInputValue(event.target.value) }} />
                    <button type="submit">Add</button>
                </form>
            </section>
            <section>
                <ul>
                    {storeValue.map((currElm, index) => {
                        return <li key={index}>
                            {currElm}
                            <button style={{ backgroundColor: 'green' }}><MdCheck /></button>
                            <button style={{ backgroundColor: 'red' }} onClick={deleteOneElement(currElm, index) }><MdDelete /></button>
                        </li>
                    })}

                </ul>
            </section>
            <section>
                <button onClick={DeleteAll}>Clean All</button>
            </section>
        </>
    )
}

export default TodoAddTimeAndDate
