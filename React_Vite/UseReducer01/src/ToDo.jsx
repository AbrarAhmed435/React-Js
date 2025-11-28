import { useReducer, useState } from "react";

export const ToDoList = () => {
  const initialState = {
    list: [],
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "ADD_TODO":
        let id = state.list.length
          ? state.list[state.list.length - 1].id + 1
          : 1;
        return {
          list: [...state.list, { id, task: action.payload, status: false }],
        };

      case "DELETE_TODO":
        return {
          ...state,
          list: state.list.filter((todo) => todo.id !== action.payload),
        };

      case "DONE":
        const updatedList = state.list.map((todo) =>
          todo.id === action.payload ? { ...todo, status: !todo.status } : todo
        );
        return { ...state, list: updatedList };

      default:
        return state;
    }
  };

  const [newItem, setNewItem] = useState("");
  const [todos, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newItem.trim() !== "") {
      dispatch({ type: "ADD_TODO", payload: newItem });
      setNewItem("");
    }
  };

  return (
    <div style={{ padding: "1rem", fontFamily: "Arial" }}>
      <h2>To-Do List</h2>

      {/* Label improves accessibility for screen readers */}
      <form onSubmit={handleSubmit}>
        <label htmlFor="new-task">Task:</label>{" "}
        <input
          id="new-task"
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add new task..."
        />
        <button type="submit" disabled={!newItem.trim()}>
          Add
        </button>
      </form>

      {todos.list.length === 0 ? (
        <p>No tasks yet. Add some!</p>
      ) : (
        <ul>
          {todos.list.map((todo) => (
            <li key={todo.id}>
              <span
                style={{
                  textDecoration: todo.status ? "line-through" : "none",
                  marginBottom: "0.5rem",
                }}
              >
                {todo.task}{" "}
              </span>
              <button
                onClick={() =>
                  dispatch({ type: "DELETE_TODO", payload: todo.id })
                }
              >
                🗑️
              </button>{" "}
              <button
                onClick={() => dispatch({ type: "DONE", payload: todo.id })}
              >
                {!todo.status ? "✔️" : "❌"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
