import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";

const TYPE_COLORS = {
  Notes: "badge-notes",
  Assignment: "badge-assignment",
  PPT: "badge-ppt",
  Video: "badge-video",
  Other: "badge-other",
};

const TYPE_ICONS = {
  Notes: "📝",
  Assignment: "📋",
  PPT: "📊",
  Video: "🎬",
  Other: "📁",
};

function formatDate(iso) {
  if (!iso) return "Unknown";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function FileCard({ file, onDelete, index }) {
  const handleDelete = async () => {
    const { error } = await supabase.from("files").delete().eq("id", file.id);
    if (!error) onDelete(file.id);
    else alert("Delete failed: " + error.message);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01, boxShadow: "0 10px 30px rgba(0,0,0,0.04)" }}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "20px 24px",
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        gap: "16px",
        alignItems: "start",
        cursor: "default",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 15px rgba(0,0,0,0.02)"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(128,0,0,0.25)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      {/* Left accent bar */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0,
        width: "4px",
        background: "linear-gradient(180deg, var(--accent-primary), var(--accent-light))",
        borderRadius: "4px 0 0 4px",
      }} />

      {/* Icon */}
      <div style={{
        width: "48px", height: "48px",
        borderRadius: "14px",
        background: "rgba(128,0,0,0.06)",
        border: "1px solid rgba(128,0,0,0.1)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "22px",
      }}>
        {TYPE_ICONS[file.type] || "📁"}
      </div>

      {/* Info */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <span style={{
            fontWeight: 800, fontSize: "1.05rem",
            color: "var(--text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            {file.name}
          </span>
          <span style={{
            fontSize: "0.75rem", padding: "2px 10px",
            borderRadius: "20px", border: "1px solid", fontWeight: 700,
          }} className={TYPE_COLORS[file.type] || "badge-other"}>
            {file.type}
          </span>
        </div>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", marginTop: "2px" }}>
          <span style={{
            fontSize: "0.8rem",
            color: "var(--accent-primary)",
            fontWeight: 700,
            background: "rgba(128,0,0,0.06)",
            padding: "2px 10px",
            borderRadius: "6px",
            border: "1px solid rgba(128,0,0,0.15)",
          }}>
            v{file.version}
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>
            📚 {file.subject}
          </span>
          {file.description && (
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              {file.description}
            </span>
          )}
        </div>

        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>
          🕐 {formatDate(file.created_at)}
        </span>
      </div>

      {/* Delete */}
      <motion.button
        whileHover={{ scale: 1.1, background: "rgba(220,38,38,0.15)" }}
        whileTap={{ scale: 0.9 }}
        onClick={handleDelete}
        title="Delete version"
        style={{
          width: "36px", height: "36px",
          borderRadius: "10px",
          background: "rgba(220,38,38,0.08)",
          border: "1px solid rgba(220,38,38,0.2)",
          color: "#dc2626",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "14px", transition: "all 0.2s",
        }}
      >
        ✕
      </motion.button>
    </motion.div>
  );
}
