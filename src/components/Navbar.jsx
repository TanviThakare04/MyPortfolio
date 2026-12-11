
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Tanvi<span>.</span></h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/get-in-touch">Get In Touch</NavLink>
      </div>

      <a href="/get-in-touch" className="hire-btn">
        Hire Me
      </a>
    </nav>
  );
}

export default Navbar;
