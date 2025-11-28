import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handlePlus = () => {
    if (count < 20) setCount(count + 1);
  };

  const handleMinus = () => {
    if (count > 0) setCount(count - 1);
  };

  const handleReset = () => {
    if (count > 0) setCount(0);
  };
  return (
    <div>
      <h1>{count} [0,20]</h1>
      <button style={{ background: "green" }} onClick={handlePlus}>
        +
      </button>
      <button style={{ background: "red" }} onClick={handleMinus}>
        -
      </button>
      <button style={{ background: "yellow" }} onClick={handleReset}>
        reset
      </button>
    </div>
  );
};

export default Counter;
