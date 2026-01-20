import React from "react";


const Navbar = () => {
  return (
    <div className="sidebar">
      <h2>Smart Planner</h2>

      <ul>
        <li className="active">Dashboard</li>
        <li>Today</li>
        <li>Upcoming</li>
        <li>Completed</li>
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default Navbar;


