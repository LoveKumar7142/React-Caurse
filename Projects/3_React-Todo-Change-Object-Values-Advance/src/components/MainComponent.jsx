import { useState } from "react"
import FormComponent from "./FormComponent"
import TimeDateComponent from "./TimeDateComponent"
import ListingComponent from "./ListingComponent"
import DeleteAllBtn from "./DeleteAllBtn"
import { getLocalStorageTodoData } from './TodoLocalStorage'
import "./TodoCssFile.css"

// Ye humne TodoLocalStorage se pass kiya h ook 

// const storage = 'storageTask';
// const getLocalStorageTodoData = () =>{
//     const localData = localStorage.getItem(storage);
//     return localData ? JSON.parse(localData) : [];
// }
const MainComponent = () => {
    const [storeTask, setStoreTask] = useState(()=>getLocalStorageTodoData()||[]);

    return (

        <section className="flex flex-col justify-center items-center h-screen bg-[#111010]">
            <h1 className="text-white text-4xl mb-4">Todo List</h1>
            <TimeDateComponent />
            <FormComponent storeTask={storeTask} setStoreTask={setStoreTask} />
            <ListingComponent storeTask={storeTask} setStoreTask={setStoreTask}/>
            <DeleteAllBtn setStoreTask={setStoreTask} />
            
        </section>
    )
}

export default MainComponent;
