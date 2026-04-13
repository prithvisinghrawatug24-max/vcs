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
    color: "#800000",
  },
  {
    icon: "◷",
    title: "Full History",
    desc: "Browse complete history of all uploads across subjects and types.",
    color: "#4a0000",
  },
  {
    icon: "⎇",
    title: "Git Workflow",
    desc: "Every change is tracked via Git commits, branches and pull requests.",
    color: "#a52a2a",
  },
  {
    icon: "🔍",
    title: "Filter & Search",
    desc: "Find any version instantly by subject, type or version number.",
    color: "#800000",
  },
];

export default function Home() {
  return (
    <div style={{ paddingTop: "100px", minHeight: "100vh" }}>
      <div className="mesh-bg" />

      {/* Hero */}
      <section style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "6rem 2rem 4rem",
        textAlign: "center",
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "8px 24px",
            background: "rgba(128, 0, 0, 0.05)",
            border: "1px solid rgba(128, 0, 0, 0.15)",
            borderRadius: "30px",
            fontSize: "0.85rem",
            color: "var(--accent-primary)",
            fontWeight: 700,
            marginBottom: "2.5rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            boxShadow: "0 4px 20px rgba(128, 0, 0, 0.03)"
          }}
        >
          <span>⎇</span> Git-Based Version Control for Education
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(3rem, 7vw, 5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: "2rem",
            letterSpacing: "-0.03em",
            color: "var(--text-primary)"
          }}
        >
          Course Content<br />
          <span className="gradient-text">Version Control</span>
          <br />System
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          style={{
            fontSize: "1.2rem",
            color: "var(--text-secondary)",
            maxWidth: "640px",
            margin: "0 auto 3.5rem",
            lineHeight: 1.8,
            fontWeight: 400,
          }}
        >
          A highly-optimized simulation demonstrating how to manage, track,
          and collaborate on academic materials securely.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link to="/upload" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary glow-primary"
              style={{
                padding: "16px 40px",
                borderRadius: "14px",
                fontSize: "1.05rem",
              }}
            >
              ↑ Upload File Version
            </motion.button>
          </Link>
          <Link to="/history" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "16px 40px",
                borderRadius: "14px",
                fontSize: "1.05rem",
                background: "#ffffff",
                border: "1px solid rgba(0,0,0,0.1)",
                color: "var(--text-primary)",
                cursor: "pointer",
                fontWeight: 600,
                transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(128,0,0,0.3)";
                e.currentTarget.style.color = "var(--accent-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
                e.currentTarget.style.color = "var(--text-primary)";
              }}
            >
              ◷ View History
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Stats Row */}
      <section style={{
        maxWidth: "900px",
        margin: "2rem auto 5rem",
        padding: "0 2rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "24px",
      }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.1, ease: "easeOut" }}
            className="glass-card"
            style={{
              padding: "28px",
              borderRadius: "20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "12px", color: "var(--accent-primary)" }}>{s.icon}</div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "1.2rem",
              color: "var(--text-primary)",
              marginBottom: "6px",
            }}>
              {s.value}
            </div>
            <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500 }}>{s.label}</div>
          </motion.div>
        ))}
      </section>

      {/* Features Grid */}
      <section style={{
        maxWidth: "1000px",
        margin: "0 auto 8rem",
        padding: "0 2rem",
      }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "2.2rem",
            textAlign: "center",
            marginBottom: "3.5rem",
            color: "var(--text-primary)"
          }}
        >
          Optimized for Workflow
        </motion.h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "28px",
        }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.06)" }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid rgba(0,0,0,0.04)",
                borderRadius: "24px",
                padding: "32px",
                cursor: "default",
                transition: "all 0.4s ease",
                boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(128,0,0,0.15)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,0,0.04)")}
            >
              <div style={{
                width: "56px", height: "56px",
                borderRadius: "16px",
                background: "rgba(128,0,0,0.06)",
                border: `1px solid rgba(128,0,0,0.1)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "24px",
                marginBottom: "20px",
                color: f.color,
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "var(--text-primary)",
                marginBottom: "12px",
              }}>
                {f.title}
              </h3>
              <p style={{
                fontSize: "0.95rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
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
