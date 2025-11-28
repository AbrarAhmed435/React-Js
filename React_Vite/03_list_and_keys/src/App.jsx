/* import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello</h1>
    </>
  )
}

export default App
 */

import { useState } from "react";

import Content from "./Content.jsx";



function App() {



  const [items, setItems] = useState([
    {
      id: 1,
      checked: true,
      item: "One half pound bag of Cocoa Covered Almonds Unsalted",
    },
    {
      id: 2,
      checked: false,
      item: "Item 2",
    },
    {
      id: 3,
      checked: false,
      item: "Item 3",
    },
  ]);

    
  const setAndSaveItems = (newItems) => {
    setItems(newItems);
    localStorage.setList('shoppinglist', JSON.stringify(newItems));
  }

  return <div>
    <Content
    list={items}
    setList={setItems}
    />
  </div>;
}

export default App;

