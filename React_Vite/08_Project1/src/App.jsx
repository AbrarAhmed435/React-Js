
import { useState } from "react";
import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";

function App(){
  const [items,setItems]=useState([
    {
      id:1,
      checked:false,
      item:"Watermelons"
    },
    {
      id:2,
      checked:false,
      item:"Eggs"
    },
    {
      id:3,
      checked:false,
      item:"Fish"
    }
  ]);

  return(
<div>
<Header/>
<Content
items={items}
setItems={setItems}
/>
<Footer/>
</div>
  )
}

export default App;

