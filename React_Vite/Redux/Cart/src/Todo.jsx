import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addtoCart,deleteCart,setCheck } from "./store";
import { HiArchiveBox, HiArrowDownTray } from "react-icons/hi2";
import { TiTick } from "react-icons/ti";
import { GrAddCircle } from "react-icons/gr";
import { LiaRupeeSignSolid } from "react-icons/lia";

export const Todo = () => {
  const [newItem, setNewItem] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const items = useSelector((state) => state.taskReducer.items);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem.trim() || !newPrice.trim() || isNaN(newPrice)) return;
    dispatch(addtoCart({ name: newItem, price: newPrice }));
    setNewItem("");
    setNewPrice("");
  };

  const handleDelete=(index)=>{
    dispatch(deleteCart(index));
  }
  const handleCheck=(index)=>{
    dispatch(setCheck(index))
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add item.."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <input
          type="number"
          placeholder="add_Price"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
        <button type='submit'>
          <GrAddCircle />
        </button>
      </form>
      <ul>
        {items.map((item, index) => (
          <li key={index}
          style={{listStyle:'none',textDecoration:item.checked?'line-through':'none'}}
          >
           {index+1}{" "} {item.name}<LiaRupeeSignSolid/>{item.price}{" "}
            <button onClick={()=>handleDelete(index)}>
              <HiArchiveBox />
            </button>
            <button onClick={()=>handleCheck(index)}><TiTick /></button>
          </li>
        ))}
      </ul>
    </div>
  );
};
