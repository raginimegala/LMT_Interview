import type { CSSProperties } from "react";

const styles: Record<string, CSSProperties> = {
  page: {
    padding: "24px",
    fontFamily: "Arial",
    background: "#f6f7fb",
    minHeight: "100vh",
  },

  title: {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "16px",
    color: "#0f172a",
  },

  search: {
    padding: "10px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    width: "280px",
    marginBottom: "24px",
    outline: "none",
    color: "#111827",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    minWidth: "260px",
  },

  policyNumber: {
    color: "#0f172a", // strong dark (fixes faded issue)
    fontSize: "20px",
    fontWeight: 800,
    letterSpacing: "0.3px",
    marginBottom: "12px",
  },

  label: {
    fontWeight: 600,
    color: "#111827",
  },

  text: {
    margin: "6px 0",
    color: "#1f2937", // improved readability
    fontSize: "14px",
    lineHeight: "1.5",
  },

  links: {
    marginTop: "10px",
    fontSize: "14px",
  },

  right: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    minWidth: "180px",
    justifyContent: "center",
  },

  primaryBtn: {
    padding: "10px",
    background: "#facc15",
    border: "none",
    borderRadius: "24px",
    cursor: "pointer",
    fontWeight: 600,
    color: "#111827",
  },

  secondaryBtn: {
    padding: "10px",
    background: "#ffffff",
    border: "2px solid #3b82f6",
    borderRadius: "24px",
    cursor: "pointer",
    color: "#3b82f6",
    fontWeight: 600,
  },
};

export default styles;
