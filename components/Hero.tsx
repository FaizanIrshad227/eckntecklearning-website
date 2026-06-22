export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "7rem 6% 4rem", position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg, #080814 0%, #0f0a1e 50%, #0a0f1e 100%)",
    }}>
      <div style={{
        position: "absolute", inset: 0, opacity: 0.06,
        backgroundImage: "linear-gradient(rgba(245,158,11,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.8) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <div style={{
        position: "absolute", top: -150, right: -100, width: 600, height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(245,158,11,0.12) 0%,transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -100, left: -100, width: 500, height: 500,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 780 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)",
          padding: "0.35rem 1rem", borderRadius: 100, fontSize: "0.8rem",
          color: "#FCD34D", marginBottom: "2rem",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F59E0B", display: "inline-block" }} />
          AI · Automation · Agentic AI · Data Analytics
        </div>

        <h1 style={{
          fontFamily: "var(--font-space)", fontSize: "clamp(2.8rem,6vw,5rem)",
          fontWeight: 700, lineHeight: 1.08, letterSpacing: "-1.5px",
          marginBottom: "1.5rem", color: "#fff",
        }}>
          Learn the skills that<br />
          <span style={{ color: "#F59E0B" }}>power tomorrow&apos;s</span><br />
          <span style={{ background: "linear-gradient(90deg,#8B5CF6,#EF4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>businesses</span>
        </h1>

        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.6)", maxWidth: 580, marginBottom: "2.5rem", lineHeight: 1.8 }}>
          Hands-on trainings and workshops in AI, Automation, Agentic AI, and Data Analytics —
          built for professionals who want real skills, not just certificates.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a href="#courses" style={{
            background: "linear-gradient(135deg,#F59E0B,#EF4444)",
            color: "#fff", padding: "0.85rem 2rem", borderRadius: 10,
            fontSize: "0.95rem", fontWeight: 600, textDecoration: "none",
          }}>
            Explore courses
          </a>
          <a href="#contact" style={{
            background: "transparent", color: "#fff", padding: "0.85rem 2rem",
            borderRadius: 10, fontSize: "0.95rem", fontWeight: 500,
            textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)",
          }}>
            Book a workshop
          </a>
        </div>

        <div style={{
          display: "flex", gap: "3rem", marginTop: "4rem",
          paddingTop: "2.5rem", borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap",
        }}>
          {[
            { num: "500+", label: "Students trained" },
            { num: "20+", label: "Courses & workshops" },
            { num: "4", label: "Specialisations" },
          ].map(({ num, label }) => (
            <div key={label}>
              <div style={{ fontFamily: "var(--font-space)", fontSize: "2rem", fontWeight: 700, color: "#F59E0B" }}>{num}</div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", marginTop: "0.2rem" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
