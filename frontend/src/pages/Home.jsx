import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stats = [
  { label: "Version Tracking", value: "Git-Powered", icon: "⎇" },
  { label: "Real-Time Sync", value: "Live Backend", icon: "⚡" },
  { label: "Content Types", value: "5 Types", icon: "📦" },
];

const features = [
  {
    icon: "↑",
    title: "Upload & Version",
    desc: "Submit course files with structured version numbers and metadata.",
    color: "#7c3aed",
  },
  {
    icon: "◷",
    title: "Full History",
    desc: "Browse complete history of all uploads across subjects and types.",
    color: "#06b6d4",
  },
  {
    icon: "⎇",
    title: "Git Workflow",
    desc: "Every change is tracked via Git commits, branches and pull requests.",
    color: "#ec4899",
  },
  {
    icon: "🔍",
    title: "Filter & Search",
    desc: "Find any version instantly by subject, type or version number.",
    color: "#10b981",
  },
];

export default function Home() {
  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div className="mesh-bg" />

      {/* Hero */}
      <section style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "5rem 2rem 2rem",
        textAlign: "center",
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 18px",
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: "20px",
            fontSize: "0.82rem",
            color: "var(--accent-purple-light)",
            fontWeight: 600,
            marginBottom: "2rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          <span>⎇</span> Git-Based Version Control for Education
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Course Content{" "}
          <span className="gradient-text">Version Control</span>
          <br />System
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: "1.1rem",
            color: "var(--text-secondary)",
            maxWidth: "600px",
            margin: "0 auto 3rem",
            lineHeight: 1.7,
          }}
        >
          A web-based simulation demonstrating how teachers manage and track
          course materials — powered by Git & GitHub for real version control.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link to="/upload" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary glow-purple"
              style={{
                padding: "14px 32px",
                borderRadius: "12px",
                fontSize: "1rem",
              }}
            >
              ↑ Upload File Version
            </motion.button>
          </Link>
          <Link to="/history" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "14px 32px",
                borderRadius: "12px",
                fontSize: "1rem",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "var(--text-primary)",
                cursor: "pointer",
                fontWeight: 600,
                transition: "all 0.2s",
              }}
            >
              ◷ View History
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Stats Row */}
      <section style={{
        maxWidth: "800px",
        margin: "3rem auto",
        padding: "0 2rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "16px",
      }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
            className="glass-card"
            style={{
              padding: "20px",
              borderRadius: "14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "1.6rem", marginBottom: "8px" }}>{s.icon}</div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "1rem",
              color: "var(--text-primary)",
              marginBottom: "4px",
            }}>
              {s.value}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{s.label}</div>
          </motion.div>
        ))}
      </section>

      {/* Features Grid */}
      <section style={{
        maxWidth: "900px",
        margin: "0 auto 6rem",
        padding: "0 2rem",
      }}>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "1.8rem",
            textAlign: "center",
            marginBottom: "2.5rem",
          }}
        >
          What This System Does
        </motion.h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                padding: "24px",
                cursor: "default",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = f.color + "50")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <div style={{
                width: "48px", height: "48px",
                borderRadius: "14px",
                background: f.color + "20",
                border: `1px solid ${f.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px",
                marginBottom: "16px",
                color: f.color,
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "var(--text-primary)",
                marginBottom: "8px",
              }}>
                {f.title}
              </h3>
              <p style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
