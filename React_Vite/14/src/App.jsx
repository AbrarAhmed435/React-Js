import { useState } from "react";

function App(){
  const [color,setColor]=useState('#000000');

   const hex=['1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'];
   const generateCode=()=>{
    let code="#";
    console.log(code)
    for(let i=0;i<6;i++){
      let i=Math.floor(Math.random()*15);
      code+=hex[i];
    }
    console.log(code)
    setColor(code);
   }

  return(
<div className="box" style={{background:color}}>
  <button onClick={generateCode}>click to change background</button>
  <h3>{color}</h3>
  </div>
  )
}

export default App;
