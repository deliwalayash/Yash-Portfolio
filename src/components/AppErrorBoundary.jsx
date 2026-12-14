"use client";

import React from "react";

/**
 * Top-level client ErrorBoundary to ensure third-party browser extensions
 * or unexpected runtime errors never leave the user with a blank/dark screen.
 */
export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (typeof console !== "undefined" && console.error) {
      console.error("AppErrorBoundary caught an error:", error, errorInfo);
    }
  }

  handleReload = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            backgroundColor: "#f7fbff",
            color: "#123a63",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: "480px",
              width: "100%",
              backgroundColor: "#ffffff",
              border: "1px solid #cfe6ff",
              borderRadius: "16px",
              padding: "32px 28px",
              textAlign: "center",
              boxShadow: "0 18px 48px rgba(15, 78, 163, 0.1)",
            }}
          >
            <h1 style={{ margin: "0 0 12px", fontSize: "22px", fontWeight: 800, color: "#0f2744" }}>
              Something interrupted page loading
            </h1>
            <p style={{ margin: "0 0 24px", fontSize: "15px", lineHeight: 1.6, color: "#475569" }}>
              A browser extension or temporary network issue may have prevented part of the page from rendering.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={this.handleReload}
                style={{
                  padding: "11px 22px",
                  borderRadius: "8px",
                  border: 0,
                  backgroundColor: "#2f8cff",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Reload Page
              </button>
              <a
                href="/"
                style={{
                  padding: "11px 22px",
                  borderRadius: "8px",
                  border: "1px solid #cfe6ff",
                  backgroundColor: "#f8fafc",
                  color: "#123a63",
                  fontSize: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
