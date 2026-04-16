import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { FiCheckCircle, FiXCircle, FiInfo, FiAlertCircle } from "react-icons/fi";

export default function Toast() {
  const { notifications } = useContext(BookContext);

  if (notifications.length === 0) return null;

  return (
    <div className="toast-container">
      {notifications.map((n) => (
        <div key={n.id} className="toast fade-in" style={{ 
          borderLeftColor: n.type === "error" ? "var(--danger)" : "var(--primary)" 
        }}>
          {n.type === "success" && <FiCheckCircle color="var(--success)" />}
          {n.type === "error" && <FiXCircle color="var(--danger)" />}
          {n.type === "info" && <FiInfo color="var(--primary)" />}
          <span>{n.message}</span>
        </div>
      ))}
    </div>
  );
}
