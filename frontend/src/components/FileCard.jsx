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
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01 }}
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
        transition: "border-color 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(124,58,237,0.5)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      {/* Left accent bar */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0,
        width: "3px",
        background: "linear-gradient(180deg, var(--accent-purple), var(--accent-cyan))",
        borderRadius: "3px 0 0 3px",
      }} />

      {/* Icon */}
      <div style={{
        width: "44px", height: "44px",
        borderRadius: "12px",
        background: "rgba(124,58,237,0.12)",
        border: "1px solid rgba(124,58,237,0.2)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "20px",
      }}>
        {TYPE_ICONS[file.type] || "📁"}
      </div>

      {/* Info */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <span style={{
            fontWeight: 700, fontSize: "1rem",
            color: "var(--text-primary)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            {file.name}
          </span>
          <span style={{
            fontSize: "0.72rem", padding: "2px 10px",
            borderRadius: "20px", border: "1px solid", fontWeight: 600,
          }} className={TYPE_COLORS[file.type] || "badge-other"}>
            {file.type}
          </span>
        </div>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{
            fontSize: "0.8rem",
            color: "var(--accent-purple-light)",
            fontWeight: 600,
            background: "rgba(168,85,247,0.1)",
            padding: "2px 10px",
            borderRadius: "6px",
            border: "1px solid rgba(168,85,247,0.2)",
          }}>
            v{file.version}
          </span>
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            📚 {file.subject}
          </span>
          {file.description && (
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              {file.description}
            </span>
          )}
        </div>

        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
          🕐 {formatDate(file.created_at)}
        </span>
      </div>

      {/* Delete */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleDelete}
        title="Delete version"
        style={{
          width: "32px", height: "32px",
          borderRadius: "8px",
          background: "rgba(239,68,68,0.1)",
          border: "1px solid rgba(239,68,68,0.2)",
          color: "#ef4444",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "14px", transition: "all 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.2)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.1)")}
      >
        ✕
      </motion.button>
    </motion.div>
  );
}
