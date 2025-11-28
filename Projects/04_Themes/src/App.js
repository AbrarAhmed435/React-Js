import LightDarkMode from './components/light_dark_mode';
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
      <LightDarkMode/>
    </div>
  );
}

export default App;
