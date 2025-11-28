export default function Wrapper({children}){
    
    return (
    <div style={{color:'red',border:'2px solid green',width:'200px'}}>
<h1>{children}</h1>
    </div>    
    )
}