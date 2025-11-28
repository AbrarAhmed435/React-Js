import { useEffect, useState } from "react";
import Counter from "./Counter";


function App() {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(0);
  const [count,setCount]=useState(0);

  useEffect(() => {
    callOnce();
  }, [counter]);

  function callOnce() {
    console.log("CallOnce Function called" ,{counter});
  }

  return (
    <div>
      <h1>UseEffect</h1>
      <button onClick={() => setCounter(counter + 1)}>counter {counter}</button>
      <button onClick={() => setData(data + 1)}>Data {data}</button>
      <Counter
      count={count}
      />
      <button onClick={()=>setCount(count+1)}>Counter {count}</button>
    </div>
  );
}

export default App;
