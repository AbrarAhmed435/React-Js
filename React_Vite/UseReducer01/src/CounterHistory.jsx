import { useReducer } from "react";

export const CounterHistory=()=>{
    const initialState={
        count:0,
        history:[],
    };
    function myfunc(state,action){
        switch(action.type){
            case 'INCREMENT':
                return {count:state.count+1,history:[...state.history,state.count]}
            case 'DECREMENT':
                return {count:state.count-1,history:[...state.history,state.count]}
            case 'UNDO':
                if(state.history.length===0) return state;
                const previous=state.history[state.history.length-1];
                return {count :previous,history:state.history.slice(0,-1)};
        }

    }
    const [count,setCount]=useReducer(myfunc,initialState);
    return (
        <div>
        <h1>{count.count}</h1>
        <button onClick={()=>setCount({type:'INCREMENT'})}>+</button>
        <button onClick={()=>setCount({type:'DECREMENT'})}>-</button>
        <button onClick={()=>setCount({type:'UNDO'})}>Undo</button>
        <h3>History</h3>
        <ul>
            {count.history.map((val,index)=>(
                <li key={index}>{val}</li>
            ))}
        </ul>
        </div>
    )
}