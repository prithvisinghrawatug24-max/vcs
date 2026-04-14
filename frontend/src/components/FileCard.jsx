import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import {
  FileText, Presentation, Video, BookOpen, File,
  ExternalLink, Trash2, Calendar, Tag, GitCommit
} from "lucide-react";

const TYPE_CONFIG = {
  Notes:      { Icon: FileText,      cls: "badge-notes",      color: "#065f46" },
  Assignment: { Icon: BookOpen,      cls: "badge-assignment", color: "#1e3a8a" },
  PPT:        { Icon: Presentation,  cls: "badge-ppt",        color: "#831843" },
  Video:      { Icon: Video,         cls: "badge-video",      color: "#78350f" },
  Other:      { Icon: File,          cls: "badge-other",      color: "#800000" },
};

function formatDate(iso) {
  if (!iso) return "Unknown";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function FileCard({ file, onDelete, index }) {
  const { user } = useAuth();
  const cfg = TYPE_CONFIG[file.type] ?? TYPE_CONFIG.Other;
  const { Icon, cls, color } = cfg;

  // Only show delete if the logged-in user owns this file
  const canDelete = user && file.user_id && user.id === file.user_id;

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${file.name}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("files").delete().eq("id", file.id);
    if (!error) {
      onDelete(file.id);
    } else {
      alert("Delete failed: " + error.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      style={{
        background: "#fff",
        border: "1px solid rgba(0,0,0,0.07)",
        borderRadius: "18px",
        padding: "20px 22px",
        display: "grid",
        gridTemplateColumns: "52px 1fr auto",
        gap: "18px",
        alignItems: "center",
        boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
        transition: "all 0.25s ease",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(128,0,0,0.2)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.07)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.07)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.03)"; }}
    >
      {/* Left accent stripe */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "4px",
        background: `linear-gradient(180deg, var(--accent-primary), var(--accent-light))`,
        borderRadius: "4px 0 0 4px",
      }} />

      {/* Icon */}
      <div style={{
        width: "52px", height: "52px",
        borderRadius: "14px",
        background: `${color}12`,
        border: `1px solid ${color}22`,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginLeft: "8px",
        flexShrink: 0,
      }}>
        <Icon size={24} color={color} strokeWidth={1.8} />
      </div>

      {/* Info */}
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: "1rem",
            color: "var(--text-primary)",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            maxWidth: "340px",
          }}>
            {file.name}
          </span>
          <span className={`badge ${cls}`}>
            <Icon size={10} />
            {file.type}
          </span>
        </div>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{
            display: "flex", alignItems: "center", gap: "5px",
            fontSize: "0.82rem", fontWeight: 800,
            color: "var(--accent-primary)",
            background: "rgba(128,0,0,0.06)",
            padding: "3px 10px",
            borderRadius: "7px",
            border: "1px solid rgba(128,0,0,0.12)",
          }}>
            <GitCommit size={11} />
            v{file.version}
          </span>

          <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>
            <Tag size={12} />
            {file.subject}
          </span>

          {file.description && (
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "260px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {file.description}
            </span>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "8px", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          <Calendar size={11} />
          {formatDate(file.created_at)}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
        {file.file_url && (
          <motion.a
            href={file.file_url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              padding: "9px 16px",
              borderRadius: "10px",
              background: "var(--accent-primary)",
              color: "#fff",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: 700,
              boxShadow: "0 4px 14px rgba(128,0,0,0.22)",
              display: "flex", alignItems: "center", gap: "6px",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}
          >
            <ExternalLink size={13} />
            Open
          </motion.a>
        )}

        {/* Delete button — only for file owner */}
        {canDelete && (
          <motion.button
            whileHover={{ scale: 1.08, background: "rgba(220,38,38,0.12)" }}
            whileTap={{ scale: 0.92 }}
            onClick={handleDelete}
            title="Delete this version"
            style={{
              width: "38px", height: "38px",
              borderRadius: "10px",
              background: "rgba(220,38,38,0.06)",
              border: "1px solid rgba(220,38,38,0.15)",
              color: "#dc2626",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}
          >
            <Trash2 size={15} strokeWidth={2} />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
