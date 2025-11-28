import { useState } from "react";

export default function Skills() {
  const [Skills, setSkills] = useState([]);
  const [gender, setGender] = useState("female");
  const [city,setCity]=useState('jammu');

  const handleSkills = (e) => {
    console.log(e.target.value, e.target.checked);
    if (e.target.checked) {
      setSkills([...Skills, e.target.value]);
    } else {
      setSkills([Skills.filter((item) => item != e.target.value)]);
    }
  };

  return (
    <div>
      <h3>Select your Skills</h3>
      <input
        type="Checkbox"
        onChange={(e) => {
          handleSkills(e);
        }}
        id="php"
        value="php"
      />
      <label htmlFor="php">PHP</label>
      <br></br>
      <input
        type="Checkbox"
        onChange={(e) => {
          handleSkills(e);
        }}
        id="js"
        value="js"
      />
      <label htmlFor="js">JS</label>
      <br></br>
      <input
        type="Checkbox"
        onChange={(e) => {
          handleSkills(e);
        }}
        id="node"
        value="node"
      />
      <label htmlFor="node">NODE</label>
      <br></br>
      <input
        type="Checkbox"
        onChange={(e) => {
          handleSkills(e);
        }}
        id="java"
        value="java"
      />
      <label htmlFor="java">JAVA</label>
      <h4>{Skills.toString()}</h4>
      <h2>Gender</h2>
      <input
        type="radio"
       
        id="male"
        onChange={(e)=>setGender(e.target.value)}
         name="gender"
        value={"male"}
        checked={gender == "male"}
      />
      <label htmlFor="male">Male</label>
      <input
        type="radio"
        name="gender"
        id="female"
        onChange={(e)=>setGender(e.target.value)}
        value={"female"}
        checked={gender == "female"}
      />
      <label htmlFor="female">female</label>
      <h4>slected gender is :{gender}</h4>
      <h3>SELECT CITY</h3>
      <select onChange={(e)=>setCity(e.target.value)} defaultValue={"jammu"}>
        <option value="srinagar">Srinagar</option>
        <option value="budgam">budgam</option>
        <option value="Shopain">Shopain</option>
        <option value="pulwama">pulwama</option>
        <option value="jammu">jammu</option>
      </select>
      <h5>selected city is :{city}</h5>
    </div>
  );
}
