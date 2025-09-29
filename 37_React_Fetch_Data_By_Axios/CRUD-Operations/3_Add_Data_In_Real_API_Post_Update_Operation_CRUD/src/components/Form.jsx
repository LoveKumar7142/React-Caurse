import { useState } from "react"
import { AddData } from "../api/AddDataGetApi";
import TypeProps from "prop-types";

const Form = ({ data, setData }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: ""
  })

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddData((prevData) =>{
      return {
        ...prevData,
        [name] : value
      }
    })
  }

  const addPostData = async () => {
    try{
        const res = await AddData(addData);
        console.log(res)
        if(res.status === 201){
          alert("Data Added Successfully")
          setData([...data, res.data])
          setAddData({
            title: "",
            body: ""
          })
        }
    }catch(err){
      console.log(err);
    }
  }
  const handleFormSubmit = (e) => {
    e.preventDefault();
    addPostData();
  }
  return (
    <form  onSubmit={handleFormSubmit}>
      <div className="flex flex-row  gap-x-6 justify-center items-center py-8 bg-gray-900">
        <div>
          <label htmlFor="title"></label>
          <input type="text" className="p-2 rounded-lg" autoComplete="off" id="title" name="title" placeholder="Add Title" value={addData.title} onChange={handleInputChange}/>
        </div>
        <div>
          <label htmlFor="body"></label>
          <input type="text" className="p-2 rounded-lg" autoComplete="off" id="body" name="body" placeholder="Add Body" value={addData.body} onChange={handleInputChange}/>
        </div>
        <button type="submit" className="px-6 py-2 rounded-lg bg-slate-400">Add</button>
      </div>
    </form>
  )
}
Form.propTypes = {
  data: TypeProps.array,
  setData: TypeProps.func
}

export default Form
