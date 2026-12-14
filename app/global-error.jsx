"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    if (error && typeof console !== "undefined" && console.error) {
      console.error("Global error boundary caught:", error);
    }
  }, [error]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        style={{
          margin: 0,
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
            Page failed to load
          </h1>
          <p style={{ margin: "0 0 24px", fontSize: "15px", lineHeight: 1.6, color: "#475569" }}>
            A browser extension or temporary issue interrupted rendering. Try refreshing the page.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => reset()}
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
              Try Again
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
      </body>
    </html>
  );
}
