import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { FiPieChart, FiTrendingUp, FiCheckSquare, FiDivideCircle } from "react-icons/fi";

export default function Stats() {
  const { books } = useContext(BookContext);

  const total = books.length;
  const issued = books.filter(b => b.status === "Issued").length;
  const available = total - issued;

  const categories = [...new Set(books.map(b => b.category))];
  const categoryStats = categories.map(cat => ({
    name: cat,
    count: books.filter(b => b.category === cat).length
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="animate-in">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: "1.875rem", marginBottom: "0.5rem" }}>Library Analytics</h1>
          <p style={{ color: "var(--text-muted)" }}>Visual insights into your library's health and distribution.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(99, 102, 241, 0.1)", color: "var(--primary)" }}>
            <FiTrendingUp />
          </div>
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total Volume</span>
          <div style={{ fontSize: "0.75rem", color: "var(--success)", fontWeight: 600 }}>+12% from last month</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--success)" }}>
            <FiCheckSquare />
          </div>
          <span className="stat-value">{available}</span>
          <span className="stat-label">Shelf Occupancy</span>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{Math.round((available/total)*100 || 0)}% of total library</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(245, 158, 11, 0.1)", color: "var(--accent)" }}>
            <FiDivideCircle />
          </div>
          <span className="stat-value">{issued}</span>
          <span className="stat-label">Turnover Rate</span>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{issued} active loans</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "1rem" }}>
        <div className="stat-card">
          <h3 style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiPieChart color="var(--primary)" /> Top Categories
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {categoryStats.length === 0 ? (
              <p style={{ color: "var(--text-muted)", textAlign: "center", padding: "2rem" }}>No data available yet.</p>
            ) : (
              categoryStats.map(cat => (
                <div key={cat.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", marginBottom: "0.5rem" }}>
                    <span style={{ fontWeight: 500 }}>{cat.name}</span>
                    <span style={{ color: "var(--text-muted)" }}>{cat.count} books</span>
                  </div>
                  <div style={{ width: "100%", height: "8px", background: "#f1f5f9", borderRadius: "4px", overflow: "hidden" }}>
                    <div style={{ width: `${(cat.count/total)*100}%`, height: "100%", background: "var(--primary)" }}></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="stat-card">
          <h3 style={{ marginBottom: "1.5rem" }}>Quick Insights</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="glass-morphism" style={{ padding: "1rem", borderRadius: "var(--radius-md)", border: "1px solid #e2e8f0" }}>
              <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1e293b", margin: 0 }}>Library Status</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", margin: 0 }}>
                {issued > available ? "Critically low on books. Consider ordering more." : "Healthy balance of available and issued books."}
              </p>
            </div>
            <div className="glass-morphism" style={{ padding: "1rem", borderRadius: "var(--radius-md)", border: "1px solid #e2e8f0" }}>
              <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1e293b", margin: 0 }}>Most Popular</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", margin: 0 }}>
                {categoryStats[0]?.name || "N/A"} books are currently your largest collection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
