import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { useEffect, useState } from "react";
import { User, Mail, ShieldCheck, Activity, FileText, UploadCloud, LogOut } from "lucide-react";

export default function Profile() {
  const { user, signOut } = useAuth();
  const [stats, setStats] = useState({ totalFiles: 0, distinctSubjects: 0, yearsTaught: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      if (!user) return;
      const { data, error } = await supabase
        .from("files")
        .select("subject")
        .eq("user_id", user.id);
        
      if (!error && data) {
        const subjects = new Set();
        const years = new Set();
        data.forEach(d => {
          let sub = d.subject || "";
          if (sub.includes(" | ")) {
            const parts = sub.split(" | ");
            years.add(parts[0].replace(" (B.Tech CSE)", ""));
            subjects.add(parts[1]);
          } else {
            subjects.add(sub);
          }
        });
        setStats({ totalFiles: data.length, distinctSubjects: subjects.size, yearsTaught: years.size });
      }
      setLoading(false);
    }
    fetchStats();
  }, [user]);

  const username = user?.email?.split("@")[0] || "Faculty";
  // Generate a high-tech UI avatar based on the user's name
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=800000&color=fff&size=256&bold=true&font-family=Outfit`;

  return (
    <div style={{ paddingTop: "88px", minHeight: "100vh" }}>
      <div className="mesh-bg" />
      
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card"
          style={{
            padding: "40px",
            borderRadius: "28px",
            display: "flex",
            alignItems: "center",
            gap: "32px",
            marginBottom: "32px",
            flexWrap: "wrap",
          }}
        >
          {/* Avatar */}
          <div className="avatar-ring" style={{ width: "120px", height: "120px", flexShrink: 0 }}>
            <img src={avatarUrl} alt="Avatar" className="avatar-image" />
            <div style={{
              position: "absolute",
              bottom: 0, right: 0,
              background: "var(--accent-success)",
              width: "28px", height: "28px",
              borderRadius: "50%",
              border: "3px solid #fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0, 208, 132, 0.4)"
            }}>
              <ShieldCheck size={14} color="#fff" strokeWidth={3} />
            </div>
          </div>
          
          {/* Info */}
          <div style={{ flex: 1, minWidth: "260px" }}>
            <span className="pill" style={{ marginBottom: "12px", background: "rgba(0, 208, 132, 0.1)", color: "var(--accent-success)", borderColor: "rgba(0, 208, 132, 0.2)" }}>
              Verified Educator
            </span>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "2.4rem",
              fontWeight: 800,
              color: "var(--text-primary)",
              marginBottom: "8px",
              lineHeight: 1.1
            }}>
              {username}
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.95rem" }}>
              <Mail size={16} />
              {user?.email}
            </div>
          </div>
          
          {/* Action */}
          <div>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(220, 38, 38, 0.08)" }}
              whileTap={{ scale: 0.95 }}
              onClick={async () => {
                await signOut();
                window.location.href = "/";
              }}
              style={{
                padding: "12px 24px",
                borderRadius: "12px",
                border: "1px solid rgba(220, 38, 38, 0.2)",
                background: "transparent",
                color: "#dc2626",
                fontWeight: 600,
                fontFamily: "'Outfit', sans-serif",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s"
              }}
            >
              <LogOut size={16} />
              Logout Session
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}
        >
          {/* Total Uploads */}
          <div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "14px",
              background: "rgba(0, 82, 255, 0.08)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <UploadCloud size={24} color="var(--accent-primary)" />
            </div>
            <div>
              <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                {loading ? "-" : stats.totalFiles}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500, marginTop: "4px" }}>
                Total Resources Uploaded
              </div>
            </div>
          </div>
          
          {/* Distinct Subjects */}
          <div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "14px",
              background: "rgba(139, 92, 246, 0.08)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <FileText size={24} color="#8b5cf6" />
            </div>
            <div>
              <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                {loading ? "-" : stats.distinctSubjects}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500, marginTop: "4px" }}>
                Distinct Subject Categories
              </div>
            </div>
          </div>
          
          {/* Years Taught */}
          <div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "14px",
              background: "rgba(0, 208, 132, 0.08)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Activity size={24} color="#00d084" />
            </div>
            <div>
              <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                {loading ? "-" : stats.yearsTaught}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500, marginTop: "4px" }}>
                Distinct Years Taught
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
