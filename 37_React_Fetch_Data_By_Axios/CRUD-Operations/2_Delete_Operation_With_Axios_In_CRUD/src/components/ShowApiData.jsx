import { useEffect, useState } from "react"
import { deleteApi, getAPI } from "../api/GetAndDeleteData"
const ShowApiData = () => {
    const [data,setData] = useState([])
    const getApiData = async() => {
        try{
            const res = await getAPI()
            setData(res.data)
            console.log(res.data)
        }
        catch(err){
            console.log(err)
        }

    }
    useEffect(() => {
        getApiData()
    },[])


    // Handle Delete Button
    const handleDeleteBtn = async(id) => {
        try{
            const res = await deleteApi(id)
            if(res.status === 200){
                alert("Deleted Successfully")
                const newUpdatedPosts = data.filter((currPost) => {
                    return currPost.id !== id;
                })
                setData(newUpdatedPosts)
            }else{
                alert("Error in Deleting")
            }
        }catch(err){
            console.log(err)
        }

    }
  return (
    <ol className="list-decimal list-inside grid grid-cols-3 gap-5 col-span-3 bg-gray-900 px-5">
      {
        data.map((item)=>{
            return(
                <li key={item.id} className="mb-5 border-l-2 border-white-500 p-5 rounded-md shadow-md bg-slate-800 text-white">
                    <h1 className="inline">{item.title}</h1>
                    <p className="block py-5">{item.body}</p>
                    
                    <button className="mr-5 border-2 border-white px-5 py-1 bg-green-700">Edit</button>
                    <button className="mr-5 border-2 border-white px-5 py-1 bg-red-700" onClick={ () => handleDeleteBtn(item.id)}>Delete</button>
                </li>
            )
        })
      }
    </ol>
  )
}

export default ShowApiData