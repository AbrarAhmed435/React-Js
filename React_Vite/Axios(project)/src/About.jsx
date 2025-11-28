import { Link, } from "react-router";


export default function About() {
  return (
    <div>
      <h3>This app is to create </h3>
      <Link style={{textDecoration:'none'}} to="/" >
        Home
      </Link>
  
    </div>
  );
}
