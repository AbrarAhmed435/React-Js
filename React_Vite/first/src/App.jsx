
import { useState } from "react";
import Header from "./Header";
import useToogle from "./useToggle";

function App(){

  const [value,toggleValue]=useToogle(true);

  return(
<div>
   <button onClick={toggleValue}>Togggle</button>
      <button onClick={()=>toggleValue(false)}>Hide</button>
      <button onClick={()=>toggleValue(true)}>Show</button>
      {value? <h1>Hello</h1>:null}
 
</div>
  )
}

export default App;
