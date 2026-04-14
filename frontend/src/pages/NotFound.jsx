import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GitBranch, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      paddingTop: "68px",
      textAlign: "center",
    }}>
      <div className="mesh-bg" />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ maxWidth: "480px" }}
      >
        <div style={{
          width: "72px", height: "72px",
          background: "linear-gradient(135deg, var(--accent-secondary), var(--accent-primary))",
          borderRadius: "22px",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          marginBottom: "24px",
          boxShadow: "0 12px 32px rgba(0, 82, 255, 0.25)",
        }}>
          <GitBranch size={32} color="#fff" strokeWidth={1.8} />
        </div>

        <div style={{
          fontSize: "5rem",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800, lineHeight: 1,
          background: "linear-gradient(135deg, var(--accent-secondary), var(--accent-primary))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "16px",
        }}>
          404
        </div>

        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800, fontSize: "1.7rem",
          color: "var(--text-primary)", marginBottom: "12px",
        }}>
          Page Not Found
        </h1>
        <p style={{
          color: "var(--text-secondary)",
          fontSize: "1rem", lineHeight: 1.7,
          marginBottom: "2.5rem",
        }}>
          This route doesn't exist in the Course VCS ledger. It may have been moved or deleted.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary "
              style={{ padding: "13px 28px", borderRadius: "12px", fontSize: "0.95rem" }}
            >
              <Home size={16} /> Go Home
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.history.back()}
            className="btn-secondary"
            style={{ padding: "13px 28px", borderRadius: "12px", fontSize: "0.95rem" }}
          >
            <ArrowLeft size={16} /> Go Back
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
