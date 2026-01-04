// import React from 'react';
// import "./header.css";
// import { Link } from 'react-router-dom';
// import { FaShoppingCart } from "react-icons/fa"; 

// const Header = ({cart}) => {
//     return (
//         <div className='navbar'>

//             <div className="logo">Zomo
//                   <FaShoppingCart className="logo-icon" />
//             </div>
            
//             <ul>
//                 <li>
//                     <Link to={"/"}>Home</Link>
//                 </li>
//                 <li>
//                     <Link to={"/Cart"}><span className='cart_count'>{cart.length}</span>View Cart</Link>
//                 </li>
//                 <li>
//                     <Link to={"/contact"}>Contact</Link>
//                 </li>

//             </ul>

//         </div>
//     )
// }

// export default Header;

import React, { useState } from "react";
import "./header.css";
import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaBars, FaMoon, FaSun } from "react-icons/fa";

const Header = ({ cart }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("light");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        @codebydurai <FaShoppingCart className="logo-icon" />
      </div>

      {/* Hamburger */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <FaBars />
      </div>

      {/* Menu */}
      <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "active" : ""}>
            <span className="cart_count">{cart.length}</span>
            View Cart
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Theme Toggle */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? <FaMoon /> : <FaSun />}
      </button>
    </nav>
  );
};

export default Header;
