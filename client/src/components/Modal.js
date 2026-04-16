import { FiX, FiCheck } from "react-icons/fi";

export default function Modal({ isOpen, onClose, title, children, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        backdropFilter: "blur(4px)"
      }}
      onClick={onClose}
    >
      <div 
        className="form-card animate-in" 
        style={{ 
          width: "500px", 
          padding: "2rem",
          position: "relative"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          style={{ 
            position: "absolute", 
            top: "1.5rem", 
            right: "1.5rem",
            background: "none",
            color: "var(--text-muted)"
          }}
        >
          <FiX size={20} />
        </button>

        <h2 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>{title}</h2>

        <div style={{ marginBottom: "2rem" }}>
          {children}
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={onConfirm}>
            <FiCheck /> Confirm Changes
          </button>
          <button className="btn btn-outline" style={{ flex: 0.5 }} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
