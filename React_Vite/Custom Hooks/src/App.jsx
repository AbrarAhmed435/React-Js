/*Hooks Rules: https://react.dev/reference/rules/rules-of-hooks */
/* https://nikgraf.github.io/react-hooks/ */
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
import UseWindowSize from "./hooks/useWindowSize";
import useAxiosFetch from "./hooks/useAxiosFetch";

function App() {
  const API_URL = "http://localhost:3500/items";

  const [items, setItems] = useState([]);


  const { width } = UseWindowSize();
   
  const {data,fetchError,isLoading}=useAxiosFetch('http://localhost:3500/items');

  useEffect(()=>{
    setItems(data);
  },[data]);

  return (
    <>
      <Header width={width} />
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
