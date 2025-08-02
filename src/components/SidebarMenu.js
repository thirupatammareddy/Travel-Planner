// src/components/SidebarMenu.js
import React, { useState } from 'react';
import './SidebarMenu.css';

const SidebarMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      {/* Hamburger Icon to Toggle Sidebar */}
      <div className="menu-icon" onClick={toggleSidebar}>
      
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <h3>Travel Planner</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/destinations">Trips</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/packages">Packages</a></li>
          <li><a href="/register">Register</a></li>
          
        </ul>
      </div>
    </div>
  );
};

export default SidebarMenu;
