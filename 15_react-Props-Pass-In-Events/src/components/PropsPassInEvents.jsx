import { HandleProps } from'./HandleProps';
export const PropsPassInEvent = () =>{
    const HandleWelcome = (user) => {
        alert(`Hello ${user}`)
    }

    const HandleHow = (user , How) =>{
        alert(`Hello ${user} ${How}`);
    }

    const HandleMouseEvent = (mouse) => {
        alert(`Mouse`);
    }
    return (<>
        <HandleProps 
        MyOnClick = {() => HandleWelcome("Love")}  
        MyonClick2 = {() => HandleHow("Love",'How Are You')}
        MyMouseEvent = {() => HandleMouseEvent("Mouse is clecked")}/>
        
    </>)
}