
import './App.css';
import StarRating from './components/star_rating';

function App() {
  const name="Abrar"
  const handleNameChange= () =>{
    const names=['Bob','Kevin','Dave'];
    const int=Math.floor(Math.random()*3);
    return names[int];
  }
  return (
    <div className="App">
        <StarRating/>
    </div>
  );
}

export default App;
