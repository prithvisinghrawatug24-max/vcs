import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  BookOpen, Upload, History, LogIn, LogOut, Menu, X, GitBranch, User
} from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home", Icon: BookOpen },
    ...(user ? [{ path: "/upload", label: "Upload", Icon: Upload }] : []),
    { path: "/history", label: "History", Icon: History },
  ];

  const handleLogout = async () => {
    await signOut();
    window.location.href = "/";
  };

  const username = user?.email?.split("@")[0] ?? "";

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          padding: "0 2rem",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.7)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.07)" : "1px solid transparent",
          transition: "all 0.3s ease",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.05)" : "none",
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "11px" }}>
          <div style={{
            width: "38px", height: "38px",
            background: "linear-gradient(135deg, #4a0000 0%, #800000 100%)",
            borderRadius: "11px",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 14px rgba(128,0,0,0.22)",
          }}>
            <GitBranch size={18} color="#fff" strokeWidth={2.5} />
          </div>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: "1.15rem",
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
          }}>
            Course<span style={{ color: "var(--accent-primary)" }}>VCS</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="desktop-nav" style={{ display: "flex", gap: "4px", alignItems: "center" }}>
          {navLinks.map(({ path, label, Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link key={path} to={path} style={{ textDecoration: "none" }}>
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "10px",
                    fontSize: "0.88rem",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "#800000" : "var(--text-secondary)",
                    background: isActive ? "rgba(128,0,0,0.07)" : "transparent",
                    border: isActive ? "1px solid rgba(128,0,0,0.13)" : "1px solid transparent",
                    display: "flex", alignItems: "center", gap: "7px",
                    cursor: "pointer", transition: "all 0.2s ease",
                  }}
                >
                  <Icon size={15} strokeWidth={isActive ? 2.5 : 2} />
                  {label}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Auth */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {user ? (
            <>
              <div className="desktop-nav" style={{
                display: "flex", alignItems: "center", gap: "7px",
                padding: "7px 13px",
                borderRadius: "10px",
                background: "rgba(128,0,0,0.05)",
                border: "1px solid rgba(128,0,0,0.1)",
              }}>
                <User size={14} color="var(--accent-primary)" strokeWidth={2} />
                <span style={{ fontSize: "0.85rem", color: "var(--accent-primary)", fontWeight: 600 }}>
                  {username}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleLogout}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  background: "transparent",
                  color: "var(--text-secondary)",
                  border: "1px solid rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "7px",
                  transition: "all 0.2s",
                }}
              >
                <LogOut size={14} strokeWidth={2} />
                Logout
              </motion.button>
            </>
          ) : (
            <Link to="/login" style={{ textDecoration: "none" }}>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-primary glow-maroon"
                style={{ padding: "9px 20px", borderRadius: "10px", fontSize: "0.88rem" }}
              >
                <LogIn size={14} strokeWidth={2.5} />
                Faculty Login
              </motion.button>
            </Link>
          )}

          {/* Mobile toggle */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            style={{
              background: "none", border: "none",
              cursor: "pointer", padding: "6px",
              color: "var(--text-primary)",
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed", top: "68px", left: 0, right: 0,
              zIndex: 999,
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(0,0,0,0.07)",
              padding: "16px 24px",
              display: "flex", flexDirection: "column", gap: "8px",
            }}
          >
            {navLinks.map(({ path, label, Icon }) => (
              <Link key={path} to={path} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "12px 16px", borderRadius: "12px",
                  display: "flex", alignItems: "center", gap: "12px",
                  background: location.pathname === path ? "rgba(128,0,0,0.07)" : "transparent",
                  color: location.pathname === path ? "#800000" : "var(--text-primary)",
                  fontWeight: 600, fontSize: "0.95rem",
                }}>
                  <Icon size={18} />
                  {label}
                </div>
              </Link>
            ))}
            {user && (
              <button
                onClick={handleLogout}
                style={{
                  padding: "12px 16px", borderRadius: "12px",
                  display: "flex", alignItems: "center", gap: "12px",
                  background: "transparent",
                  color: "#dc2626",
                  fontWeight: 600, fontSize: "0.95rem",
                  border: "none", cursor: "pointer", fontFamily: "inherit",
                  textAlign: "left",
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
