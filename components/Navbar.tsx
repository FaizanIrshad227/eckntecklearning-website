"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "1.1rem 6%",
      background: "rgba(8,8,20,0.88)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255,255,255,0.07)",
    }}>
      <Link href="/" style={{
        fontFamily: "var(--font-space)", fontSize: "1.25rem", fontWeight: 700,
        letterSpacing: "-0.5px", color: "#fff", textDecoration: "none",
      }}>
        Ecknteck<span style={{ color: "#F59E0B" }}>Learning</span>
      </Link>

      <ul style={{ display: "flex", gap: "2rem", listStyle: "none" }}>
        {["Courses", "About", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} style={{
              color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
            >{item}</a>
          </li>
        ))}
        <li>
          <a href="https://www.ecknteck.com" target="_blank" rel="noopener noreferrer" style={{
            color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
          >Main Site</a>
        </li>
      </ul>

      <a href="#contact" style={{
        background: "linear-gradient(135deg,#F59E0B,#EF4444)",
        color: "#fff", padding: "0.55rem 1.3rem",
        borderRadius: "8px", fontSize: "0.875rem", fontWeight: 600,
        textDecoration: "none",
      }}>
        Enroll now
      </a>
    </nav>
  );
}
