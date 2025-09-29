
import PropTypes from 'prop-types';
const ChildComponent = ({count,reset}) =>{
    return (<>
        <h1>Child Component</h1>
        <h3>Count is {count}</h3>
        <button onClick={()=>{reset(0)}}>Reset</button>
    
    </>
    )
}
 ChildComponent.propTypes = {
    count : PropTypes.number,
    reset : PropTypes.func
 }

 export default ChildComponent




