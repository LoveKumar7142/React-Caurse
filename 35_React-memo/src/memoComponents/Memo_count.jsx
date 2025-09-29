// import { memo, useRef } from "react"


// const Memo_count = () => {
//     const refcount = useRef(0);
//     console.log(refcount);
//   return (
//     <div>
//         <br />
//         <br />
//         <br />
//       <h2>This value : {refcount.current++} not re render if i click increment button by the help of react.memo ook </h2>
//     </div>
//   )
// }

// export default memo(Memo_count) ;


// export const Memo_count = memo(() => {
//     const refcount = useRef(0);
//     console.log(refcount);
//   return (
//     <div>
//         <br />
//         <br />
//         <br />
//       <h2>This value : {refcount.current++} not re render if i click increment button by the help of react.memo ook </h2>
//     </div>
//   )
// });
import { memo, useRef ,useState} from "react"

export const Memo_count = memo(() => {
    const refcount = useRef(0);
    const[count,setCount] = useState(0);

    const increment = () => {
        refcount.current++;
        setCount((prevCount) => prevCount + 1);
        console.log("Current Value:", refcount.current);
    };

    return (
        <div>
            <h2>This value: {refcount.current}</h2>
            <button onClick={increment}>Increment</button>
        </div>
    );
});

