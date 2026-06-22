export default function Footer() {
  return (
    <footer style={{
      padding: "2rem 6%",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem",
      background: "#080814",
    }}>
      <div style={{ fontFamily: "var(--font-space)", fontSize: "1rem", fontWeight: 700, color: "#fff" }}>
        Ecknteck<span style={{ color: "#F59E0B" }}>Learning</span>
      </div>
      <a href="https://www.ecknteck.com" target="_blank" rel="noopener noreferrer"
        style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>
        A division of Ecknteck →
      </a>
      <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}>
        © 2026 Ecknteck Learning. All rights reserved.
      </div>
    </footer>
  );
}
