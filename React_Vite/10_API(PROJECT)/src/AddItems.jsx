import { useState } from "react";
import apiRequest from "./apiRequest";

export default function AddItems({ items, setItems }) {
  const API_URL = "http://localhost:3500/items";
  const [newItem, setNewItem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;

    const id = items.length
      ? (Math.max(...items.map((item) => Number(item.id))) + 1).toString()
      : "1";

    const mynewItem = { id, checked: false, name: newItem };

    const newItems = [...items, mynewItem];
    setItems(newItems);
    setNewItem("");

    const postOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(mynewItem),
    };

    const result = await apiRequest(API_URL, postOptions);
    if (result) console.log(result); // optional error log
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Item name"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
