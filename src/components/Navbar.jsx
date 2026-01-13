import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">SmartCare</div>
      <ul className="nav-links">
        <li>Home</li>
        <li>Doctors</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
