import { useState } from "react";
import useToogle from "./useToggle";
import CollegeData from "./CollegeData";
import { SubjectContext } from "./ContextData";

function App() {
  const [value, toggleValue] = useToogle(true);
  const [subject, setSubject] = useState("English");

  return (
    <div>
      <button onClick={toggleValue}>Togggle</button>
      <button onClick={() => toggleValue(false)}>Hide</button>
      <button onClick={() => toggleValue(true)}>Show</button>
      {value ? <h1>Hello</h1> : null}

      <div style={{ background: "yellow", padding: "20px" }}>
        <select onChange={(e) => setSubject(e.target.value)}>
          <option value="English">English</option>
          <option value="Math">Math</option>
          <option value="Urdu">Urdu</option>
          <option value="Science">Science</option>
        </select>
        <SubjectContext.Provider value={subject}>
          <h2>Context APi</h2>
          <CollegeData />
        </SubjectContext.Provider>
      </div>
    </div>
  );
}

export default App;
