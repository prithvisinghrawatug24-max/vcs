import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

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

    // Domain Restriction Validation
    if (!email.trim().toLowerCase().endsWith("@iilm.edu") && !email.trim().toLowerCase().endsWith(".iilm.edu")) {
      setErrorMsg("Access Denied: Only @*.iilm.edu faculty emails are permitted.");
      return;
    }

    // Demo bypass for rate limit issues
    if (email.trim().toLowerCase() === "demo@iilm.edu") {
      localStorage.setItem("demo_user", "true");
      window.location.href = "/upload";
      return;
    }

    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        // With email confirmations turned off, the user is immediately signed in.
        navigate("/upload");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        navigate("/upload");
      }
    } catch (err) {
      setErrorMsg(err.message);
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
      paddingTop: "80px",
    }}>
      <div className="mesh-bg" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "40px",
          borderRadius: "24px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{
            width: "56px", height: "56px",
            background: "linear-gradient(135deg, #800000, #a52a2a)",
            borderRadius: "16px",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px", color: "white", marginBottom: "16px",
            boxShadow: "0 8px 20px rgba(128,0,0,0.2)"
          }}>
            Ⓥ
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: "1.8rem",
            color: "var(--text-primary)", marginBottom: "8px"
          }}>
            Faculty Login
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
            Secured access for IILM educators
          </p>
        </div>

        {errorMsg && (
          <div style={{
            padding: "12px 16px",
            background: "rgba(220,38,38,0.1)",
            border: "1px solid rgba(220,38,38,0.2)",
            borderRadius: "12px",
            color: "#b91c1c",
            fontSize: "0.9rem",
            marginBottom: "20px",
            textAlign: "center"
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem", fontWeight: 600 }}>
              Institutional Email
            </label>
            <input
              type="email"
              required
              placeholder="faculty.name@iilm.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px",
                borderRadius: "12px", border: "1px solid rgba(0,0,0,0.1)",
                fontSize: "1rem"
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem", fontWeight: 600 }}>
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px",
                borderRadius: "12px", border: "1px solid rgba(0,0,0,0.1)",
                fontSize: "1rem"
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{
              padding: "14px", borderRadius: "12px", fontSize: "1rem", marginTop: "10px",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Processing..." : (isSignUp ? "Register Account" : "Secure Login")}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "24px", fontSize: "0.9rem" }}>
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            style={{
              background: "none", border: "none",
              color: "var(--accent-primary)", fontWeight: 600,
              cursor: "pointer", textDecoration: "underline"
            }}
          >
            {isSignUp ? "Already have an account? Login" : "Need to register? Sign Up"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
