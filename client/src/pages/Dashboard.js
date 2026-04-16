import { useContext, useState } from "react";
import { BookContext } from "../context/BookContext";
import { FiBook, FiCheckCircle, FiClock, FiPlus, FiFilter, FiSearch, FiEdit2, FiTrash2, FiRepeat, FiTag, FiUser, FiCalendar, FiInfo } from "react-icons/fi";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";

export default function Dashboard() {
  const { books, deleteBook, toggleStatus, updateBook } = useContext(BookContext);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Modal states
  const [editingBook, setEditingBook] = useState(null);
  const [issuingBook, setIssuingBook] = useState(null);
  const [borrowerData, setBorrowerData] = useState({ name: "", dueDate: "" });

  const total = books.length;
  const issued = books.filter(b => b.status === "Issued").length;
  const available = total - issued;

  const filteredBooks = books.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) || 
                         b.author.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "All" || b.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...new Set(books.map(b => b.category))];
  const editCategories = ["Science", "Fiction", "History", "Technology", "Philosophy", "Art", "Education", "Biography"];

  const handleIssueConfirm = () => {
    if (!borrowerData.name || !borrowerData.dueDate) {
      alert("Please enter borrower name and due date.");
      return;
    }
    toggleStatus(issuingBook.id, borrowerData);
    setIssuingBook(null);
    setBorrowerData({ name: "", dueDate: "" });
  };

  const handleEditConfirm = () => {
    updateBook(editingBook);
    setEditingBook(null);
  };

  return (
    <div className="animate-in">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: "1.875rem", marginBottom: "0.5rem" }}>Library Dashboard</h1>
          <p style={{ color: "var(--text-muted)" }}>Overview of your library collection and activity.</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          <FiPlus /> Add New Book
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(99, 102, 241, 0.1)", color: "var(--primary)" }}>
            <FiBook />
          </div>
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total Volume</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--success)" }}>
            <FiCheckCircle />
          </div>
          <span className="stat-value">{available}</span>
          <span className="stat-label">Available Now</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(245, 158, 11, 0.1)", color: "var(--accent)" }}>
            <FiClock />
          </div>
          <span className="stat-value">{issued}</span>
          <span className="stat-label">Issued / Borrowed</span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="dashboard-header" style={{ marginBottom: "1.5rem" }}>
        <div className="search-container">
          <div className="header-search" style={{ border: "1px solid #e2e8f0", background: "white", flex: 1 }}>
            <FiSearch color="#64748b" />
            <input 
              type="text" 
              placeholder="Filter by title or author..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="header-search" style={{ border: "1px solid #e2e8f0", background: "white", width: "180px" }}>
            <FiFilter color="#64748b" />
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ background: "transparent", border: "none", width: "100%", fontSize: "0.875rem", color: "#64748b" }}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Book Table */}
      {filteredBooks.length === 0 ? (
        <div className="stat-card" style={{ textAlign: "center", padding: "4rem" }}>
          <FiBook size={48} color="#e2e8f0" style={{ margin: "0 auto 1rem" }} />
          <h3>No books found</h3>
          <p style={{ color: "var(--text-muted)" }}>Try adjusting your search or category filters.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Book Details</th>
                <th>Category</th>
                <th>Status</th>
                <th>Borrower / Due</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div style={{ fontWeight: "600", color: "#1e293b" }}>{b.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "#94a3b8" }}>by {b.author}</div>
                  </td>
                  <td>
                    <span className="badge" style={{ background: "#f1f5f9", color: "#475569" }}>{b.category}</span>
                  </td>
                  <td>
                    <span className={`badge ${b.status === "Available" ? "badge-success" : "badge-warning"}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === "Issued" ? (
                      <div>
                        <div style={{ fontSize: "0.875rem", fontWeight: "500" }}>{b.borrower}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--danger)" }}>Due: {b.dueDate}</div>
                      </div>
                    ) : (
                      <span style={{ color: "#cbd5e1" }}>—</span>
                    )}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: "0.5rem" }}
                        onClick={() => {
                          if (b.status === "Available") setIssuingBook(b);
                          else toggleStatus(b.id);
                        }}
                        title={b.status === "Available" ? "Issue Book" : "Return Book"}
                      >
                         <FiRepeat size={14} />
                      </button>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: "0.5rem" }}
                        onClick={() => setEditingBook(b)}
                      >
                        <FiEdit2 size={14} />
                      </button>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: "0.5rem", color: "var(--danger)" }}
                        onClick={() => deleteBook(b.id)}
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal */}
      {editingBook && (
        <Modal
          isOpen={true}
          onClose={() => setEditingBook(null)}
          onConfirm={handleEditConfirm}
          title="Edit Book Details"
        >
          <div className="form-group">
            <label><FiBook size={14} /> Title</label>
            <input 
              className="form-control"
              value={editingBook.title}
              onChange={(e) => setEditingBook({...editingBook, title: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label><FiUser size={14} /> Author</label>
            <input 
              className="form-control"
              value={editingBook.author}
              onChange={(e) => setEditingBook({...editingBook, author: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label><FiTag size={14} /> Category</label>
            <select 
              className="form-control"
              value={editingBook.category}
              onChange={(e) => setEditingBook({...editingBook, category: e.target.value})}
            >
              {editCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label><FiInfo size={14} /> Description</label>
            <textarea 
              className="form-control"
              style={{ minHeight: "80px" }}
              value={editingBook.description}
              onChange={(e) => setEditingBook({...editingBook, description: e.target.value})}
            />
          </div>
        </Modal>
      )}

      {/* Issue Modal */}
      {issuingBook && (
        <Modal
          isOpen={true}
          onClose={() => setIssuingBook(null)}
          onConfirm={handleIssueConfirm}
          title="Issue Book"
        >
          <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
            Issuing <strong>"{issuingBook.title}"</strong>. Please enter the borrower's information.
          </p>
          <div className="form-group">
            <label><FiUser size={14} /> Borrower Name</label>
            <input 
              className="form-control"
              placeholder="e.g. John Doe"
              value={borrowerData.name}
              onChange={(e) => setBorrowerData({...borrowerData, name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label><FiCalendar size={14} /> Due Date</label>
            <input 
              className="form-control"
              type="date"
              value={borrowerData.dueDate}
              onChange={(e) => setBorrowerData({...borrowerData, dueDate: e.target.value})}
            />
          </div>
        </Modal>
      )}
    </div>
  );
}
