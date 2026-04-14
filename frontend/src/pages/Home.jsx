import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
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
    desc: "Submit course files (PDFs, PPTs, videos) with auto-calculated semantic versions.",
    color: "var(--accent-primary)",
    bg: "rgba(0, 82, 255, 0.05)",
  },
  {
    Icon: Clock,
    title: "Immutable Ledger",
    desc: "Browse a complete, real-time history of all uploads across every subject.",
    color: "var(--accent-secondary)",
    bg: "rgba(59, 0, 255, 0.05)",
  },
  {
    Icon: GitBranch,
    title: "Smart Detection",
    desc: "The system auto-detects previous versions and instantly proposes updates.",
    color: "var(--accent-success)",
    bg: "rgba(0, 208, 132, 0.05)",
  },
  {
    Icon: Search,
    title: "Deep Filtering",
    desc: "Find any resource instantly by subject, type, or semantic version.",
    color: "var(--accent-primary)",
    bg: "rgba(0, 82, 255, 0.05)",
  },
  {
    Icon: Shield,
    title: "Secure Auth",
    desc: "Faculty-only data enclaves restricted to verified institutional identities.",
    color: "var(--accent-secondary)",
    bg: "rgba(59, 0, 255, 0.05)",
  },
  {
    Icon: Zap,
    title: "Instant Edge",
    desc: "Resources are cached and delivered globally with sub-second latency.",
    color: "var(--accent-success)",
    bg: "rgba(0, 208, 132, 0.05)",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  const { user } = useAuth();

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
            fontSize: "1.2rem",
            color: "var(--text-secondary)",
            maxWidth: "640px",
            margin: "0 auto 3.5rem",
            lineHeight: 1.8,
            fontWeight: 400,
          }}
        >
          A high-performance infrastructure for faculty to host, version, and distribute
          academic materials globally with maximum security.
        </motion.p>

        <motion.div
          {...fadeUp(0.22)}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", position: "relative" }}
        >
          {/* Decorative glow behind buttons */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "120px", height: "40px", background: "var(--accent-primary)", filter: "blur(60px)", opacity: 0.4, zIndex: -1 }} />
          
          <Link to="/upload" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
              style={{ padding: "16px 40px", borderRadius: "100px", fontSize: "1.05rem" }}
            >
              <UploadCloud size={18} />
              Publish Target
            </motion.button>
          </Link>
          <Link to="/history" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary"
              style={{ padding: "16px 40px", borderRadius: "100px", fontSize: "1.05rem" }}
            >
              <Clock size={18} />
              Inspect Ledger
              <ChevronRight size={16} />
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
              width: "56px", height: "56px",
              borderRadius: "16px",
              background: "rgba(0, 82, 255, 0.06)",
              border: "1px solid rgba(0, 82, 255, 0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 18px",
              position: "relative",
            }}>
              <Icon size={24} color="var(--accent-primary)" strokeWidth={2} />
              <div style={{ position: "absolute", inset: 0, opacity: 0.2, filter: "blur(8px)", background: "var(--accent-primary)", borderRadius: "50%" }} />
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
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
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
            marginTop: "6rem",
            background: "linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-primary) 100%)",
            borderRadius: "32px",
            padding: "56px 48px",
            textAlign: "center",
            boxShadow: "0 24px 60px rgba(0, 82, 255, 0.25)",
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Decorative mesh inside the banner */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.6
          }}/>
          <div style={{ position: "relative", zIndex: 1 }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: "1.8rem",
            color: "#fff", marginBottom: "12px",
          }}>
            Ready to publish your first resource?
          </h3>
          <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "28px", fontSize: "1rem", lineHeight: 1.6 }}>
            {user ? "You are securely logged in. Access your dashboard and start versioning your course materials today." : "Log in with your IILM faculty credentials and start versioning your course materials today."}
          </p>
          <Link to={user ? "/upload" : "/login"} style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "16px 32px",
                borderRadius: "100px",
                background: "var(--accent-primary)",
                color: "#fff",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
                cursor: "pointer",
                border: "none",
                boxShadow: "0 8px 30px rgba(128, 0, 0, 0.3)",
                display: "flex", alignItems: "center", gap: "10px",
                transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
              }}
            >
              <UploadCloud size={18} />
              {user ? "Go to Dashboard" : "Start Versioning"}
            </motion.button>
          </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
