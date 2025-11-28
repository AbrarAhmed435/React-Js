import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { addTask, deleteTask, fetchTask } from "./store";
import { HiArchiveBox, HiArrowDownTray } from "react-icons/hi2";
import { GrAddCircle } from "react-icons/gr";

export const Todo = () => {
  const [task, setTask] = useState("");

  const tasks = useSelector((state) => state.taskReducer.task);

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    dispatch(addTask(task));
    setTask("");
  };

  const handleDelete = (index) => {
    dispatch(deleteTask(index));
  };
  const handleFetchData = () => {
    dispatch(fetchTask());
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          placeholder="Enter task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">
          <GrAddCircle />
        </button>
        <button onClick={handleFetchData}>
          Fetch Task <HiArrowDownTray />
        </button>
      </form>
      <ul>
        {tasks.map((task, index) => (
          <li style={{ listStyle: "none" }} key={index}>
            <p>
              {" "}
              {index + 1} {task}
              <button onClick={() => handleDelete(index)}>
                <HiArchiveBox />
              </button>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
