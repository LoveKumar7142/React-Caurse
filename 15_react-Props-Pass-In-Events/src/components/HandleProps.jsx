export const HandleProps = (props) =>{
    const {MyOnClick , MyonClick2, MyMouseEvent} = props;
    return (<>
        <button onClick = {MyOnClick}>
            click me
        </button>
        <button onClick={MyonClick2}>
            CLick Me 2
        </button>
        <button onMouseEnter={MyMouseEvent}>
            plese come with mouse on that button
        </button>
    </>)
}