import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    // Not authenticated, redirect to login page
    return <Navigate to="/login" replace />;
  }

  // Check if they bypassed the UI rule (extra backend safety fallback)
  if (!user.email?.endsWith("@iilm.edu") && !user.email?.endsWith(".iilm.edu")) {
    return (
      <div style={{ paddingTop: "120px", textAlign: "center" }}>
        <h2>Unauthorized</h2>
        <p>You must be an IILM faculty member to access this resource.</p>
      </div>
    );
  }

  return children;
}
