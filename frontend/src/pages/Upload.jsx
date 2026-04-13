import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../lib/supabase";

const FILE_TYPES = ["Notes", "Assignment", "PPT", "Video", "Other"];
const SUBJECTS = [
  "Mathematics", "Physics", "Chemistry", "Biology",
  "Computer Science", "English", "History", "Other",
];

export default function Upload() {
  const [form, setForm] = useState({
    name: "",
    version: "",
    subject: "Computer Science",
    type: "Notes",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.version.trim()) {
      setError("File name and version are required.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { error: sbError } = await supabase
        .from("files")
        .insert([
          {
            name: form.name.trim(),
            version: form.version.trim(),
            subject: form.subject,
            type: form.type,
            description: form.description.trim(),
          },
        ]);

      if (sbError) throw sbError;

      setSuccess(true);
      setForm({ name: "", version: "", subject: "Computer Science", type: "Notes", description: "" });
      setTimeout(() => setSuccess(false), 3500);
    } catch (err) {
      setError(
        err.message ||
        "Upload failed. Make sure your Supabase table 'files' exists and .env is configured."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
    fontFamily: "'Inter', sans-serif",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    fontSize: "0.82rem",
    fontWeight: 600,
    color: "var(--text-secondary)",
    marginBottom: "6px",
    display: "block",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      <div style={{ maxWidth: "620px", margin: "0 auto", padding: "4rem 2rem" }}>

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
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.25)",
            borderRadius: "20px",
            fontSize: "0.78rem",
            color: "var(--accent-purple-light)",
            fontWeight: 600, marginBottom: "1.2rem",
            textTransform: "uppercase", letterSpacing: "0.05em",
          }}>
            ↑ New Version
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2.2rem", fontWeight: 800,
            lineHeight: 1.15, marginBottom: "0.75rem",
          }}>
            Upload{" "}
            <span className="gradient-text">Course File</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6 }}>
            Register a new version of a course file. Every upload is saved to{" "}
            <strong style={{ color: "var(--accent-green)" }}>Supabase</strong> and creates a tracked
            entry in the version history.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "20px",
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          {/* File Name */}
          <div>
            <label style={labelStyle}>File Name *</label>
            <input
              id="upload-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Chapter 3 - Data Structures"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(124,58,237,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Version + Type row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>Version Number *</label>
              <input
                id="upload-version"
                name="version"
                value={form.version}
                onChange={handleChange}
                placeholder="e.g. 1.0, 2.1"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "rgba(124,58,237,0.6)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <div>
              <label style={labelStyle}>File Type</label>
              <select
                id="upload-type"
                name="type"
                value={form.type}
                onChange={handleChange}
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                {FILE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label style={labelStyle}>Subject</label>
            <select
              id="upload-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              style={{ ...inputStyle, cursor: "pointer" }}
            >
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Description (Optional)</label>
            <textarea
              id="upload-desc"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Brief note about this version..."
              style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(124,58,237,0.6)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  padding: "12px 16px",
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "10px",
                  fontSize: "0.85rem",
                  color: "#ef4444",
                }}
              >
                ⚠ {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.button
            id="upload-submit"
            type="submit"
            disabled={loading}
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            className="btn-primary"
            style={{
              padding: "14px",
              borderRadius: "12px",
              fontSize: "1rem",
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "⏳ Saving to Supabase..." : "↑ Upload File Version"}
          </motion.button>
        </motion.form>

        {/* Success toast */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              style={{
                marginTop: "20px",
                padding: "16px 20px",
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.3)",
                borderRadius: "14px",
                display: "flex", alignItems: "center", gap: "12px",
                color: "#10b981",
                fontWeight: 600,
              }}
            >
              <span style={{ fontSize: "1.4rem" }}>✅</span>
              <div>
                <div>File version saved to Supabase!</div>
                <div style={{ fontWeight: 400, fontSize: "0.82rem", opacity: 0.8 }}>
                  View it in the History page.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
