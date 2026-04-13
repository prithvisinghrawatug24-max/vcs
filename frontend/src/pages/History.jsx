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
    padding: "12px 18px",
    background: "#ffffff",
    border: "1px solid rgba(0,0,0,0.1)",
    borderRadius: "12px",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    width: "300px",
    transition: "all 0.2s",
  };

  return (
    <div style={{ paddingTop: "100px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "2rem 2rem 5rem" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3.5rem", textAlign: "center" }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 18px",
            background: "rgba(128, 0, 0, 0.05)",
            border: "1px solid rgba(128, 0, 0, 0.15)",
            borderRadius: "30px",
            fontSize: "0.8rem",
            color: "var(--accent-primary)",
            fontWeight: 700, marginBottom: "1.2rem",
            textTransform: "uppercase", letterSpacing: "0.05em",
          }}>
            ◷ Global Ledger
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2.8rem", fontWeight: 800,
            lineHeight: 1.15, marginBottom: "1rem",
            color: "var(--text-primary)"
          }}>
            Material{" "}
            <span className="gradient-text">History</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "600px", margin: "0 auto" }}>
            Browse and access all previous versions seamlessly tracked through the cloud infrastructure.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: "flex", gap: "16px", flexWrap: "wrap",
            alignItems: "center", justifyContent: "space-between", marginBottom: "2rem",
            background: "rgba(255,255,255,0.5)", padding: "16px", borderRadius: "16px",
            border: "1px solid rgba(0,0,0,0.05)", backdropFilter: "blur(10px)"
          }}
        >
          <input
            id="history-search"
            type="text"
            placeholder="🔍 Search files, subjects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={inputStyle}
            onFocus={(e) => { e.target.style.borderColor = "var(--accent-primary)"; e.target.style.boxShadow = "0 0 0 2px rgba(128,0,0,0.1)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(0,0,0,0.1)"; e.target.style.boxShadow = "none"; }}
          />
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {ALL_TYPES.map((t) => (
              <motion.button
                key={t}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(t)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "10px",
                  fontSize: "0.85rem",
                  fontWeight: filter === t ? 600 : 500,
                  background: filter === t
                    ? "var(--accent-primary)"
                    : "#ffffff",
                  border: filter === t
                    ? "1px solid var(--accent-primary)"
                    : "1px solid rgba(0,0,0,0.1)",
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
              padding: "0 8px"
            }}
          >
            <span style={{ color: "var(--text-muted)", fontSize: "0.9rem", fontWeight: 500 }}>
              Showing{" "}
              <b style={{ color: "var(--text-primary)" }}>{filtered.length}</b> of{" "}
              <b style={{ color: "var(--text-primary)" }}>{files.length}</b> records
            </span>
            <span style={{
              fontSize: "0.8rem", color: "#059669", fontWeight: 600,
              display: "flex", alignItems: "center", gap: "6px",
              background: "rgba(16,185,129,0.1)", padding: "4px 12px", borderRadius: "20px"
            }}>
              <span style={{
                display: "inline-block", width: "8px", height: "8px",
                borderRadius: "50%", background: "#10b981",
                animation: "pulse-glow 2s infinite",
              }} />
              Real-time Sync
            </span>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: "6rem 2rem", color: "var(--text-muted)" }}
          >
            <div className="animate-float" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>⏳</div>
            <div style={{ fontWeight: 600 }}>Syncing records...</div>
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
                background: "rgba(220,38,38,0.05)",
                border: "1px solid rgba(220,38,38,0.2)",
                borderRadius: "16px",
                fontSize: "0.95rem",
                color: "#b91c1c",
                marginBottom: "2rem",
                textAlign: "center"
              }}
            >
              ⚠ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* File List */}
        {!loading && !error && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <AnimatePresence>
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    textAlign: "center", padding: "6rem 2rem",
                    color: "var(--text-muted)",
                    background: "rgba(255,255,255,0.5)",
                    borderRadius: "24px",
                    border: "2px dashed rgba(0,0,0,0.05)"
                  }}
                >
                  <div style={{ fontSize: "3.5rem", marginBottom: "1.5rem", opacity: 0.8 }}>📭</div>
                  <div style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--text-primary)" }}>
                    No resources found
                  </div>
                  <div style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                    {files.length === 0
                      ? "Publish your first resource to establish the version track."
                      : "No records match your active filters."}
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
