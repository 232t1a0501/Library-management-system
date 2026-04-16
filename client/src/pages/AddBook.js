import { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";
import { FiPlus, FiArrowLeft, FiTag, FiBookOpen, FiUser, FiInfo } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

export default function AddBook() {
  const { addBook } = useContext(BookContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "Science",
    description: ""
  });

  const categories = ["Science", "Fiction", "History", "Technology", "Philosophy", "Art", "Education", "Biography"];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.author) {
      alert("Please fill in the title and author.");
      return;
    }

    addBook(form);
    navigate("/dashboard");
  };

  return (
    <div className="animate-in">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: "1.875rem", marginBottom: "0.5rem" }}>Add New Book</h1>
          <p style={{ color: "var(--text-muted)" }}>Expand your library collection with new titles.</p>
        </div>
        <Link to="/" className="btn btn-outline">
          <FiArrowLeft /> Back to Dashboard
        </Link>
      </div>

      <div className="form-wrapper" style={{ marginTop: "2rem" }}>
        <div className="form-card" style={{ width: "100%", maxWidth: "800px" }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div className="form-group">
                <label><FiBookOpen size={14} style={{ marginRight: "0.5rem" }} /> Book Title</label>
                <input
                  className="form-control"
                  placeholder="e.g. Sapiens: A Brief History of Humankind"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label><FiUser size={14} style={{ marginRight: "0.5rem" }} /> Author Name</label>
                <input
                  className="form-control"
                  placeholder="e.g. Yuval Noah Harari"
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div className="form-group">
                <label><FiTag size={14} style={{ marginRight: "0.5rem" }} /> Category</label>
                <select 
                  className="form-control"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label><FiInfo size={14} style={{ marginRight: "0.5rem" }} /> Book Description</label>
              <textarea
                className="form-control"
                style={{ minHeight: "120px", resize: "vertical" }}
                placeholder="Brief summary of the book content..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                <FiPlus /> Add Book to Library
              </button>
              <button 
                type="button" 
                className="btn btn-outline" 
                onClick={() => navigate("/dashboard")}
                style={{ flex: 0.5 }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}