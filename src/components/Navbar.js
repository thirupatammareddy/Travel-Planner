// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { NavDropdown } from 'react-bootstrap';
import SearchBar from './SearchBar';
import './Navbar.css';

const Navbar = ({ toggleSidebar }) => {
    const handleLinkClick = () => {
        console.log("Navigation link clicked!");
    };

    return (
        <nav className="nav-bar">
            <button className="menu-button" onClick={toggleSidebar}>
                ☰
            </button>
            <h1>Travel Planner</h1>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/register">Register</Link>
                <Link to="/login">Login</Link>
                <Link to="/crud">Crud</Link>   
                
            </div>
            {/* Move Dropdown inside the same div to align properly*/}
            <NavDropdown title="Destinations" id="navbarScrollingDropdown"><br/> <br/><br/>
                    <NavDropdown.Item as={Link} to="/explorenorthindia" onClick={handleLinkClick}>
                        North India
                    </NavDropdown.Item><br/><br/>
                    <NavDropdown.Item as={Link} to="/exploresouthindia" onClick={handleLinkClick}>
                        South India
                    </NavDropdown.Item>
                </NavDropdown>

            <SearchBar />
        </nav>
    );
};

export default Navbar;
