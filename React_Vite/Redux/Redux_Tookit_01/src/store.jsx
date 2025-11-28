import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

// Async thunk for fetching tasks from API
export const fetchTask = createAsyncThunk("task/fetch", async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=3"
  );
  const tasks = await res.json();
  return tasks.map((t) => t.title);
});

const taskReducer = createSlice({
  name: "new_slice",
  initialState: {
    task: [],
    isLoading: false,
  },
  reducers: {
    addTask(state, action) {
      state.task.push(action.payload);
    },
    deleteTask(state, action) {
      state.task = state.task.filter((item, index) => index !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTask.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.task.push(...action.payload);
      })
      .addCase(fetchTask.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { addTask, deleteTask } = taskReducer.actions;

export const store = configureStore({
  reducer: {
    taskReducer: taskReducer.reducer,
  },
});

console.log(store.dispatch(addTask("hello")));
console.log(store.dispatch(addTask("hellohi")));
console.log(store.dispatch(addTask("helloby")));
console.log(store.dispatch(deleteTask(1)));
