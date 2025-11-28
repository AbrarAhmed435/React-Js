import {createStore,action,thunk,computed} from 'easy-peasy';
import api from './api/posts';

export default createStore({
    items:[],
    setItems:action((state,payload)=>{
        state.items=payload;
    }),
    name:'',
    setName:action((state,payload)=>{
        state.name=payload;
    }),
    content:'',
    setContent:action((state,payload)=>{
        state.content=payload;
    }),
    newname:'',
    setNewName:action((state,payload)=>{
        state.newname=payload;
    }),
    newContent:'',
    setNewContent:action((state,payload)=>{
        state.newContent=payload;
    }),
    itemCount:computed((state)=>state.items.length),
    getitemById:computed((state)=>{
        return (id)=>state.items.find(item=>(item.id).toString()==id);
    }),
    saveItems:thunk(async (useActionState,newItem,helpers)=>{
        const {posts}= helpers.getState();
    })

})