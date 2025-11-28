const Content = () =>{
    const handleNameChange= () =>{
      const names=['Bob','Kevin','Dave','khan','Abrar','Boy'];
      const int=Math.floor(Math.random()*6);
      return names[int];
    }
    return (
        <main>
            <p>
                Hello {handleNameChange()}!
            </p>
        </main>
    )
}

export default Content;