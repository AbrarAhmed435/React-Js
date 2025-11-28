import { useContext } from "react"
import { SubjectContext } from "./ContextData";

export default function Subject(){

    const subject=useContext(SubjectContext);

    return (
        <div style={{background:'teal',padding:'10px'}}>
            <h2>Subject is:{SubjectContext}</h2>
        </div>
    )
}