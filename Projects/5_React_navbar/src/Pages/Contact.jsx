import ContactData from "../Json/Contact.json"
import './Css/contact.css'
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";

const Contact = () => {
  const MapIcon = {
    MdPlace : <MdPlace />,
    IoCallSharp : <IoCallSharp />,
    TbMailPlus : <TbMailPlus />
  }
  return (
    <>
      <div className="container">
        <div className="grid-columns">
          {ContactData.map((currData)=>{
            const {icon,title,detail} = currData;
            return(
            <>
              <div className="contact-data">
                <div className="icon">{MapIcon[icon]}</div>
                <div className="contact-text">
                  <p>{title}</p>
                  <p>{detail}</p>
                </div>
              </div>
            </>
          )})}
        </div>
      </div>
    </>
  )
}

export default Contact
