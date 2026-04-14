import React from "react";
import { AlertOctagon, RotateCcw } from "lucide-react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fcfcfc",
          padding: "2rem",
          fontFamily: "'Inter', sans-serif"
        }}>
          <div style={{
            maxWidth: "480px",
            background: "#fff",
            borderRadius: "24px",
            padding: "48px 40px",
            textAlign: "center",
            boxShadow: "0 24px 60px rgba(128, 0, 0, 0.08)",
            border: "1px solid rgba(128, 0, 0, 0.1)"
          }}>
            <div style={{
              width: "72px", height: "72px",
              background: "rgba(220, 38, 38, 0.08)",
              borderRadius: "20px",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 24px",
              boxShadow: "inset 0 0 0 1px rgba(220, 38, 38, 0.15)"
            }}>
              <AlertOctagon size={36} color="#dc2626" />
            </div>
            
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.8rem",
              fontWeight: 800,
              color: "var(--text-primary)",
              marginBottom: "16px",
              lineHeight: 1.1
            }}>
              Runtime Exception
            </h1>
            
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "1rem",
              lineHeight: 1.6,
              marginBottom: "32px",
            }}>
              IILM encountered an unexpected client error. Please reload the dashboard to recover your session.
            </p>

            <button
              onClick={this.handleReload}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "14px",
                background: "var(--accent-primary)",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: "1.05rem",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                boxShadow: "0 8px 24px rgba(128, 0, 0, 0.25)",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 12px 28px rgba(128, 0, 0, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(128, 0, 0, 0.25)";
              }}
            >
              <RotateCcw size={18} strokeWidth={2.5} />
              Reload Application
            </button>
            <div style={{ marginTop: "24px", fontSize: "0.85rem", color: "var(--text-muted)", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {this.state.error?.message || "Unknown Error"}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
