import { useParams, useNavigate, Link } from "react-router-dom";
import apiRequest from "./apiRequest";
import api from "./api/Posts";
import { useContext } from "react";
import DataContext from "./Context/DataContext";

export default function PostItem() {
  const { id } = useParams();
  const { items, setItems } = useContext(DataContext);
  const post = items.find((item) => item.id === id);
  const navigate = useNavigate();

  if (!post) return <p>Post not found</p>;

  const handleDelete = async (id) => {
    try {
      await api.delete(`/items/${id}`);
      setItems(items.filter((item) => item.id !== id));
      navigate("/");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div>
      <h2>{post.name}</h2>
      <p> {post.content}</p>
      <button className="deletebutton" onClick={() => handleDelete(post.id)}>
        Delete
      </button>
      <Link to={"/home/edit/" + id}>
        <button className="editbutton">Edit</button>
      </Link>
    </div>
  );
}
