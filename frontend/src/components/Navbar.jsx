import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

const navLinks = [
  { path: "/", label: "Home", icon: "⊞" },
  { path: "/upload", label: "Upload", icon: "↑" },
  { path: "/history", label: "History", icon: "◷" },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(10, 10, 15, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "36px", height: "36px",
          background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
          borderRadius: "10px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", fontWeight: "bold",
        }}>
          Ⓥ
        </div>
        <span style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700, fontSize: "1.1rem",
          background: "linear-gradient(135deg, #a855f7, #06b6d4)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          CourseVCS
        </span>
      </Link>

      {/* Desktop Nav */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link key={link.path} to={link.path} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "8px 18px",
                  borderRadius: "10px",
                  fontSize: "0.88rem",
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#fff" : "var(--text-secondary)",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.15))"
                    : "transparent",
                  border: isActive ? "1px solid rgba(124,58,237,0.4)" : "1px solid transparent",
                  display: "flex", alignItems: "center", gap: "6px",
                  cursor: "pointer", transition: "all 0.2s",
                }}
              >
                <span>{link.icon}</span>
                {link.label}
              </motion.div>
            </Link>
          );
        })}

        {/* Live indicator */}
        <div style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "6px 14px",
          background: "rgba(16,185,129,0.1)",
          border: "1px solid rgba(16,185,129,0.3)",
          borderRadius: "20px",
          fontSize: "0.78rem",
          color: "#10b981",
          marginLeft: "8px",
        }}>
          <div style={{
            width: "6px", height: "6px",
            borderRadius: "50%",
            background: "#10b981",
            animation: "pulse-glow 2s infinite",
          }} />
          Live
        </div>
      </div>
    </motion.nav>
  );
}
