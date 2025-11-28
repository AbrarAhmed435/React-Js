export default function User({user,student,setStudent}){
    
    const handleStudent=()=>{
        setStudent("Khan")
    }
    return (
        <div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
            <p>{student}</p>
            <button onClick={handleStudent}>click</button>
        </div>
    )
}