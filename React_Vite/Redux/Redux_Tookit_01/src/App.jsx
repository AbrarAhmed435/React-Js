/* https://redux-toolkit.js.org/introduction/getting-started */
import { useState } from "react";
import { Todo } from "./Todo";
import { useSelector } from "react-redux";


function App(){
  console.log(useSelector(state=>state.taskReducer.task))
 
  return(
<div>
<Todo/>
  
</div>
  )
}

export default App;
