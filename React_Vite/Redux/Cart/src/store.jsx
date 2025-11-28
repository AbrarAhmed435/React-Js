import { configureStore, createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const taskReducer = createSlice({
  name: "tas_slice",
  initialState: {
    items: [],
  },
  reducers: {
    addtoCart(state, action) {
      state.items.push({
        name: action.payload.name,
        price: parseFloat(action.payload.price),
        checked: false,
      });
    },
    deleteCart(state, action) {
      state.items = state.items.filter(
        (item, index) => index !== action.payload
      );
    },
    setCheck(state, action) {
      const item = state.items[action.payload];
      if (item) {
        item.checked = !item.checked;
      }
    },
    
  },
});
export const { addtoCart, deleteCart, setCheck } = taskReducer.actions;

export const store = configureStore({
  reducer: {
    taskReducer: taskReducer.reducer,
  },
});
