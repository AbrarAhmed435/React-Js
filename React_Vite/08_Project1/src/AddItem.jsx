

export default function AddItem({newItem,setNewItem,items,setItems}){
    const handleSubmit=(e)=>{
        e.preventDefault();
        if (!newItem.trim()) return;
        const newList=[
            ...items,
            {
                id:items.length+1,
                checked:false,
                item:newItem.trim(),
            }
        ];
        setItems(newList);
        setNewItem('');
           console.log("hello")
    };


    return (
       <div>
        <form onSubmit={handleSubmit}>
            <input 
            type="text"
            placeholder="Add New Item"
            value={newItem}
            onChange={(e)=>setNewItem(e.target.value)}
            />
            <button type='submit'>➕</button>
        </form>
       </div> 
    )
}