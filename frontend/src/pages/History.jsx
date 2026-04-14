import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../lib/supabase";
import FileCard from "../components/FileCard";
import { History, Search, Loader2, Inbox, Wifi, AlertTriangle } from "lucide-react";

const ALL_TYPES = ["All", "Notes", "Assignment", "PPT", "Video", "Other"];
const ACADEMIC_YEARS = ["All Years", "1st Year", "2nd Year", "3rd Year", "4th Year"];

export default function HistoryPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All Years");
  const [search, setSearch] = useState("");

  const fetchFiles = async () => {
    const { data, error: sbErr } = await supabase
      .from("files")
      .select("*")
      .order("created_at", { ascending: false });
    if (sbErr) setError("Could not sync records: " + sbErr.message);
    else { setFiles(data ?? []); setError(""); }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFiles();
    const channel = supabase
      .channel("files-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "files" }, fetchFiles)
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  const handleDelete = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const filtered = files.filter((f) => {
    const matchType = filter === "All" || f.type === filter;
    
    let dbYear = "";
    let dbSub = f.subject || "";
    if (dbSub.includes(" | ")) {
      const parts = dbSub.split(" | ");
      dbYear = parts[0];
      dbSub = parts[1];
    }
    
    const matchYear = yearFilter === "All Years" || dbYear.startsWith(yearFilter);
    
    const q = search.toLowerCase();
    const matchSearch = !q || f.name?.toLowerCase().includes(q) || dbSub.toLowerCase().includes(q) || f.version?.toLowerCase().includes(q);
    
    return matchType && matchYear && matchSearch;
  });

  return (
    <div style={{ paddingTop: "68px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      <div style={{ maxWidth: "980px", margin: "0 auto", padding: "3rem 1.5rem 6rem" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "3rem", textAlign: "center" }}
        >
          <span className="pill" style={{ marginBottom: "1.2rem", display: "inline-flex" }}>
            <History size={12} />
            Global Ledger
          </span>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2.5rem", fontWeight: 800,
            color: "var(--text-primary)", lineHeight: 1.12,
            marginBottom: "0.8rem",
          }}>
            Material <span className="gradient-text">History</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Browse all uploaded resources across subjects in real-time. Click "Open Resource" to access any file.
          </p>
        </motion.div>

        {/* Search + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex", gap: "14px", flexWrap: "wrap",
            alignItems: "center", justifyContent: "space-between",
            marginBottom: "2rem",
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(16px)",
            padding: "14px 16px",
            borderRadius: "16px",
            border: "1px solid var(--border-soft)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div style={{ position: "relative", flexGrow: 1, minWidth: "220px", maxWidth: "320px" }}>
            <Search size={15} style={{ position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search files, subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              style={{ paddingLeft: "38px" }}
            />
          </div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", width: "100%", justifyContent: "flex-end" }}>
            {ACADEMIC_YEARS.map((y) => (
              <motion.button
                key={y}
                onClick={() => setYearFilter(y)}
                style={{
                  padding: "6px 14px", borderRadius: "8px", fontSize: "0.8rem",
                  fontFamily: "inherit", fontWeight: yearFilter === y ? 800 : 600,
                  background: yearFilter === y ? "var(--bg-secondary)" : "transparent",
                  border: yearFilter === y ? "1px solid var(--border)" : "1px solid transparent",
                  color: yearFilter === y ? "var(--accent-primary)" : "var(--text-secondary)",
                  cursor: "pointer", transition: "all 0.1s",
                }}
              >
                {y}
              </motion.button>
            ))}
          </div>
          <div style={{ width: "100%", height: "1px", background: "var(--border-soft)", margin: "4px 0" }} />
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end", width: "100%" }}>
            {ALL_TYPES.map((t) => (
              <motion.button
                key={t}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(t)}
                style={{
                  padding: "8px 16px", borderRadius: "9px", fontSize: "0.83rem",
                  fontFamily: "inherit",
                  fontWeight: filter === t ? 700 : 500,
                  background: filter === t ? "var(--accent-primary)" : "#fff",
                  border: filter === t ? "none" : "1px solid rgba(0,0,0,0.09)",
                  color: filter === t ? "#fff" : "var(--text-secondary)",
                  cursor: "pointer", transition: "all 0.18s",
                  boxShadow: filter === t ? "0 4px 14px rgba(128, 0, 0, 0.2)" : "none",
                }}
              >
                {t}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Meta row */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem", padding: "0 4px" }}
          >
            <span style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
              Showing <strong style={{ color: "var(--text-primary)" }}>{filtered.length}</strong> of{" "}
              <strong style={{ color: "var(--text-primary)" }}>{files.length}</strong> records
            </span>
            <span style={{
              fontSize: "0.8rem", color: "#059669", fontWeight: 600,
              display: "flex", alignItems: "center", gap: "6px",
              background: "rgba(5,150,105,0.08)", padding: "4px 12px", borderRadius: "20px",
            }}>
              <Wifi size={12} />
              Live Sync
            </span>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: "center", padding: "6rem 2rem" }}>
            <Loader2 size={32} color="var(--text-muted)" style={{ animation: "spin 1s linear infinite", margin: "0 auto 16px" }} />
            <div style={{ color: "var(--text-muted)", fontWeight: 500 }}>Syncing records...</div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "18px 20px",
                background: "rgba(220,38,38,0.06)",
                border: "1px solid rgba(220,38,38,0.18)",
                borderRadius: "14px", marginBottom: "2rem",
                color: "#b91c1c", fontSize: "0.92rem",
              }}
            >
              <AlertTriangle size={18} style={{ flexShrink: 0 }} />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* File List */}
        {!loading && !error && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <AnimatePresence>
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{
                    textAlign: "center", padding: "6rem 2rem",
                    background: "rgba(255,255,255,0.6)",
                    borderRadius: "24px",
                    border: "2px dashed rgba(0,0,0,0.07)",
                  }}
                >
                  <Inbox size={42} color="var(--text-muted)" style={{ margin: "0 auto 16px", opacity: 0.6 }} />
                  <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px" }}>
                    No resources found
                  </div>
                  <div style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                    {files.length === 0
                      ? "Upload your first resource to populate the ledger."
                      : "No records match your current search or filter."}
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
