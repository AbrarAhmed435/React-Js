import logo from './logo.svg';
import './App.css';

function App() {
  const name="Abrar"
  const handleNameChange= () =>{
    const names=['Bob','Kevin','Dave'];
    const int=Math.floor(Math.random()*3);
    return names[int];
  }
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to see what i change.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        {<p>Hello {handleNameChange()}</p>}
        <p>Hello {name}</p>
      <p>{"Abrar"}</p>
      <p>{[1,2,3,4]}</p> {/* curly braces says this is javscript expression */}
      <p>[1,2,3,4]</p>
      {/* objects and boolean doesn't render */}
      </header>
      
    </div>
  );
}

export default App;
