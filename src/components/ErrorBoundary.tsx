import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application render error:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            padding: "24px",
            backgroundColor: "#0b080c",
            color: "#eae5ec",
            fontFamily: "Geist, system-ui, sans-serif",
            textAlign: "center",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "28px", color: "#c2a4ff" }}>
            Something went wrong
          </h1>
          <p style={{ margin: 0, maxWidth: "420px", opacity: 0.8 }}>
            An unexpected error occurred while rendering this page. Please reload
            to continue.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              padding: "12px 28px",
              borderRadius: "999px",
              border: "1px solid #c2a4ff",
              backgroundColor: "#c2a4ff",
              color: "#0b080c",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
