import { FiBell, FiSearch } from "react-icons/fi";

export default function Header() {
  return (
    <div className="header">
      <div className="header-search">
        <FiSearch color="#64748b" />
        <input type="text" placeholder="Quick search books, authors..." />
      </div>

      <div className="user-profile">
        <button className="btn-outline" style={{ border: "none" }}>
          <FiBell size={20} color="#64748b" />
        </button>
        <div className="user-profile-info" style={{ textAlign: "right", marginRight: "1rem" }}>
          <p style={{ fontSize: "0.875rem", fontWeight: "600", color: "#1e293b", margin: 0 }}>Ishwarya A.</p>
          <p style={{ fontSize: "0.75rem", color: "#64748b", margin: 0 }}>Librarian</p>
        </div>
        <div className="avatar">IA</div>
      </div>
    </div>
  );
}