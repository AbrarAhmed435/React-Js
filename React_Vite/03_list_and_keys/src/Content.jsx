import { useState } from "react";

const Content = ({ list, setList }) => {
  function handleCheck(id) {
    const listItems = list.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setList(listItems);
  }

  function handleDelete(id) {
    const listItems = list.filter((item) => item.id !== id);
    setList(listItems);
  }

  return (
    <main>
      {list.length ? (
        <ul>
          {list.map((list_item) => (
            <li key={list_item.id}>
              <input
                type="checkbox"
                onChange={() => handleCheck(list_item.id)}
                checked={list_item.checked}
              />
              <label
                style={
                  list_item.checked ? { textDecoration: "line-through" } : null
                }
              >
                {list_item.item}
              </label>
              <button onClick={() => handleDelete(list_item.id)}>Delete</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Your list is Empty</p>
      )}
    </main>
  );
};

export default Content;
