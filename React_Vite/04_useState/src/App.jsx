import { useState } from "react";
import Counter from "./Counter";
import Toggle from "./Toggle";
import Color from "./Color";
import Password from "./Password";
import CharacterCounter from "./CharacterCounter";

function App(){

  
  let fruits=["Apple🍎","Orange🍊","Banana🍌","kiwi🥝","grapes🍇","mango🥭"];
  
  let [fruit,setFruit]=useState(fruits[0]);
  let [name,setName]=useState('');
  
  
   const handleFruit=()=>{
    let i=Math.floor(Math.random()*6);
    console.log(i)
    setFruit(fruits[i]);
    
   }
  return(
<div>
<h1>{fruit}</h1>
<button onClick={handleFruit} >Change fruit name</button>
<Counter/>
<Toggle/>
<Color/>
<Password/>
<CharacterCounter/>
<h2><input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter your name..." /></h2>
<h3>{name.length}<button onClick={()=>setName('')}>Clear</button></h3>
<h3><input type="radio" onChange={()=>setFruit("Radio")}/></h3>
</div>
  )
}

export default App;

