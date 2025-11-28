import { useState } from "react";
import AddItem from "./AddItem";

export default function Content({ items, setItems }) {
  const [newItem, setNewItem] = useState("");

  const handleCheck = (list) => {
    console.log(list.item);
    const listItems = items.map((item) =>
      item.id === list.id ? { ...item, checked: !item.checked } : item
    );
    setItems(listItems);
    localStorage.setItems("shoppinglist", JSON.stringify(listItems));
  };

  const handleDelete = (list) => {
    /*  setSkills([Skills.filter((item) => item != e.target.value)]); */
    const listItems = items.filter((item) => item.id != list.id);
    setItems(listItems);
    /* setItems([items.filter((item)=>item.id!=list.id)]); */
  };

  return (
    <div>
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        items={items}
        setItems={setItems}
      />
      <main>
        {items.length ? (
          <ul>
            {items.map((list) => (
              <li className="item" key={list.id}>
                <input
                  type="checkbox"
                  checked={list.checked}
                  onChange={() => handleCheck(list)}
                />
                <label
                  onDoubleClick={() => handleCheck(list)}
                  style={
                    list.checked ? { textDecoration: "line-through" } : null
                  }
                >
                  {list.item}
                </label>
                <button onClick={() => handleDelete(list)}>Delete 🗑️</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Empty list</p>
        )}
      </main>
    </div>
  );
}
