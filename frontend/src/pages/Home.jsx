import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GitBranch, UploadCloud, Clock, Search, Shield, Zap, BookOpen, ChevronRight, ArrowRight
} from "lucide-react";

const stats = [
  { label: "Version Tracking", value: "Git-Powered", Icon: GitBranch },
  { label: "Real-Time Sync", value: "Live Backend", Icon: Zap },
  { label: "Content Types", value: "5 Formats", Icon: BookOpen },
];

const features = [
  {
    Icon: UploadCloud,
    title: "Upload & Version",
    desc: "Submit course files (PDFs, PPTs, videos) with auto-calculated version numbers and structured metadata.",
    color: "#800000",
    bg: "rgba(128,0,0,0.06)",
  },
  {
    Icon: Clock,
    title: "Full History",
    desc: "Browse a complete, real-time ledger of all uploads across every subject and material type.",
    color: "#4a0000",
    bg: "rgba(74,0,0,0.05)",
  },
  {
    Icon: GitBranch,
    title: "Smart Versioning",
    desc: "The system auto-detects previous versions and intelligently suggests Minor or Major updates.",
    color: "#a52a2a",
    bg: "rgba(165,42,42,0.05)",
  },
  {
    Icon: Search,
    title: "Filter & Search",
    desc: "Find any resource instantly by subject, type, or file name with live filtering.",
    color: "#800000",
    bg: "rgba(128,0,0,0.04)",
  },
  {
    Icon: Shield,
    title: "Secure Access",
    desc: "Faculty-only upload portal restricted exclusively to verified @iilm.edu institutional emails.",
    color: "#4a0000",
    bg: "rgba(74,0,0,0.05)",
  },
  {
    Icon: Zap,
    title: "Instant Delivery",
    desc: "Resources go live the moment they are published, with real-time updates pushed to students.",
    color: "#a52a2a",
    bg: "rgba(165,42,42,0.05)",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  return (
    <div style={{ paddingTop: "68px", minHeight: "100vh" }}>
      <div className="mesh-bg" />

      {/* ─── HERO ─── */}
      <section style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "7rem 2rem 5rem",
        textAlign: "center",
      }}>
        <motion.div {...fadeUp(0)}>
          <span className="pill">
            <GitBranch size={12} />
            Git-Based Version Control for Education
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.08)}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2.8rem, 7vw, 4.8rem)",
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
            color: "var(--text-primary)",
            marginTop: "1.8rem",
            marginBottom: "1.6rem",
          }}
        >
          Course Content<br />
          <span className="gradient-text">Version Control</span>
          <br />System
        </motion.h1>

        <motion.p
          {...fadeUp(0.15)}
          style={{
            fontSize: "1.15rem",
            color: "var(--text-secondary)",
            maxWidth: "580px",
            margin: "0 auto 3rem",
            lineHeight: 1.8,
            fontWeight: 400,
          }}
        >
          A production-grade platform for IILM faculty to upload, version, and distribute
          course materials — and for students to access the latest resources instantly.
        </motion.p>

        <motion.div
          {...fadeUp(0.22)}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link to="/upload" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary glow-maroon"
              style={{ padding: "15px 36px", borderRadius: "13px", fontSize: "1rem" }}
            >
              <UploadCloud size={18} />
              Upload Resource
            </motion.button>
          </Link>
          <Link to="/history" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary"
              style={{ padding: "15px 36px", borderRadius: "13px", fontSize: "1rem" }}
            >
              <Clock size={18} />
              View History
              <ChevronRight size={15} />
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{
        maxWidth: "860px",
        margin: "0 auto 6rem",
        padding: "0 2rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
      }}>
        {stats.map(({ label, value, Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
            className="glass-card"
            style={{
              padding: "28px 24px",
              borderRadius: "20px",
              textAlign: "center",
              cursor: "default",
            }}
          >
            <div style={{
              width: "48px", height: "48px",
              borderRadius: "14px",
              background: "rgba(128,0,0,0.06)",
              border: "1px solid rgba(128,0,0,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 14px",
            }}>
              <Icon size={22} color="var(--accent-primary)" strokeWidth={1.8} />
            </div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800, fontSize: "1.2rem",
              color: "var(--text-primary)", marginBottom: "5px",
            }}>
              {value}
            </div>
            <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", fontWeight: 500 }}>
              {label}
            </div>
          </motion.div>
        ))}
      </section>

      {/* ─── FEATURES ─── */}
      <section style={{
        maxWidth: "1060px",
        margin: "0 auto 10rem",
        padding: "0 2rem",
      }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: "2.2rem",
            color: "var(--text-primary)", marginBottom: "0.75rem",
          }}>
            Built for Academic Workflows
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Every feature is engineered with faculty productivity and student accessibility in mind.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "22px",
        }}>
          {features.map(({ Icon, title, desc, color, bg }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: "0 20px 45px rgba(0,0,0,0.07)" }}
              className="card"
              style={{ padding: "30px", cursor: "default" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(128,0,0,0.15)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border-soft)")}
            >
              <div style={{
                width: "52px", height: "52px",
                borderRadius: "15px",
                background: bg,
                border: `1px solid ${color}22`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "20px",
              }}>
                <Icon size={24} color={color} strokeWidth={1.8} />
              </div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 800, fontSize: "1.05rem",
                color: "var(--text-primary)", marginBottom: "10px",
              }}>
                {title}
              </h3>
              <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                {desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            marginTop: "4rem",
            background: "linear-gradient(135deg, #4a0000 0%, #800000 100%)",
            borderRadius: "24px",
            padding: "48px 40px",
            textAlign: "center",
            boxShadow: "0 20px 60px rgba(128,0,0,0.25)",
          }}
        >
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: "1.8rem",
            color: "#fff", marginBottom: "12px",
          }}>
            Ready to publish your first resource?
          </h3>
          <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "28px", fontSize: "1rem", lineHeight: 1.6 }}>
            Log in with your IILM faculty credentials and start versioning your course materials today.
          </p>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.04, background: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "14px 32px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.15)",
                border: "1.5px solid rgba(255,255,255,0.35)",
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: "8px",
                transition: "all 0.2s",
                backdropFilter: "blur(10px)",
              }}
            >
              Get Started <ArrowRight size={16} />
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
