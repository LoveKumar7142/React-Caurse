import { useEffect, useState } from "react"
import { DeleteData, GetData } from "../api/AddDataGetApi";
import Form from "./Form";

const PostOperationToAddData = () => {
    const [data, setData] = useState([]);

    const getApiData = async () => {
        try {
            const res = await GetData();
            console.log(res.data);
            setData(res.data);
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getApiData()
    }, [])

    const handleDeleteBtn = async (id) => {
        try {
            const res = await DeleteData(id);
            if (res.status === 200) {
                alert("Deleted Successfully")
                const newUpdatedData = data.filter((currData) => {
                    return currData.id !== id;
                })
                setData(newUpdatedData);;
            }
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <section className=" bg-gray-900">
            <Form data = {data} setData = {setData}/>

            <ol className="list-decimal list-inside grid grid-cols-3 gap-5 col-span-3 px-5">
                {
                    data.map((item) => {
                        return (
                            <li key={item.id} className="mb-5 border-l-2 border-white-500 p-5 rounded-md shadow-md bg-slate-800 text-white">
                                <h1 className="inline">{item.title}</h1>
                                <p className="block py-5">{item.body}</p>

                                <button className="mr-5 border-2 border-white px-5 py-1 bg-green-700">Edit</button>
                                <button className="mr-5 border-2 border-white px-5 py-1 bg-red-700" onClick={() => handleDeleteBtn(item.id)}>Delete</button>
                            </li>
                        )
                    })
                }
            </ol>
        </section>

    )
}

export default PostOperationToAddData
