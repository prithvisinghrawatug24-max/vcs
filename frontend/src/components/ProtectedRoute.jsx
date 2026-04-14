import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Loader2 } from "lucide-react";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Still resolving auth state — show spinner, not blank screen
  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "16px",
        paddingTop: "68px",
      }}>
        <Loader2
          size={36}
          color="var(--accent-primary)"
          style={{ animation: "spin 1s linear infinite" }}
        />
        <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", fontWeight: 500 }}>
          Verifying credentials...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // Not authenticated — redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Domain check — only @iilm.edu emails
  const emailOk =
    user.email?.endsWith("@iilm.edu") || user.email?.endsWith(".iilm.edu");

  if (!emailOk) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
