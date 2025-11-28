import { useState } from "react";

export default function CharacterCounter() {
  let [count, setCount] = useState(0);
  let [text,setText]=useState('')

  const handleCount=(value)=>{
   setCount()
  }

  return (
    <div>
      <textarea value={text} id="area" placeholder="Enter your text"
      onChange={(e)=>setText(e.target.value)}
      ></textarea>
      <p>{text.length}</p>
    </div>
  );
}
