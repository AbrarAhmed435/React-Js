import { useState } from "react";

export default function Addmember({ userData ,setUserData}) {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!name.trim()||!email.trim()||!age.trim()) return ;
    
    const newList=[
        ...userData,
        {
            name:name.trim(),
            email:email.trim(),
            age:age.trim(),
            id: Math.max(0, ...userData.map(user => user.id)) + 1

        },
    ];
    setUserData(newList);
    setName('');
    setAge('');
    setEmail('');

  };

  return (
    <div>
      <h3>Add new user</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Age..."
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <br />
        <button 
        type='submit'>➕</button>
      </form>
    </div>
  );
}
