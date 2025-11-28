import { useState } from "react";
import { useParams ,useNavigate} from "react-router-dom"; // correct import for web apps
import apiRequest from "./apiRequest";
import api from './api/Posts';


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
    const updatedItem={id,name:newname,content:newcontent};


    try{
      const res=api.put(`/items/${id}`,updatedItem);
      setItems(items.map(item=>item.id===id?{...res.data}:item));
      setName('');
      setContent('');
    }catch(err){
      console.log(err.message);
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

        <button type="submit">Edit</button>
      </form>
    </div>
  );
}
