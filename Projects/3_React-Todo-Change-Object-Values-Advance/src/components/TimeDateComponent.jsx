import PropTypes from 'prop-types'
import { useEffect, useState } from 'react'
const TimeDateComponent = () => {
    const [updatetimeDate,setUpdateTimeDate] = useState('')
    useEffect(() =>{
        const interval = setInterval(() => {
            const dateTime = new Date;
            const setDate = dateTime.toLocaleDateString();
            const setTime = dateTime.toLocaleTimeString();
            setUpdateTimeDate(`${setDate} - ${setTime}`)
        }, 1000);
        return () =>clearInterval(interval);
    })
  return (
    <>
        <h2>{updatetimeDate}</h2> 
    </>
  )
}

TimeDateComponent.propTypes = {
    updatetimeDate: PropTypes.string,
    setUpdateTimeDate: PropTypes.func
}

export default TimeDateComponent
