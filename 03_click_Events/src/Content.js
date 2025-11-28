const Content = () =>{
    const handleNameChange= () =>{
      const names=['Bob','Kevin','Dave'];
      const int=Math.floor(Math.random()*3);
      return names[int];
    }
    const handleClick=()=>{
        console.log("You clicked it ")
    }
    const handleClick2=(name)=>{
        console.log(`${name} was clicked`)
    }
    const handleClick3=(e)=>{
        console.log(e.target.innerText)
    }
    return (
        <main>
            <p onDoubleClick={(e)=>handleClick3(e)}>
                Hello {handleNameChange()}!
            </p>
            <button onClick={handleClick}>click it</button>
            <button onClick={()=>handleClick2('Abrar')}>click it</button>
            <button onClick={(e)=>handleClick3(e)}>click it</button>
        </main>
    )
}

export default Content