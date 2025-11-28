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

function App() {
  const API_URL = "http://localhost:3500/items";

  const [items, setItems] = useState([]);

  const [fetchError, setFetchError] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok)
          throw Error("Error:Did not received expected Data...");

        const listItems = await response.json();

        setItems(listItems);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    setTimeout(() => {
      (async () => await fetchItems())();
    }, 400);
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
