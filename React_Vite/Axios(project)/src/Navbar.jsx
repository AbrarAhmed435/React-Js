import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import Home from "./Home";

export default function Navbar() {
  const [search, setSearch] = useState();
  return (
    <div className="navbar">
      <input
        type="text"
        value={search}
        placeholder="Serach post..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        <li>
          <Link className="navlinks" to="/" element={<Home />}>
            Home
          </Link>
        </li>
        <li>
          <Link className="navlinks" to="/post" element={<Home />}>
            Post
          </Link>
        </li>
        <li>
          <Link className="navlinks" to="/about" element={<Home />}>
            About
          </Link>
        </li>

      </ul>
    </div>
  );
}
