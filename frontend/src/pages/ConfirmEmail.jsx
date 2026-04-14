import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { MailCheck, LogIn, ArrowRight, RefreshCw } from "lucide-react";
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function ConfirmEmail() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(false);
  const [checkMsg, setCheckMsg] = useState("");

  // Let user manually trigger a session check after they click the link
  const handleCheckSession = async () => {
    setChecking(true);
    setCheckMsg("");
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      navigate("/upload");
    } else {
      setCheckMsg("Email not confirmed yet. Please click the link in your inbox first.");
    }
    setChecking(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      paddingTop: "90px",
    }}>
      <div className="mesh-bg" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card"
        style={{
          borderRadius: "28px",
          padding: "52px 44px",
          maxWidth: "480px",
          width: "100%",
          textAlign: "center",
        }}
      >
        {/* Animated icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          style={{
            width: "76px", height: "76px",
            background: "linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-primary) 100%)",
            borderRadius: "22px",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            marginBottom: "28px",
            boxShadow: "0 14px 36px rgba(0, 82, 255, 0.28)",
          }}
        >
          <MailCheck size={34} color="#fff" strokeWidth={1.8} />
        </motion.div>

        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800, fontSize: "1.9rem",
          color: "var(--text-primary)", marginBottom: "14px",
          lineHeight: 1.15,
        }}>
          Welcome to IILM
        </h1>

        <p style={{
          color: "var(--text-secondary)",
          fontSize: "1rem", lineHeight: 1.75,
          marginBottom: "12px",
        }}>
          A confirmation link has been sent to your{" "}
          <strong style={{ color: "var(--accent-primary)" }}>@iilm.edu</strong>{" "}
          email address.
        </p>

        <p style={{
          color: "var(--text-muted)",
          fontSize: "0.92rem", lineHeight: 1.7,
          marginBottom: "36px",
        }}>
          Click the link in your email to activate your account. Once confirmed, you can log in and start publishing course materials.
        </p>

        {/* Steps */}
        <div style={{
          background: "rgba(0, 82, 255, 0.03)",
          border: "1px solid rgba(0, 82, 255, 0.08)",
          borderRadius: "16px",
          padding: "20px 22px",
          marginBottom: "28px",
          textAlign: "left",
        }}>
          {[
            "Open your @iilm.edu email inbox",
            "Find the email from Supabase / IILM",
            "Click \"Confirm your mail\" button",
            "Return here and log in",
          ].map((step, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: "12px",
              padding: "8px 0",
              borderBottom: i < 3 ? "1px solid rgba(0,0,0,0.05)" : "none",
            }}>
              <div style={{
                width: "24px", height: "24px", borderRadius: "8px", flexShrink: 0,
                background: "var(--accent-primary)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.75rem", fontWeight: 800, color: "#fff",
              }}>
                {i + 1}
              </div>
              <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5, paddingTop: "2px" }}>
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Check session button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCheckSession}
          disabled={checking}
          className="btn-primary "
          style={{ padding: "14px 28px", borderRadius: "13px", fontSize: "0.97rem", width: "100%", marginBottom: "14px" }}
        >
          {checking ? (
            <><RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} /> Checking...</>
          ) : (
            <><ArrowRight size={16} /> I've confirmed my email</>
          )}
        </motion.button>

        {checkMsg && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ fontSize: "0.88rem", color: "#b91c1c", marginBottom: "14px" }}
          >
            {checkMsg}
          </motion.p>
        )}

        <Link to="/login" style={{ textDecoration: "none" }}>
          <button style={{
            background: "none", border: "none",
            color: "var(--accent-primary)", fontWeight: 600,
            cursor: "pointer", fontSize: "0.9rem", fontFamily: "inherit",
            display: "flex", alignItems: "center", gap: "6px", margin: "0 auto",
          }}>
            <LogIn size={14} /> Back to Login
          </button>
        </Link>
      </motion.div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
