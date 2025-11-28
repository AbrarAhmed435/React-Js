import { Route, Routes } from "react-router";
import { useState, useEffect } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Home from "./Home";
import Post from "./Post";
import Footer from "./Footer";
import About from "./About";
import PostItem from "./postItem";
import EditPost from "./EditPost";
import DefaultPage from "./defaultPage";
import api from "./api/Posts";

function App() {
  const API_URL = "http://localhost:3500/items";

  const [items, setItems] = useState([]);

  const [fetchError, setFetchError] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  const fetchItems = async () => {
    try {
      const response = await api.get("/items");
      setItems(response.data);
      console.log(response)
      setFetchError(null); // reset error on success
    } catch (err) {
      setFetchError(err.message || "Unexpected Error");
    } finally {
      setIsLoading(false); // ✅ Make sure this is called
    }
  };
setInterval(()=>{
(async ()=> await fetchItems())()
},400)
}, []);



  return (
    <>
      <Header />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home items={items} fetchError={fetchError} isLoading={isLoading} />
          }
        />
        <Route
          path="/home/:id"
          element={<PostItem items={items} setItems={setItems} />}
        />
        <Route
          path="/home/edit/:id"
          element={
            <EditPost
              items={items}
              setItems={setItems}
              setFetchError={setFetchError}
            />
          }
        />
        <Route
          path="/post"
          element={<Post items={items} setItems={setItems} />}
        />
        <Route
          path="/about"
          element={<About items={items} setItems={setItems} />}
        />
        <Route path="*" element={<DefaultPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
