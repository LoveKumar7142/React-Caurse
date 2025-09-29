import { useState } from "react"
import "./Toggle.css";
import { IoIosSwitch } from "react-icons/io";
import { PiUserSwitchFill } from "react-icons/pi"


const Toggle = () => {
    const [isOn,setIsOn] = useState(false);


    const handleClickBtn = () => {
        setIsOn(!isOn);
    }

    const isOnClick = isOn? 'On' : 'Off';
    const ChangeBackground = {backgroundColor : !isOn ? '#7c7877' : 'rgb(10, 143, 10)'};
    const onClick = isOn? 'on-click' : 'off-click'
    const clickColor = {
      color: !isOn ? '#7c7877' : 'rgb(10, 143, 10)',
    }
  return (
    <center >
      <h1>Toggle Switch 
        <IoIosSwitch style={clickColor} />
        <PiUserSwitchFill style={clickColor} />
      </h1>
      <div className="toggle-switch " style = {ChangeBackground} onClick={handleClickBtn}>
        <div className= {`switch ${onClick}`}>
            <span>{isOnClick}</span>
        </div>
      </div>
    </center>
  )
}

export default Toggle
