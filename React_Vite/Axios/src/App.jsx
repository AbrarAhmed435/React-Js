import { useEffect, useState } from "react";
import Movie from "./Pages/Movie";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);
  const API = "https://jsonplaceholder.typicode.com/posts";

  const getMovieData = async () => {
    try {
      const res = await axios.get(API);
      console.log(res.data);
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMovieData();
  }, []);
  return (
    <div>
      <Movie data={data} setData={setData} />
    </div>
  );
}

export default App;
