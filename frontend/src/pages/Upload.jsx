import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../lib/supabase";

const FILE_TYPES = ["Notes", "Assignment", "PPT", "Video", "Other"];
const SUBJECTS = [
  "Mathematics", "Physics", "Chemistry", "Biology",
  "Computer Science", "English", "History", "Other",
];

export default function Upload() {
  const [uploadMode, setUploadMode] = useState("file"); // "file" or "link"
  const [selectedFile, setSelectedFile] = useState(null);
  
  const [form, setForm] = useState({
    name: "",
    version: "",
    subject: "Computer Science",
    type: "Notes",
    description: "",
    file_url: "",
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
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
      let finalFileUrl = form.file_url.trim();

      // Handle Physical File Upload
      if (uploadMode === "file") {
        if (!selectedFile) {
           throw new Error("Please select a file to upload.");
        }
        
        const fileExt = selectedFile.name.split('.').pop();
        const filePath = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from("course_files")
          .upload(filePath, selectedFile);
          
        if (uploadError) {
           throw new Error("Storage Error: " + uploadError.message + " (Did you run the SQL script to create the bucket?)");
        }
        
        const { data: { publicUrl } } = supabase.storage
          .from("course_files")
          .getPublicUrl(filePath);
          
        finalFileUrl = publicUrl;
      }

      // Handle DB metadata insertion
      const { error: sbError } = await supabase
        .from("files")
        .insert([
          {
            name: form.name.trim(),
            version: form.version.trim(),
            subject: form.subject,
            type: form.type,
            description: form.description.trim(),
            file_url: finalFileUrl || null,
          },
        ]);

      if (sbError) throw sbError;

      setSuccess(true);
      setForm({ name: "", version: "", subject: "Computer Science", type: "Notes", description: "", file_url: "" });
      setSelectedFile(null);
      setTimeout(() => setSuccess(false), 3500);
      
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    background: "#ffffff",
    border: "1px solid rgba(0,0,0,0.1)",
    borderRadius: "14px",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
    fontFamily: "'Inter', sans-serif",
    transition: "all 0.2s",
  };

  const labelStyle = {
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "var(--text-secondary)",
    marginBottom: "8px",
    display: "block",
  };

  return (
    <div style={{ paddingTop: "100px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "2rem 2rem 5rem" }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3rem", textAlign: "center" }}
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
            ↑ Publish Content
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2.5rem", fontWeight: 800,
            lineHeight: 1.15, marginBottom: "0.75rem",
            color: "var(--text-primary)"
          }}>
            Upload{" "}
            <span className="gradient-text">Resource</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "500px", margin: "0 auto" }}>
            Submit a new iteration of course materials. Upload files securely or attach external links dynamically.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass-card"
          style={{
            borderRadius: "24px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* File Name */}
          <div>
            <label style={labelStyle}>File Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Chapter 3 - Data Structures Integration"
              style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = "var(--accent-primary)"; e.target.style.boxShadow = "0 0 0 2px rgba(128,0,0,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(0,0,0,0.1)"; e.target.style.boxShadow = "none"; }}
            />
          </div>

          {/* DUAL MODE UPLOAD */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <label style={{ ...labelStyle, marginBottom: 0 }}>Resource Delivery Mechanism *</label>
              <div style={{ background: "rgba(0,0,0,0.05)", padding: "4px", borderRadius: "10px", display: "flex" }}>
                <button
                  type="button"
                  onClick={() => setUploadMode("file")}
                  style={{
                    padding: "6px 14px", borderRadius: "8px", border: "none",
                    background: uploadMode === "file" ? "#ffffff" : "transparent",
                    color: uploadMode === "file" ? "var(--accent-primary)" : "var(--text-secondary)",
                    fontWeight: uploadMode === "file" ? 700 : 500,
                    boxShadow: uploadMode === "file" ? "0 2px 8px rgba(0,0,0,0.05)" : "none",
                    cursor: "pointer", transition: "all 0.2s"
                  }}
                >
                  Direct Upload
                </button>
                <button
                  type="button"
                  onClick={() => setUploadMode("link")}
                  style={{
                    padding: "6px 14px", borderRadius: "8px", border: "none",
                    background: uploadMode === "link" ? "#ffffff" : "transparent",
                    color: uploadMode === "link" ? "var(--accent-primary)" : "var(--text-secondary)",
                    fontWeight: uploadMode === "link" ? 700 : 500,
                    boxShadow: uploadMode === "link" ? "0 2px 8px rgba(0,0,0,0.05)" : "none",
                    cursor: "pointer", transition: "all 0.2s"
                  }}
                >
                  External Link
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {uploadMode === "link" ? (
                <motion.input
                  key="link-mode"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10, transition: { duration: 0.1} }}
                  type="url"
                  name="file_url"
                  required
                  value={form.file_url}
                  onChange={handleChange}
                  placeholder="https://drive.google.com/... or https://youtube.com/..."
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--accent-primary)"; e.target.style.boxShadow = "0 0 0 2px rgba(128,0,0,0.1)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(0,0,0,0.1)"; e.target.style.boxShadow = "none"; }}
                />
              ) : (
                <motion.div
                  key="file-mode"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10, transition: { duration: 0.1} }}
                  style={{
                    border: "2px dashed rgba(128,0,0,0.2)",
                    borderRadius: "16px",
                    background: "rgba(128,0,0,0.02)",
                    padding: "30px 20px",
                    textAlign: "center",
                    position: "relative",
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--accent-primary)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(128,0,0,0.2)"}
                >
                  <input
                    type="file"
                    onChange={handleFileChange}
                    style={{
                      position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
                      opacity: 0, cursor: "pointer"
                    }}
                  />
                  <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{selectedFile ? "📄" : "📤"}</div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    {selectedFile ? selectedFile.name : "Click or drag a file here to upload"}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "6px" }}>
                    {selectedFile ? `Ready to securely upload (${(selectedFile.size / 1024 / 1024).toFixed(2)} MB)` : "Supports PDF, PPT, Word, Excel, Images"}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Version + Type row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label style={labelStyle}>Version Logic *</label>
              <input
                name="version"
                value={form.version}
                onChange={handleChange}
                placeholder="e.g. 1.0, 2.1.4"
                style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = "var(--accent-primary)"; e.target.style.boxShadow = "0 0 0 2px rgba(128,0,0,0.1)"; }}
                onBlur={(e) => { e.target.style.borderColor = "rgba(0,0,0,0.1)"; e.target.style.boxShadow = "none"; }}
              />
            </div>
            <div>
              <label style={labelStyle}>Material Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                style={{ ...inputStyle, cursor: "pointer", background: "var(--bg-secondary)" }}
              >
                {FILE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label style={labelStyle}>Subject Area</label>
            <select
              name="subject"
              value={form.subject}
              onChange={handleChange}
              style={{ ...inputStyle, cursor: "pointer", background: "var(--bg-secondary)" }}
            >
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Changelog / Notes (Optional)</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              placeholder="Brief note about the changes or instructions for students..."
              style={{ ...inputStyle, background: "var(--bg-secondary)", resize: "vertical", lineHeight: 1.6 }}
              onFocus={(e) => { e.target.style.borderColor = "var(--accent-primary)"; e.target.style.boxShadow = "0 0 0 2px rgba(128,0,0,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(0,0,0,0.1)"; e.target.style.boxShadow = "none"; }}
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
                  padding: "14px 16px",
                  background: "rgba(220,38,38,0.1)",
                  border: "1px solid rgba(220,38,38,0.2)",
                  borderRadius: "12px",
                  fontSize: "0.95rem",
                  color: "#b91c1c",
                  textAlign: "center",
                  overflow: "hidden"
                }}
              >
                ⚠ {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.button
             type="submit"
             disabled={loading}
             whileHover={!loading ? { scale: 1.02 } : {}}
             whileTap={!loading ? { scale: 0.98 } : {}}
             className="btn-primary glow-primary"
             style={{
               padding: "18px",
               borderRadius: "14px",
               fontSize: "1.05rem",
               fontWeight: 700,
               opacity: loading ? 0.7 : 1,
               cursor: loading ? "not-allowed" : "pointer",
               marginTop: "10px"
             }}
          >
             {loading ? "⏳ Securely Uploading Resource..." : "Publish Resource 🚀"}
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
                marginTop: "24px",
                padding: "20px",
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "16px",
                display: "flex", alignItems: "center", gap: "16px",
                color: "#059669",
              }}
            >
              <div style={{ fontSize: "1.8rem", background: "white", borderRadius: "50%", padding: "4px" }}>✅</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: "4px" }}>Successfully Uploaded!</div>
                <div style={{ fontWeight: 500, fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                  Resource firmly hosted and recorded to the global ledger.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
