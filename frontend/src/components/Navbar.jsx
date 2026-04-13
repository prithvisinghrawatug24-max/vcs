import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  // We want to dynamically show/hide routes based on Auth status
  // Upload is for Teachers.
  const navLinks = [
    { path: "/", label: "Home", icon: "⊞" },
    ...(user ? [{ path: "/upload", label: "Upload", icon: "↑" }] : []),
    { path: "/history", label: "History", icon: "◷" },
  ];

  const handleLogout = async () => {
    localStorage.removeItem("demo_user");
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 2rem",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "40px", height: "40px",
          background: "linear-gradient(135deg, #800000, #a52a2a)",
          borderRadius: "12px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "20px", fontWeight: "bold", color: "#ffffff",
          boxShadow: "0 4px 14px rgba(128,0,0,0.2)"
        }}>
          Ⓥ
        </div>
        <span style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800, fontSize: "1.2rem",
          color: "var(--text-primary)",
          letterSpacing: "-0.02em"
        }}>
          Course<span style={{ color: "var(--accent-primary)" }}>VCS</span>
        </span>
      </Link>

      {/* Desktop Nav */}
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link key={link.path} to={link.path} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "10px 20px",
                  borderRadius: "12px",
                  fontSize: "0.9rem",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "#800000" : "var(--text-secondary)",
                  background: isActive
                    ? "rgba(128,0,0,0.06)"
                    : "transparent",
                  border: isActive ? "1px solid rgba(128,0,0,0.15)" : "1px solid transparent",
                  display: "flex", alignItems: "center", gap: "8px",
                  cursor: "pointer", transition: "all 0.3s ease",
                }}
              >
                <span style={{ opacity: isActive ? 1 : 0.7 }}>{link.icon}</span>
                {link.label}
              </motion.div>
            </Link>
          );
        })}

        {/* Auth Buttons */}
        <div style={{ marginLeft: "12px", borderLeft: "1px solid rgba(0,0,0,0.1)", paddingLeft: "24px", display: "flex", gap: "12px", alignItems: "center" }}>
          {user ? (
            <>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500 }}>
                {user.email.split("@")[0]}
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  background: "transparent",
                  color: "var(--text-secondary)",
                  border: "1px solid rgba(0,0,0,0.1)",
                  cursor: "pointer",
                }}
              >
                Logout
              </motion.button>
            </>
          ) : (
            <Link to="/login" style={{ textDecoration: "none" }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
                style={{
                  padding: "10px 20px",
                  borderRadius: "10px",
                  fontSize: "0.9rem",
                  boxShadow: "0 4px 15px rgba(128,0,0,0.2)"
                }}
              >
                Faculty Login
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
