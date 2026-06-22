const points = [
  { icon: "🎯", title: "Practical first:", body: "Every course is built around real projects — not slides and theory." },
  { icon: "👨‍💻", title: "Taught by practitioners:", body: "Our instructors build AI systems for a living. No academics-only content." },
  { icon: "🏢", title: "Corporate-ready:", body: "Custom workshops tailored to your team's tools, stack, and goals." },
  { icon: "🚀", title: "Cutting-edge curriculum:", body: "We update course content as the AI landscape evolves — no stale material." },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "6rem 6%", background: "#0a0a18" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "5rem", alignItems: "center" }}>

        <div>
          <div style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#F59E0B", marginBottom: "1rem" }}>
            Who we are
          </div>
          <h2 style={{ fontFamily: "var(--font-space)", fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.8px", marginBottom: "1.2rem", lineHeight: 1.15, color: "#fff" }}>
            The learning arm of<br /><span style={{ color: "#F59E0B" }}>Ecknteck</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            Ecknteck Learning is the training and workshops division of Ecknteck — a specialist AI and data services firm.
            We take the same expertise we use to build AI systems for clients and turn it into curriculum that upskills professionals and teams.
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            {points.map(p => (
              <li key={p.title} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <span style={{ fontSize: "1.2rem", marginTop: "0.1rem" }}>{p.icon}</span>
                <span style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
                  <strong style={{ color: "#fff", fontWeight: 500 }}>{p.title}</strong> {p.body}
                </span>
              </li>
            ))}
          </ul>
          <a href="https://www.ecknteck.com" target="_blank" rel="noopener noreferrer" style={{
            display: "inline-block", marginTop: "2rem",
            fontSize: "0.9rem", color: "#F59E0B", textDecoration: "none", fontWeight: 500,
          }}>
            Visit Ecknteck main site →
          </a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {[
            { val: "4", label: "Specialisations", color: "#F59E0B" },
            { val: "500+", label: "Learners", color: "#8B5CF6" },
            { val: "20+", label: "Courses", color: "#EF4444" },
            { val: "100%", label: "Hands-on", color: "#10B981" },
          ].map(m => (
            <div key={m.label} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16, padding: "1.5rem", textAlign: "center",
            }}>
              <div style={{ fontFamily: "var(--font-space)", fontSize: "2rem", fontWeight: 700, color: m.color }}>{m.val}</div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", marginTop: "0.3rem" }}>{m.label}</div>
            </div>
          ))}
          <div style={{
            gridColumn: "1 / -1",
            background: "linear-gradient(135deg,rgba(245,158,11,0.1),rgba(139,92,246,0.1))",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: 16, padding: "1.5rem", textAlign: "center",
          }}>
            <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
              Backed by the same team that builds<br />
              <strong style={{ color: "#F59E0B" }}>production AI systems</strong> for real businesses.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
