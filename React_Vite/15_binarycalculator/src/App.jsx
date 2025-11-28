import { useState } from "react";

function App() {
  const [decimal, setDecimal] = useState();
  const [binary, setBinary] = useState();

  const handleConversion = (e) => {
    e.preventDefault();
    const decimalNumber = parseInt(decimal, 10);
    if (!isNaN(decimalNumber)) {
      setBinary(decimalNumber.toString(2));
    } else {
      setBinary("Invalid input");
    }
    setDecimal();
  };

  return (
    <div>
      <form onSubmit={handleConversion}>
        <input
          type="number"
          placeholder="Enter Here..."
          value={decimal}
          onChange={(e) => setDecimal(e.target.value)}
        />
        <button type="submit">Convert</button>
      </form>
      <h2>Converted value is: {binary}</h2>
    </div>
  );
}

export default App;

function Fruit() {
  return <h1>Hello</h1>;
}
