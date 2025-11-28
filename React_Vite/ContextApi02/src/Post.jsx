import { useState } from "react";
import api from "./api/Posts";
import { useContext } from "react";
import DataContext from "./Context/DataContext";

export default function Post() {
  const { items, setItems } = useContext(DataContext);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!name.trim() || !content.trim()) {
      setSubmitError("Both fields are required.");
      return;
    }

    // Generate new ID based on max existing ID
    const id = items.length
      ? (Math.max(...items.map((item) => Number(item.id))) + 1).toString()
      : "1";

    const newPost = { id, name: name.trim(), content: content.trim() };

    try {
      const res = await api.post("/items", newPost);
      setItems([...items, res.data]);

      // Clear form
      setName("");
      setContent("");
    } catch (err) {
      console.error("Post creation failed:", err.message);
      setSubmitError("Failed to create post. Try again.");
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "blue" }}>Add New Post 📮</h2>

      <form onSubmit={handleSubmit} className="postform">
        <input
          type="text"
          placeholder="Enter name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {submitError && (
        <p style={{ color: "red", textAlign: "center" }}>{submitError}</p>
      )}
    </div>
  );
}
