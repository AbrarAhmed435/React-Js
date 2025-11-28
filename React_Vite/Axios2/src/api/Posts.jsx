import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export async function getPost() {
  try {
    const res = await api.get("/posts");
    return res.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

//delete method

export  async function  deletePost(id){
  try{
  const res=await api.delete(`/posts/${id}`);
  return res.data;
  }catch(err){
    console.log(err);
    throw(err);
  }
}
