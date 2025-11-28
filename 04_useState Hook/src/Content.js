import {useState} from 'react';

const Content = () =>{
    const [name,setName]=useState('Dave');
    const [count,setCount]=useState(0);

    const handleNameChange= () =>{
      const names=['Bob','Kevin','Dave'];
      const int=Math.floor(Math.random()*3);
      setName(names[int]);
    }
    const handleClick=()=>{
        setCount(count+1)
        setCount(count+1)
        console.log(count)
        /* function will reatain value of count that was brought to it until function ends */
    }
    const handleClick2=()=>{
        console.log(`current state is ${count}`)
    }
    const handleClick3=(e)=>{
        console.log(e.target.innerText)
    }
    return (
        <main>
            <p onDoubleClick={handleClick}>
                Hello {name}
            </p>
            <button onClick={handleNameChange}>Change Name</button>
            <button onClick={handleClick}>click it</button>
            <button onClick={handleClick2}>click it</button>
        </main>
    )
}

export default Content