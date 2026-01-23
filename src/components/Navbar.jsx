import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="sidebar">
      <h2>Smart Planner</h2>

      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/today" className={({ isActive }) => isActive ? "active" : ""}>
            Today
          </NavLink>
        </li>

        <li>
          <NavLink to="/upcoming" className={({ isActive }) => isActive ? "active" : ""}>
            Upcoming
          </NavLink>
        </li>

        <li>
          <NavLink to="/completed" className={({ isActive }) => isActive ? "active" : ""}>
            Completed
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings" className={({ isActive }) => isActive ? "active" : ""}>
            Settings
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
