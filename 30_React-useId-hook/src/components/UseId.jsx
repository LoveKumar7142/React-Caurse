import {useId} from "react";

const UseId = () => {
    const usernameID = useId()
    const passwordID = useId()
  return (
    <>
        <form>
            <label htmlFor={usernameID}>Usename : </label>
            <input type="text" id={usernameID} name="username" required />
            <br />
            <label htmlFor={passwordID}>Password : </label>
            <input type="password" id={passwordID} name="password" required />
            <button type="submit">Submit</button>
        </form>
    </>
  )
}

export default UseId
