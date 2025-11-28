import { useState } from "react";
const Toggle=()=>{

    let [element,setElement]=useState("😂click to hide")
    let [status,setStatus]=useState("HIDE")
    
    const handleHide=()=>{
        if(status=="HIDE"){
      setElement("  ");
      setStatus("SHOW");
    }
    else{
        setElement("😂click to hide");
        setStatus("HIDE");
    }
}
    return (
    <div>
        <h1>{element}</h1>
        <button onClick={handleHide} >{status}</button>
    </div>
)
}

export default Toggle;

