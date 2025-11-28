/* import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello</h1>
    </>
  )
}

export default App
 */

import { useState } from "react";

function App() {
  const [person, setPerson] = useState("Abrar");
  function handleNameChange() {
    const names = ["ahmed", "ali", "khan"];
    const int = Math.floor(Math.random() * 3);
    setPerson(names[int]);
  }

  return (
    <div>
      <button
      onClick={handleNameChange}>click me to change name👆</button>
      <p>Hello i am {person}</p>
    </div>
  );
}

export default App;
