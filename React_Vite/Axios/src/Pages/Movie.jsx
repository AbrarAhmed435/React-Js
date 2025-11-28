export default function Movie({data, setData}){
    return (
       <div>
       <table border={2}>
     <tbody>
      {data.map((item,index)=>(
        <tr key={item.id || index}>
          {Object.entries(item).map(([key,value],idx)=>(
            <td key={idx}>
              {JSON.stringify(value)}
            </td>
          ))}
        </tr>
      ))}
     </tbody>
     </table>
       </div>
    )
}