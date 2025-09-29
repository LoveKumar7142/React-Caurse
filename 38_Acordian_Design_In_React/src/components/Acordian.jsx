import {useEffect,useState } from "react"
import faq from "../api/faq.json"
import FAQData from "./FAQData";

const Acordian = () => {
    const [data,setData] = useState([]);
    const [isActive,setIsActive] = useState(false);

    const handleBtn = (id) => {
        setIsActive((prevId) => ( prevId === id ? false : id))
      }

    useEffect(() => {
        setData(faq)
    },[])
    console.log(data)
  return (
    <ul>
        {
            data.map((curElem) =>{
                const {qno, question, answer} = curElem;
                return (
                    <FAQData key={qno} qno={qno} question={question} answer={answer} isActive = {isActive === qno} onToggle = {() => handleBtn(qno)} />
                )
            })
        }
    </ul>
  )
}

export default Acordian
