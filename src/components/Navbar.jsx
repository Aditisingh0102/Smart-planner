import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>📱 Smart Planner</h2>
        {user && (
          <div className="user-info">
            <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <span className="user-name">{user.name}</span>
          </div>
        )}
      </div>

      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            📊 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/today" className={({ isActive }) => isActive ? "active" : ""}>
            ☀️ Today
          </NavLink>
        </li>

        <li>
          <NavLink to="/upcoming" className={({ isActive }) => isActive ? "active" : ""}>
            📅 Upcoming
          </NavLink>
        </li>

        <li>
          <NavLink to="/completed" className={({ isActive }) => isActive ? "active" : ""}>
            ✅ Completed
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings" className={({ isActive }) => isActive ? "active" : ""}>
            ⚙️ Settings
          </NavLink>
        </li>
      </ul>

      {user && (
        <div className="logout-section">
          <button onClick={handleLogout} className="logout-button">
            🚪 Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
