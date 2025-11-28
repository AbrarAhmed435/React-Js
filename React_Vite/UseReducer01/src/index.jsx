import { useReducer } from "react";

export const ReducerComp = () => {
  const initialState = {
    count: 0,
    abrar: 100,
    football: 6,
  };

  const countfunc = (state, action) => {
    switch (action.type) {
      case "INCREMENT":
        return { ...state, count: state.count + 1 };
      case "DECREMENT":
        return { ...state, count: state.count - 1 };
      case "MULTIPLE":
        return { ...state, count: state.count * 4 };
      case "DIVISION":
        return { ...state, abrar: state.abrar / 4 };
      case "RESET":
        return { abrar: 0, count: 0 };
      case "GOALS":
        return { ...state, football: state.football + 1 };
      default:
        return state;
    }
  };

  const [count, setCount] = useReducer(countfunc, initialState);

  return (
    <div className="one">
      <h1>Count: {count.count}</h1>
      <h1>Abrar: {count.abrar}</h1>
      <h1>Abrar: {count.football}</h1>
      <button onClick={() => setCount({ type: "INCREMENT" })}>Increment</button>
      <button onClick={() => setCount({ type: "DECREMENT" })}>Decrement</button>
      <button onClick={() => setCount({ type: "MULTIPLE" })}>Multiply</button>
      <button onClick={() => setCount({ type: "DIVISION" })}>Divide</button>
      <button onClick={() => setCount({ type: "RESET" })}>Reset</button>
      <button onClick={() => setCount({ type: "GOALS" })}>GOALS+</button>
    </div>
  );
};
