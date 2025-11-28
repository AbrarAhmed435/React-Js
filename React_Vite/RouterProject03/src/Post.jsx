import { useState } from "react";
import apiRequest from "./apiRequest";

export default function Post({ items, setItems }) {
  const API_URL = "http://localhost:3500/items";
  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !content) return;
    console.log(items);
    const id = items.length
      ? (Math.max(...items.map((item) => Number(item.id))) + 1).toString()
      : "1";

    const mynewItem = { id, name, content };
    const newItems = [...items, mynewItem];
    setItems(newItems);
    setName("");
    setContent("");

    const postOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(mynewItem),
    };

    const result = await apiRequest(API_URL, postOptions);
    if (result) console.log(result);
  };

  return (
    <div>
        <h2 style={{textAlign:'center',color:'blue'}}>Add new Post📮</h2>
      <form onSubmit={handleSubmit} className="postform">
        <input
          type="text"
          placeholder="Enter name.."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Content.."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
