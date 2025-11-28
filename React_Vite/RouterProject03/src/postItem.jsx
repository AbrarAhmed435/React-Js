import { useParams,useNavigate,Link } from 'react-router-dom';
import apiRequest from './apiRequest';

export default function PostItem({ items ,setItems}) {


  const { id } = useParams();
  const post = items.find((item) => item.id === id);
  const navigate=useNavigate();

  if (!post) return <p>Post not found</p>;

  const handleDelete = async (id) => {
    const API_URL = "http://localhost:3500/items";
    setItems(items.filter((item) => item.id != id));
   

    const deleteOptions = {
      method: "DELETE",
    };

    const reqUrl = `${API_URL}/${id}`;
    const result = await apiRequest(reqUrl, deleteOptions);
    if (result) setFetchError(result);

    if (!result) {
        setItems(items.filter((item) => item.id !== id));
        navigate('/');
      } else {
        setFetchError(result);
      }

  };

  return (
    <div>
      <h2>{post.name}</h2>
      <p> {post.content}</p>
       <button 
       className='deletebutton'
       onClick={()=>handleDelete(post.id)}
       >Delete</button>
       <Link to={"/home/edit/"+id}><button className='editbutton'>Edit</button></Link>
    </div>
  );
}
