import { useEffect, useState } from "react";

const React_useEffect = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("count : " + count);
  }, [count]);
  return (
    <>
      <h1>Count Increment</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Increment
      </button>
    </>
  );
};

export default React_useEffect;
