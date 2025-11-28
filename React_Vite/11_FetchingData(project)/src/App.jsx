import { useState, useEffect } from "react";

function App() {
  const [colorPost, setColorPost] = useState("green");
  const [colorUser, setColorUser] = useState("black");
  const [colorComments, setColorComments] = useState("black");

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const handleUser = async () => {
    setColorComments("black");
    setColorUser("green");
    setColorPost("black");

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setPosts(data);
  };
  const handlePosts = async () => {
    setColorComments("black");
    setColorUser("black");
    setColorPost("green");
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    setPosts(data);
  };
  const handleComments = async () => {
    setColorComments("green");
    setColorUser("black");
    setColorPost("black");
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments"
    );
    const data = await response.json();
    setPosts(data);
  };

  return (
    <div>
      <header className="header">
        <button onClick={handlePosts} style={{ background: colorPost }}>
          Posts
        </button>
        <button onClick={handleUser} style={{ background: colorUser }}>
          Users
        </button>
        <button onClick={handleComments} style={{ background: colorComments }}>
          comments
        </button>
      </header>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{JSON.stringify(post)}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
