import { useState } from "react";
import Skills from "./Skills";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <h1>Controlled Components</h1>
      <form action="" method="get">
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
        <br></br>
        <br></br>
        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Pasword"
        />
        <br></br>
        <br></br>
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Email"
        />
        <br></br>
        <br></br>
        <Skills/>
        <button>Submit</button>
        <button onClick={()=>{setName('');setName('');setEmail('')}}>Clear</button>
        <h3>{name}</h3>
        <h3>{password}</h3>
        <h3>{email}</h3>
      
      </form>
    </div>
  );
}

export default App;
