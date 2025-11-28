import Cell from "./Cell";

const Row=({item})=>{
    return  (
        <tr>
            {Object.entries(item).map(([Key,value])=>{
                return (
                    <Cell key={Key} cellData={JSON.stringify(value)} />
                )
            })}
        </tr>
    )
}

export default Row;