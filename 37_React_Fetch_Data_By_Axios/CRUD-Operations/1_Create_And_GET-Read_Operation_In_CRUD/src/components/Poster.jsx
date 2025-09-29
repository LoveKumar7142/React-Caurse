import { useEffect, useState } from "react";
import { getPost } from "../api/GetApiData";

const Poster = () => {
  const [data,setData] = useState([])
  const getPostData = async() =>{
    const res = await getPost();
    console.log(res);
    setData(res.data)
  }
useEffect(() => {
    getPostData();
  },[])
     
  return (
    <ol className="list-decimal list-inside grid grid-cols-3 gap-5 col-span-3 bg-gray-900 px-5">
        {data.map((item)=>{
            return(
                <li key={item.id} className="mb-5 border-l-2 border-white-500 p-5 rounded-md shadow-md bg-slate-800 text-white">
                    <h1 className="inline">{item.title}</h1>
                    <p className="block py-5">{item.body}</p>
                    
                    <button className="mr-5 border-2 border-white px-5 py-1 bg-green-700">Edit</button>
                    <button className="mr-5 border-2 border-white px-5 py-1 bg-red-700">Delete</button>
                </li>
            )
        })}
    </ol>
  )
}

export default Poster
