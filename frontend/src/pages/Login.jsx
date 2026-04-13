import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { GitBranch, Mail, Lock, LogIn, UserPlus, AlertCircle, ShieldCheck } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const trimEmail = email.trim().toLowerCase();

    // Domain restriction
    if (!trimEmail.endsWith("@iilm.edu") && !trimEmail.endsWith(".iilm.edu")) {
      setErrorMsg("Access restricted to @iilm.edu faculty emails only.");
      return;
    }

    // Demo bypass (avoids Supabase rate limits during testing)
    if (trimEmail === "demo@iilm.edu") {
      localStorage.setItem("demo_user", "true");
      window.location.href = "/upload";
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email: email.trim(), password });
        if (error) throw error;
        navigate("/upload");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        navigate("/upload");
      }
    } catch (err) {
      setErrorMsg(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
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

      <div style={{ width: "100%", maxWidth: "440px" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card"
          style={{ borderRadius: "24px", padding: "44px 40px" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{
              width: "60px", height: "60px",
              background: "linear-gradient(135deg, #4a0000 0%, #800000 100%)",
              borderRadius: "18px",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: "18px",
              boxShadow: "0 10px 28px rgba(128,0,0,0.25)",
            }}>
              <GitBranch size={26} color="#fff" strokeWidth={2} />
            </div>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800, fontSize: "1.75rem",
              color: "var(--text-primary)", marginBottom: "8px",
            }}>
              {isSignUp ? "Faculty Registration" : "Faculty Login"}
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
              {isSignUp ? "Create your IILM faculty account" : "Secured access for IILM educators"}
            </p>
          </div>

          {/* Domain note */}
          <div style={{
            display: "flex", alignItems: "center", gap: "10px",
            padding: "11px 14px",
            background: "rgba(128,0,0,0.04)",
            border: "1px solid rgba(128,0,0,0.1)",
            borderRadius: "12px",
            marginBottom: "24px",
          }}>
            <ShieldCheck size={15} color="#800000" strokeWidth={2} />
            <span style={{ fontSize: "0.82rem", color: "var(--accent-primary)", fontWeight: 600 }}>
              Only @iilm.edu faculty emails are permitted
            </span>
          </div>

          {/* Error */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              style={{
                display: "flex", alignItems: "flex-start", gap: "10px",
                padding: "12px 14px",
                background: "rgba(220,38,38,0.07)",
                border: "1px solid rgba(220,38,38,0.18)",
                borderRadius: "12px",
                color: "#b91c1c",
                fontSize: "0.88rem",
                marginBottom: "20px",
              }}
            >
              <AlertCircle size={15} style={{ marginTop: "1px", flexShrink: 0 }} />
              {errorMsg}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "7px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                Institutional Email
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  type="email"
                  required
                  placeholder="faculty.name@iilm.edu"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrorMsg(""); }}
                  className="form-input"
                  style={{ paddingLeft: "40px" }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "7px", fontSize: "0.87rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrorMsg(""); }}
                  className="form-input"
                  style={{ paddingLeft: "40px" }}
                />
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.02 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              className="btn-primary glow-maroon"
              style={{
                padding: "14px",
                borderRadius: "12px",
                fontSize: "0.97rem",
                marginTop: "6px",
                width: "100%",
              }}
            >
              {loading ? (
                "Processing..."
              ) : isSignUp ? (
                <><UserPlus size={16} /> Create Account</>
              ) : (
                <><LogIn size={16} /> Secure Login</>
              )}
            </motion.button>
          </form>

          <div style={{ textAlign: "center", marginTop: "22px", fontSize: "0.88rem" }}>
            <button
              onClick={() => { setIsSignUp(!isSignUp); setErrorMsg(""); }}
              style={{
                background: "none", border: "none",
                color: "var(--accent-primary)", fontWeight: 600,
                cursor: "pointer", textDecoration: "underline",
                fontFamily: "inherit",
              }}
            >
              {isSignUp ? "Already have an account? Login" : "Need a faculty account? Register"}
            </button>
          </div>
        </motion.div>

        {/* Demo hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            textAlign: "center", marginTop: "16px",
            fontSize: "0.82rem", color: "var(--text-muted)",
          }}
        >
          Testing? Use <strong style={{ color: "var(--accent-primary)" }}>demo@iilm.edu</strong> with any password
        </motion.div>
      </div>
    </div>
  );
}
