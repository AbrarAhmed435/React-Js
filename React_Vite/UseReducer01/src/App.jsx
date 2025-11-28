
import { useState } from "react";
import { ReducerComp } from ".";
import { CounterHistory } from "./CounterHistory";
import { ToDoList } from "./ToDo";
import { ShoppingCart } from "./ShoppingCart";

function App(){



  return(
<div>
<ReducerComp/>
<CounterHistory/>

<ToDoList/>
<ShoppingCart/>
</div>
  )
}

export default App;
