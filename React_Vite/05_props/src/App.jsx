import { useState } from "react";
import User from "./User";
import User2 from "./User2";
import Wrapper from "./Wrapper";

function App(){
  let [student,setStudent]=useState("Abrar");

  let useObject={
    name:"Abrar",
    age:"21",
    email:"abrar@gmail.com"
  }

  return(
<div>
 <User
 user={useObject}
 student={student}
 setStudent={setStudent}
 />
 <User2
 name="Abrar"
 />
 <User2
 name="Ahmed"
 />
 <Wrapper><h3 style={{color:'aqua'}}>Hello from App.jsx</h3></Wrapper>
</div>
  )
}

export default App;


