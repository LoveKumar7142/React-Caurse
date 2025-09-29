import { useState } from "react"
import FormComponent from "./FormComponent"
import TimeDateComponent from "./TimeDateComponent"
import ListingComponent from "./ListingComponent"
import DeleteAllBtn from "./DeleteAllBtn"



const MainComponent = () => {
    const [storeTask, setStoreTask] = useState([])
    const [updatetimeDate,setUpdateTimeDate] = useState('')
    return (

        <>
            <h1>Todo List</h1>
            <TimeDateComponent updatetimeDate={updatetimeDate} setUpdateTimeDate={setUpdateTimeDate}/>
            <FormComponent storeTask={storeTask} setStoreTask={setStoreTask} />
            <ListingComponent storeTask={storeTask} setStoreTask={setStoreTask}/>
            <DeleteAllBtn setStoreTask={setStoreTask} />
            
        </>
    )
}

export default MainComponent;
