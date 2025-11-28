import { useState } from "react";

export default function Color(){
    let colors=['red', 'green', 'blue', 'orange', 'purple'];
    let [color,setColor]=useState(colors[0]);

    const handleColor=()=>{
        let i=Math.floor(Math.random()*5);
        setColor(colors[i]);
    }

    return (
        <div>
            <h1
            style={{color:color}}
            >Hello World!</h1>
            <button onClick={handleColor} >
                Change Text Color
            </button>
        </div>
    )
}