import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import {
  UploadCloud, Link2, FileText, ChevronDown, CheckCircle2,
  AlertCircle, Loader2, FilePlus, Search, Info, GitCommit
} from "lucide-react";

const FILE_TYPES = ["Notes", "Assignment", "PPT", "Video", "Other"];
const ACADEMIC_YEARS = [
  "1st Year (B.Tech CSE)", 
  "2nd Year (B.Tech CSE)", 
  "3rd Year (B.Tech CSE)", 
  "4th Year (B.Tech CSE)"
];

// Auto-version math: "1.4" → minor: "1.5", major: "2.0"
const getNextVersions = (latestStr) => {
  if (!latestStr) return { minor: "1.0", major: "1.0" };
  const parts = latestStr.replace(/^v/, "").split(".").map((x) => parseInt(x) || 0);
  const major = parts[0] ?? 1;
  const minor = parts[1] ?? 0;
  return { minor: `${major}.${minor + 1}`, major: `${major + 1}.0` };
};

const MAX_FILE_MB = 45;

export default function Upload() {
  const { user } = useAuth();
  const [uploadMode, setUploadMode] = useState("file");
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const [form, setForm] = useState({
    name: "",
    academicYear: "1st Year (B.Tech CSE)",
    subject: "",
    type: "Notes",
    description: "",
    file_url: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Smart versioning
  const [isCheckingVersion, setIsCheckingVersion] = useState(false);
  const [dbLatestVersion, setDbLatestVersion] = useState(null);
  const [updateType, setUpdateType] = useState("minor");

  // Debounced DB lookup for version
  useEffect(() => {
    if (!form.name.trim() || !user) {
      setDbLatestVersion(null);
      setIsCheckingVersion(false);
      return;
    }
    setIsCheckingVersion(true);
    const id = setTimeout(async () => {
      try {
        const normalizedInput = form.name.replace(/[\s-]/g, '').toLowerCase();

        const { data } = await supabase
          .from("files")
          .select("name, version")
          .eq("user_id", user.id);

        if (data && data.length > 0) {
          const matchedFiles = data.filter(f => f.name.replace(/[\s-]/g, '').toLowerCase() === normalizedInput);
          
          if (matchedFiles.length > 0) {
            let hMaj = 0, hMin = 0, highest = null;
            matchedFiles.forEach(({ version }) => {
              if (!version) return;
              const p = version.replace(/^v/, "").split(".").map((x) => parseInt(x) || 0);
              const m = p[0] ?? 0, n = p[1] ?? 0;
              if (m > hMaj || (m === hMaj && n > hMin)) {
                hMaj = m; hMin = n; highest = version;
              }
            });
            setDbLatestVersion(highest);
          } else {
            setDbLatestVersion(null);
          }
        } else {
          setDbLatestVersion(null);
        }
      } catch (err) {
        console.error("Version check error:", err);
      } finally {
        setIsCheckingVersion(false);
      }
    }, 650);
    return () => clearTimeout(id);
  }, [form.name, user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setError(`File exceeds ${MAX_FILE_MB}MB limit. Please compress or use an external link.`);
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`File exceeds ${MAX_FILE_MB}MB limit. Please compress or use an external link.`);
      return;
    }
    setSelectedFile(file);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("File name is required."); return; }
    if (uploadMode === "file" && !selectedFile) { setError("Please select a file to upload."); return; }
    if (uploadMode === "link" && !form.file_url.trim()) { setError("Please paste a valid external link."); return; }

    setLoading(true);
    setError("");

    try {
      let finalUrl = form.file_url.trim();

      if (uploadMode === "file") {
        const ext = selectedFile.name.split(".").pop();
        const path = `${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: upErr } = await supabase.storage.from("course_files").upload(path, selectedFile);
        if (upErr) throw new Error("Storage upload failed: " + upErr.message);
        const { data: { publicUrl } } = supabase.storage.from("course_files").getPublicUrl(path);
        finalUrl = publicUrl;
      }

      const proposals = getNextVersions(dbLatestVersion);
      const finalVersion = dbLatestVersion ? proposals[updateType] : "1.0";

      const { error: dbErr } = await supabase.from("files").insert([{
        name: form.name.trim(),
        version: finalVersion,
        subject: `${form.academicYear} | ${form.subject.trim()}`,
        type: form.type,
        description: form.description.trim(),
        file_url: finalUrl || null,
        user_id: user?.id ?? null,
      }]);
      if (dbErr) throw dbErr;

      setSuccess(true);
      setForm({ name: "", academicYear: "1st Year (B.Tech CSE)", subject: "", type: "Notes", description: "", file_url: "" });
      setSelectedFile(null);
      setDbLatestVersion(null);
      setUpdateType("minor");
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const proposals = getNextVersions(dbLatestVersion);
  const finalVersionDisplay = dbLatestVersion ? proposals[updateType] : "1.0";

  return (
    <div style={{ paddingTop: "68px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "3rem 1.5rem 6rem" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "2.5rem", textAlign: "center" }}
        >
          <span className="pill" style={{ marginBottom: "1.2rem", display: "inline-flex" }}>
            <UploadCloud size={12} />
            Publish Content
          </span>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2.4rem", fontWeight: 800,
            color: "var(--text-primary)", lineHeight: 1.15,
            marginBottom: "0.75rem",
          }}>
            Upload <span className="gradient-text">Resource</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.7, maxWidth: "480px", margin: "0 auto" }}>
            Publish a new version of your course material. The system auto-tracks versions and stores resources securely.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card"
          style={{ borderRadius: "24px", padding: "36px", display: "flex", flexDirection: "column", gap: "28px" }}
        >

          {/* ── File Name + Smart Versioning ── */}
          <div style={{
            background: "rgba(0, 82, 255, 0.02)",
            border: "1px solid rgba(0, 82, 255, 0.1)",
            borderRadius: "16px",
            padding: "22px",
            display: "flex", flexDirection: "column", gap: "18px",
          }}>
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                <FilePlus size={14} />
                File Name <span style={{ color: "var(--accent-primary)" }}>*</span>
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Chapter 4 – Operating Systems"
                className="form-input"
              />
            </div>

            {/* Smart version widget */}
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                <GitCommit size={14} />
                Intelligent Auto-Versioning
              </label>
              <div style={{
                background: "#fff",
                border: "1.5px solid rgba(0,0,0,0.09)",
                borderRadius: "12px",
                padding: "14px 16px",
                minHeight: "58px",
                display: "flex", alignItems: "center",
              }}>
                {isCheckingVersion ? (
                  <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />
                    Scanning version ledger...
                  </span>
                ) : !form.name.trim() ? (
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <Search size={14} /> Enter a file name to detect versions...
                  </span>
                ) : !dbLatestVersion ? (
                  <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "#059669", fontWeight: 700, fontSize: "0.95rem" }}>
                    <CheckCircle2 size={16} color="#059669" />
                    New document — will be assigned <span style={{ background: "rgba(5,150,105,0.1)", padding: "2px 10px", borderRadius: "6px", marginLeft: "4px" }}>v1.0</span>
                  </span>
                ) : (
                  <div style={{ width: "100%" }}>
                    <p style={{ fontSize: "0.82rem", color: "var(--accent-primary)", fontWeight: 700, marginBottom: "10px" }}>
                      Existing record found at v{dbLatestVersion}. Select update scope:
                    </p>
                    <div style={{ display: "flex", gap: "10px" }}>
                      {[
                        { key: "minor", label: `Minor Update`, version: proposals.minor, desc: "Bug fixes, additions" },
                        { key: "major", label: `Major Rework`, version: proposals.major, desc: "Full content revision" },
                      ].map(({ key, label, version, desc }) => (
                        <label key={key} style={{
                          flex: 1, padding: "12px", cursor: "pointer",
                          border: updateType === key ? "2px solid var(--accent-primary)" : "1.5px solid rgba(0,0,0,0.09)",
                          borderRadius: "10px",
                          background: updateType === key ? "rgba(0, 82, 255, 0.05)" : "transparent",
                          transition: "all 0.2s",
                        }}>
                          <input type="radio" name="updateType" value={key} checked={updateType === key} onChange={() => setUpdateType(key)} style={{ display: "none" }} />
                          <div style={{ fontWeight: 700, fontSize: "0.9rem", color: updateType === key ? "var(--accent-primary)" : "var(--text-primary)", marginBottom: "3px" }}>
                            {label} <span style={{ opacity: 0.7 }}>• v{version}</span>
                          </div>
                          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{desc}</div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Resource Upload ── */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                <UploadCloud size={14} />
                Resource <span style={{ color: "var(--accent-primary)" }}>*</span>
              </label>
              <div style={{ display: "flex", background: "rgba(0,0,0,0.05)", padding: "3px", borderRadius: "9px" }}>
                {[
                  { key: "file", label: "Direct Upload" },
                  { key: "link", label: "External Link" },
                ].map(({ key, label }) => (
                  <button key={key} type="button" onClick={() => setUploadMode(key)} style={{
                    padding: "5px 13px", borderRadius: "7px", border: "none",
                    background: uploadMode === key ? "#fff" : "transparent",
                    color: uploadMode === key ? "var(--accent-primary)" : "var(--text-muted)",
                    fontWeight: uploadMode === key ? 700 : 500,
                    fontSize: "0.82rem",
                    boxShadow: uploadMode === key ? "0 1px 5px rgba(0,0,0,0.08)" : "none",
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{label}</button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {uploadMode === "link" ? (
                <motion.div key="link" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                  <div style={{ position: "relative" }}>
                    <Link2 size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input
                      type="url"
                      name="file_url"
                      value={form.file_url}
                      onChange={handleChange}
                      placeholder="https://drive.google.com/... or https://youtube.com/..."
                      className="form-input"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="file"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  style={{
                    position: "relative",
                    border: `2px dashed ${dragOver ? "var(--accent-primary)" : selectedFile ? "rgba(5,150,105,0.4)" : "rgba(0,0,0,0.12)"}`,
                    borderRadius: "14px",
                    background: dragOver ? "rgba(0, 82, 255, 0.05)" : selectedFile ? "rgba(5,150,105,0.03)" : "var(--bg-secondary)",
                    padding: "32px 24px",
                    textAlign: "center",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="file"
                    onChange={handleFileSelect}
                    style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }}
                  />
                  {selectedFile ? (
                    <>
                      <CheckCircle2 size={28} color="#059669" style={{ margin: "0 auto 10px" }} />
                      <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>{selectedFile.name}</div>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB · Ready to upload
                      </div>
                    </>
                  ) : (
                    <>
                      <UploadCloud size={30} color="var(--text-muted)" style={{ margin: "0 auto 10px", opacity: 0.7 }} />
                      <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "5px" }}>
                        Drop file here or click to browse
                      </div>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        Supports PDF, PPT, DOCX, MP4, images — max {MAX_FILE_MB}MB
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Type + Subject ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                <FileText size={14} />
                Material Type
              </label>
              <div style={{ position: "relative" }}>
                <select name="type" value={form.type} onChange={handleChange} className="form-input" style={{ appearance: "none", paddingRight: "36px", cursor: "pointer" }}>
                  {FILE_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
                <ChevronDown size={15} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
              </div>
            </div>
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                <Info size={14} />
                B.Tech target Year
              </label>
              <div style={{ position: "relative", marginBottom: "18px" }}>
                <select name="academicYear" value={form.academicYear} onChange={handleChange} className="form-input" style={{ appearance: "none", paddingRight: "36px", cursor: "pointer" }}>
                  {ACADEMIC_YEARS.map((y) => <option key={y}>{y}</option>)}
                </select>
                <ChevronDown size={15} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
              </div>

              <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                <FilePlus size={14} />
                Specific Subject <span style={{ color: "var(--accent-primary)" }}>*</span>
              </label>
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="e.g. Operating Systems"
                className="form-input"
              />
            </div>
          </div>

          {/* ── Description ── */}
          <div>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
              Changelog / Notes <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(optional)</span>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Briefly describe what changed or what students should focus on..."
              className="form-input"
              style={{ resize: "vertical", lineHeight: 1.6 }}
            />
          </div>

          {/* ── Error ── */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  display: "flex", alignItems: "flex-start", gap: "10px",
                  padding: "12px 14px",
                  background: "rgba(220,38,38,0.07)",
                  border: "1px solid rgba(220,38,38,0.18)",
                  borderRadius: "12px",
                  color: "#b91c1c",
                  fontSize: "0.9rem",
                  overflow: "hidden",
                }}
              >
                <AlertCircle size={15} style={{ marginTop: "2px", flexShrink: 0 }} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Submit ── */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            className="btn-primary "
            style={{ padding: "16px", borderRadius: "13px", fontSize: "1rem", fontWeight: 700 }}
          >
            {loading ? (
              <><Loader2 size={17} style={{ animation: "spin 1s linear infinite" }} /> Uploading Securely...</>
            ) : (
              <><UploadCloud size={17} /> Publish Version {finalVersionDisplay}</>
            )}
          </motion.button>
        </motion.form>

        {/* ── Success Toast ── */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.95 }}
              style={{
                marginTop: "20px",
                padding: "20px 22px",
                background: "rgba(5,150,105,0.08)",
                border: "1px solid rgba(5,150,105,0.2)",
                borderRadius: "16px",
                display: "flex", alignItems: "center", gap: "14px",
              }}
            >
              <div style={{
                width: "42px", height: "42px", borderRadius: "12px",
                background: "rgba(5,150,105,0.12)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <CheckCircle2 size={22} color="#059669" />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: "#065f46", fontSize: "1rem", marginBottom: "3px" }}>
                  Resource Published!
                </div>
                <div style={{ color: "#047857", fontSize: "0.88rem" }}>
                  Version {finalVersionDisplay} recorded in the global ledger.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
