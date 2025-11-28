import { Link } from "react-router-dom"

const About=()=>{
    return (
        <main className="About">
            <h2>About</h2>
            <p style={{marginTop:"1rem"}}>
                This blog app is a project in the Learn react Tutorial Series
            </p>
            <Link to ='/'>Return to HomePage</Link>
        </main>
    )
}

export default About;