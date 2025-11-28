import { useState } from "react";

export default function RemoveItem({ userData, setUserData }) {
  const [id, setId] = useState("");

  const handleRemove = (e) => {
    e.preventDefault();
    const trimmedId = id.trim();
    if (!trimmedId) return;
  
    const numericId = parseInt(trimmedId);
    const exists = userData.some((item) => item.id === numericId);
  
    if (!exists) {
      alert(`No user found with ID: ${numericId}`);
      return;
    }
  
    setUserData(userData.filter((item) => item.id !== numericId));
    setId("");
  };
  

  return (
    <div>
      <h3>Remove Item</h3>
      <form onSubmit={handleRemove}>
        <input
          type="number"
          placeholder="Enter Id..."
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <button style={{ background: "wheat" }} type="submit">
          🗑️
        </button>
      </form>
    </div>
  );
}
