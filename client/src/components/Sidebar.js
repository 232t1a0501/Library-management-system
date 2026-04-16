import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiBook, FiPlusSquare, FiPieChart, FiSettings, FiLogOut } from "react-icons/fi";
import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { settings } = useContext(SettingsContext);
  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <FiBook size={28} color="var(--primary)" />
        <span>{settings.library_name}</span>
      </div>

      <nav className="sidebar-nav">
        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active" : ""}
        >
          <FiBook /> <span>Dashboard</span>
        </Link>

        <Link
          to="/add"
          className={location.pathname === "/add" ? "active" : ""}
        >
          <FiPlusSquare /> <span>Add Book</span>
        </Link>

        <Link
          to="/stats"
          className={location.pathname === "/stats" ? "active" : ""}
        >
          <FiPieChart /> <span>Analytics</span>
        </Link>
      </nav>

      <div style={{ marginTop: "auto" }}>
         <Link
          to="/settings"
          className={`sidebar-nav-item ${location.pathname === "/settings" ? "active" : ""}`}
          style={{ display: "flex", alignItems: "center", gap: "1rem", color: "#94a3b8", textDecoration: "none", fontSize: "0.875rem", marginBottom: "1rem" }}
        >
          <FiSettings /> <span>Settings</span>
        </Link>
        <button
          onClick={handleLogout}
          className="sidebar-nav-item"
          style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--danger)", background: "transparent", border: "none", fontSize: "0.875rem", cursor: "pointer", width: "100%", padding: 0 }}
        >
          <FiLogOut /> <span>Logout</span>
        </button>
      </div>
    </div>
  );
}