import { applyMiddleware, createStore } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import {thunk} from "redux-thunk";

const ADD_TASK = "task/add";
const DELETE_TASK = "task/delete";
const FETCH_TASK='task/fetch';

const initialState = {
  task: [],
  isLoading: false,
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return { ...state, task: [...state.task, action.payload] };

    case DELETE_TASK:
      const updated_task = state.task.filter((item, index) => {
        return index !== action.payload;
      });
      return { ...state, task: updated_task };
    case FETCH_TASK:
      return {...state,task:[...state.task,...action.payload]}
    default:
      return state;
  }
};

export const addTask = (data) => {
  return { type: ADD_TASK, payload: data };
};

export const deleteTask = (index) => {
  return { type: DELETE_TASK, payload: index };
};

export const fetchTask=()=>{
  return async (dispatch)=>{
    try{
      const res=await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
      const task=await res.json();
      const taskTitles = task.map(t=>t.title);
      console.log(task);
      dispatch({type:FETCH_TASK,payload:task.map((t)=>t.title)});
    }catch(err){
      console.log(err);
    }
  }
}

export const store = createStore(
  taskReducer,
  composeWithDevTools(applyMiddleware(thunk))
);
console.log(store.getState());

store.dispatch(addTask("Buy Apple"));
store.dispatch(addTask("Buy Mango"));
store.dispatch(addTask("Buy Grapes"));

store.dispatch(addTask("Hello"));

console.log(store.getState());

store.dispatch(deleteTask(1));

console.log(store.getState());
