import axios from "axios";
import {getPost,deletePost} from "./api/Posts";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const getPostData = async () => {
    const res = await getPost();
    console.log(res);
    setData(res);
  };

  useEffect(() => {
    getPostData();
  }, []);

  const handleDelete=async (id)=>{
    try{
      await deletePost(id);
      const newData=data.filter(item=>item.id!==id);
      setData(newData);
    }catch(err){
      console.error(err);
    }
  }
  
  return (
    <div>
    <ul className="posts">
      {data.map((item)=>(
        <li key={item.id}>
          <p>{item.id}.</p>
          <p>{item.body}</p>
        <button className="delete" onClick={()=>handleDelete(item.id)}>Delete</button>
        <button className="edit">Edit</button>
        </li>
      ))}
    </ul>
    </div>
  );
}

export default App;
