import { Link, Outlet } from "react-router";

function Navbar() {
  return (
    <>
    <div className="header">
      <Link className="Link" to="/">
        <h2>Logo</h2>
      </Link>
      <div>
        <ul>
          <li>
            <Link className="Link" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="Link" to="/login">
              Login
            </Link>
          </li>
          <li>
            <Link className="Link" to="/about">
              About
            </Link>
          </li>
          <li>
            <Link className="Link" to="/college">
              College
            </Link>
          </li>
        </ul>
      </div>
      
    </div>
    <Outlet/>
    </>
  );
}

export default Navbar;
