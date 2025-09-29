import { useState } from "react"
import { MdCheck ,MdDelete} from "react-icons/md";


const Todo = () => {
    const [inputValue,setInputValue] = useState('')
    const [storeValue,setStoreValue] = useState([])
    

    const handleChangeValue = (value) =>{
        setInputValue(value);
    }
    const handleClickEvent = (event) =>{
        // event.preventDefault(); ka use hum kisi bhi default behavior ko rokne ke liye karte hain jo kisi event ke saath by default hota hai.
        event.preventDefault();
        if(!inputValue) return;
    
        // .includes() ek JavaScript method hai jo check karta hai ki kya ek value kisi string ya array ke andar exist karti hai ya nahi. Agar milti hai toh true return karta hai, nahi toh false

        if(storeValue.includes(inputValue)){
            setInputValue('');
            return;
        }

        // ...prevValue spread operator ka use existing values ko copy karne ke liye hota hai, taaki naye values add karte waqt purane values overwrite na ho aur state ya object ki structure maintain rahe.
        setStoreValue((prevValue) => [...prevValue,inputValue])
        setInputValue('');
    }

    const list_Style = {
        listStyleType: 'none',
        backgroundColor: '#fff',
        color: '#000',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width:'15rem',
        padding :'12px',
        borderRadius : '25px',
        margin: '10px 0',
        
    }


    return (
        <>
            <h1>Todo List</h1>
            <section>
                <form onSubmit={handleClickEvent}>
                    <input type="text" value={inputValue} onChange={(event)=>handleChangeValue(event.target.value)}/>
                    <button type="submit">Add</button>
                </form>
            </section>
            <section>
                <ul>
                    {storeValue.map((currEle,index)=>{
                        return<li key={index} style={list_Style}>
                            {currEle}
                            <button style={{backgroundColor:'green'}}><MdCheck /></button>
                            <button style={{backgroundColor:'red'}} ><MdDelete  /></button>
                            </li>
                    })}
                </ul>
            </section>
        </>
    )
}

export default Todo
