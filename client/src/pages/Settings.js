import { useContext, useState, useEffect } from "react";
import { SettingsContext } from "../context/SettingsContext";
import { FiSave, FiRefreshCcw, FiUser, FiHome, FiClock } from "react-icons/fi";

export default function Settings() {
  const { settings, updateSettings } = useContext(SettingsContext);
  const [formData, setFormData] = useState(settings);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(formData);
  };

  const handleReset = () => {
    setFormData(settings);
  };

  return (
    <div className="animate-in">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: "1.875rem", marginBottom: "0.5rem" }}>System Settings</h1>
          <p style={{ color: "var(--text-muted)" }}>Customize your library branding and lending policies.</p>
        </div>
      </div>

      <div className="form-card" style={{ maxWidth: "600px", marginTop: "2rem" }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><FiHome size={14} /> Library Name</label>
            <input 
              className="form-control"
              value={formData.library_name}
              onChange={(e) => setFormData({ ...formData, library_name: e.target.value })}
              placeholder="e.g. Lumina Library"
            />
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
              This name appears in the Sidebar and Browser title.
            </p>
          </div>

          <div className="form-group">
            <label><FiUser size={14} /> Head Librarian</label>
            <input 
              className="form-control"
              value={formData.librarian_name}
              onChange={(e) => setFormData({ ...formData, librarian_name: e.target.value })}
              placeholder="e.g. Ishwarya A."
            />
          </div>

          <div className="form-group">
            <label><FiClock size={14} /> Default Lending Period (Days)</label>
            <input 
              className="form-control"
              type="number"
              value={formData.default_due_days}
              onChange={(e) => setFormData({ ...formData, default_due_days: e.target.value })}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              <FiSave /> Save Preferences
            </button>
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              <FiRefreshCcw /> Discard Changes
            </button>
          </div>
        </form>
      </div>

      <div className="stat-card" style={{ maxWidth: "600px", marginTop: "1rem", border: "1px solid #e2e8f0", background: "#f8fafc" }}>
        <h4 style={{ marginBottom: "0.5rem" }}>Database Info</h4>
        <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
          Connected to: <strong>SQLite (library.db)</strong><br />
          System Version: <strong>2.0.0 (Premium)</strong>
        </p>
      </div>
    </div>
  );
}
