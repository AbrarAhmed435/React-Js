import { useSelector,useDispatch } from "react-redux";
import { useState,useEffect } from "react";
import { addTask,deleteTask,fetchTask } from "./store";

export const Todo = () => {

  const [task,setTask]=useState('');

  const tasks = useSelector((state) => state.task);
  ///console.log(state);

  const dispatch=useDispatch();


  const handleSubmit=(e)=>{
   e.preventDefault();
    if(!task.trim()) return ;
    dispatch(addTask(task));
    setTask('');
  }

  const handleDelete=(index)=>{
    dispatch(deleteTask(index));
  }
  const handleFetchData=()=>{
    dispatch(fetchTask());
  }

  return (
    <div>

      <form onSubmit={handleSubmit}>
        <input type="text" 
        value={task}
        placeholder="Enter task..."
        onChange={(e)=>setTask(e.target.value)}
        />
        <button type='submit'>Add</button>
        <button onClick={handleFetchData}>Fetch Task</button>
      </form>
      <ul>
        {tasks.map((task, index) => (
          <li style={{ listStyle: "none" }} key={index}>
            <p>
              {" "}
              {index + 1} {task}
              <button onClick={()=>handleDelete(index)}>Delete</button>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
