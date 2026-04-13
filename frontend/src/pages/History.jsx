import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../lib/supabase";
import FileCard from "../components/FileCard";

const ALL_TYPES = ["All", "Notes", "Assignment", "PPT", "Video", "Other"];

export default function History() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const fetchFiles = async () => {
    const { data, error: sbError } = await supabase
      .from("files")
      .select("*")
      .order("created_at", { ascending: false });

    if (sbError) {
      setError("Could not fetch files from Supabase: " + sbError.message);
    } else {
      setFiles(data || []);
      setError("");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFiles();

    // Real-time subscription — re-fetch on any change to the files table
    const channel = supabase
      .channel("files-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "files" },
        () => fetchFiles()
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const handleDelete = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const filtered = files.filter((f) => {
    const matchType = filter === "All" || f.type === filter;
    const matchSearch =
      !search ||
      f.name?.toLowerCase().includes(search.toLowerCase()) ||
      f.subject?.toLowerCase().includes(search.toLowerCase()) ||
      f.version?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const inputStyle = {
    padding: "10px 16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "var(--text-primary)",
    fontSize: "0.9rem",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    width: "260px",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "2.5rem" }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "5px 14px",
            background: "rgba(6,182,212,0.1)",
            border: "1px solid rgba(6,182,212,0.25)",
            borderRadius: "20px",
            fontSize: "0.78rem",
            color: "#06b6d4",
            fontWeight: 600, marginBottom: "1.2rem",
            textTransform: "uppercase", letterSpacing: "0.05em",
          }}>
            ◷ Version History
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2.2rem", fontWeight: 800,
            lineHeight: 1.15, marginBottom: "0.75rem",
          }}>
            All File{" "}
            <span style={{
              background: "linear-gradient(135deg, #06b6d4, #7c3aed)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Versions
            </span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6 }}>
            Stored in{" "}
            <strong style={{ color: "var(--accent-green)" }}>Supabase</strong> with real-time updates.
            Any new upload appears instantly.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: "flex", gap: "12px", flexWrap: "wrap",
            alignItems: "center", marginBottom: "2rem",
          }}
        >
          <input
            id="history-search"
            type="text"
            placeholder="🔍 Search files, subjects, versions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "rgba(124,58,237,0.6)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {ALL_TYPES.map((t) => (
              <motion.button
                key={t}
                id={`filter-${t.toLowerCase()}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(t)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontSize: "0.82rem",
                  fontWeight: filter === t ? 600 : 400,
                  background: filter === t
                    ? "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.15))"
                    : "rgba(255,255,255,0.04)",
                  border: filter === t
                    ? "1px solid rgba(124,58,237,0.4)"
                    : "1px solid rgba(255,255,255,0.08)",
                  color: filter === t ? "#fff" : "var(--text-secondary)",
                  cursor: "pointer", transition: "all 0.2s",
                }}
              >
                {t}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Count row */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginBottom: "1.5rem",
            }}
          >
            <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
              Showing{" "}
              <b style={{ color: "var(--text-primary)" }}>{filtered.length}</b> of{" "}
              <b style={{ color: "var(--text-primary)" }}>{files.length}</b> versions
            </span>
            <span style={{
              fontSize: "0.75rem", color: "#10b981",
              display: "flex", alignItems: "center", gap: "5px",
            }}>
              <span style={{
                display: "inline-block", width: "6px", height: "6px",
                borderRadius: "50%", background: "#10b981",
                animation: "pulse-glow 2s infinite",
              }} />
              Real-time (Supabase)
            </span>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⏳</div>
            Connecting to Supabase...
          </motion.div>
        )}

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                padding: "20px",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.25)",
                borderRadius: "14px",
                fontSize: "0.9rem",
                color: "#ef4444",
                marginBottom: "2rem",
              }}
            >
              ⚠ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* File List */}
        {!loading && !error && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <AnimatePresence>
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    textAlign: "center", padding: "5rem 2rem",
                    color: "var(--text-muted)",
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📭</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                    No versions found
                  </div>
                  <div style={{ fontSize: "0.85rem" }}>
                    {files.length === 0
                      ? "Upload your first file version to get started."
                      : "Try adjusting the search or filter."}
                  </div>
                </motion.div>
              ) : (
                filtered.map((file, i) => (
                  <FileCard key={file.id} file={file} onDelete={handleDelete} index={i} />
                ))
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
