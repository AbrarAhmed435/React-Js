import { act, useReducer, useState } from "react";

export const ShoppingCart = () => {
  const initialState = {
    cartlist: [],
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "ADD_ITEM":
        const newItem = {
          id: Date.now(),
          name: action.payload.name,
          quantity: 1,
          price: parseFloat(action.payload.price),
        };
        return { ...state, cartlist: [...state.cartlist, newItem] };
      case "REMOVE_ITEM":
        return {
          ...state,
          cartlist: state.cartlist.filter((item) => item.id !== action.payload),
        };
      case "INCRESE":
        const updatedlist = state.cartlist.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return { ...state, cartlist: updatedlist };
      case "DECRESE":
        const updated_list = state.cartlist.map((item) =>
          item.id === action.payload
            ? {
                ...item,
                quantity: item.quantity ? item.quantity - 1 : item.quantity,
              }
            : item
        );
        return { ...state, cartlist: updated_list };
      default:
        return state;
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newItem.trim() && price.trim() && !isNaN(price)) {
      dispatch({ type: "ADD_ITEM", payload: { name: newItem, price: price } });
      setNewItem("");
      setPrice("");
    }
  };

  const [newItem, setNewItem] = useState("");
  const [price, setPrice] = useState("");
  const [items, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter new Item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">➕</button>
      </form>
      <ul>
        {items.cartlist.map((item) => (
          <li key={item.id}>
            {item.name}-{item.price.toFixed(2)}-{item.quantity}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_ITEM", payload: item.id })
              }
            >
              ❌
            </button>
            <button
              onClick={() => dispatch({ type: "INCRESE", payload: item.id })}
            >
              ⬆️
            </button>
            <button
              onClick={() => dispatch({ type: "DECRESE", payload: item.id })}
            >
              ⬇️
            </button>
          </li>
        ))}
      </ul>
      <p>
        Total: ₹
        {items.cartlist
          .reduce((total, item) => total + item.price * item.quantity, 0)
          .toFixed(2)}
      </p>
    </div>
  );
};
