import React from 'react';
import './navbar.css'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/add">Add a Pizza </Link></li>
        <li><Link to="/cart">🛒</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
