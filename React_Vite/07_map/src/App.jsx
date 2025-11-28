import Addmember from "./Addmember";
import { useState } from "react";
import RemoveItem from "./RemoveItem";

function App() {
 
  const [userData,setUserData] = useState([
    {
      name: "Abrar",
      age: "29",
      email: "abrar@gmail.com",
      id: 1,
    },
    {
      name: "Ahmed",
      age: "21",
      email: "abrar1@gmail.com",
      id: 2,
    },
    {
      name: "mir",
      age: "29",
      email: "abarar@gmail.com",
      id: 3,
    },
  ]);

  return (
    <div>
      <h1>WITHOUT MAP</h1>
      <table border={1}>
        <thead>
          <tr>
            <td>Id</td>
            <td>name</td>
            <td>email</td>
            <td>age</td>
          </tr>
        </thead>
        <tbody>
          <td>1</td>
          <td>abrar</td>
          <td>abrar@gmailcom</td>
          <td>22</td>
        </tbody>
      </table>
      <h1>WITH MAP</h1>
      <table border={2}>
        <thead>
          <tr>
            <td>Id</td>
            <td>name</td>
            <td>email</td>
            <td>age</td>
          </tr>
        </thead>
        <tbody>
          {userData.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Addmember
      userData={userData}
      setUserData={setUserData}
      />
      <RemoveItem
      userData={userData}
      setUserData={setUserData}
      />
    </div>
  );
}

export default App;

function Fruit() {
  return <h1>Hello</h1>;
}
