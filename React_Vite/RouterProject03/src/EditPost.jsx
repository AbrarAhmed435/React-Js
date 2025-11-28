import { useState } from "react";
import { useParams ,useNavigate} from "react-router-dom"; // correct import for web apps
import apiRequest from "./apiRequest";


export default function EditPost({ items, setItems,setFetchError }) {
  const { id } = useParams();
  const post = items.find((item) => item.id === id);
  const API_URL = "http://localhost:3500/items";

  const navigate=useNavigate();

  const [newname, setName] = useState(post?.name || "");
  const [newcontent, setContent] = useState(post?.content || "");

  const handleEdit = async (e) => {
    e.preventDefault();

    // Update state
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, name: newname, content: newcontent } : item
    );
    setItems(updatedItems);
    

    // Optional: send PATCH request to backend
    try {
      const updateOptions = {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newname, content: newcontent }),
      };
      const reqUrl = `${API_URL}/${id}`; // ensure API_URL is defined
      const result = await apiRequest(reqUrl, updateOptions);
      if (result?.error) {
        setFetchError(result.error); // optional error handler
      }
    } catch (err) {
      setFetchError(err.message); // optional error handler
    }
    navigate(`/home/${id}`)
  };

  if (!post) return <p>Post not found</p>;

  return (
    <div>
      <form onSubmit={handleEdit} className="edit">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          value={newname}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter new name..."
        /><br />

        <label htmlFor="content">Content</label>
        <input
          type="text"
          value={newcontent}
          onChange={(e) => setContent(e.target.value)}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
