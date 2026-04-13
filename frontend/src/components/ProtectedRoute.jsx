import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Still resolving auth state — render nothing to prevent flash
  if (loading) return null;

  // Not authenticated — redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check domain (catches any auth bypass attempts)
  const emailOk =
    user.email?.endsWith("@iilm.edu") || user.email?.endsWith(".iilm.edu");

  if (!emailOk) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
