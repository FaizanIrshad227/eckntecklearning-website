"use client";
import { useState } from "react";

const courses = [
  {
    icon: "🤖", category: "AI & Machine Learning", color: "#8B5CF6", bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.25)",
    title: "AI & Machine Learning Bootcamp",
    desc: "From regression to neural networks — build and deploy real ML models using Python, scikit-learn, and TensorFlow.",
    topics: ["Supervised & Unsupervised Learning", "Deep Learning", "Model Deployment"],
    duration: "8 weeks", level: "Beginner → Advanced",
  },
  {
    icon: "⚡", category: "Automation", color: "#F59E0B", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)",
    title: "Intelligent Automation Masterclass",
    desc: "Automate business workflows using n8n, Make, and Zapier — build AI-powered pipelines without heavy coding.",
    topics: ["n8n Workflows", "API Integrations", "AI-Powered Automation"],
    duration: "4 weeks", level: "Beginner",
  },
  {
    icon: "🧠", category: "Agentic AI", color: "#EF4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)",
    title: "Agentic AI & LLM Applications",
    desc: "Design and deploy autonomous AI agents using LangChain, CrewAI, and the latest Claude & GPT APIs.",
    topics: ["LLM Fundamentals", "AI Agents & Tools", "RAG Systems"],
    duration: "6 weeks", level: "Intermediate",
  },
  {
    icon: "📊", category: "Data Analytics", color: "#10B981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)",
    title: "Data Analytics & Visualisation",
    desc: "Transform raw data into actionable dashboards using Python, Power BI, and SQL — no prior experience needed.",
    topics: ["Python & Pandas", "SQL Queries", "Power BI Dashboards"],
    duration: "5 weeks", level: "Beginner",
  },
  {
    icon: "🏢", category: "Corporate", color: "#3B82F6", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.25)",
    title: "Corporate AI Workshops",
    desc: "Custom in-house workshops designed for teams — we bring the training to your organisation.",
    topics: ["Tailored Curriculum", "Team Exercises", "Executive Briefings"],
    duration: "Custom", level: "All levels",
  },
  {
    icon: "🔗", category: "Agentic AI", color: "#EF4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)",
    title: "AI Integration for Developers",
    desc: "Build production-ready AI features into your applications — APIs, embeddings, vector databases, and more.",
    topics: ["OpenAI & Claude APIs", "Vector DBs", "Prompt Engineering"],
    duration: "4 weeks", level: "Intermediate",
  },
];

export default function Courses() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="courses" style={{ padding: "6rem 6%", background: "#080814" }}>
      <div style={{ marginBottom: "3.5rem" }}>
        <div style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#F59E0B", marginBottom: "1rem" }}>
          What you&apos;ll learn
        </div>
        <h2 style={{ fontFamily: "var(--font-space)", fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.8px", marginBottom: "1rem", lineHeight: 1.15, color: "#fff" }}>
          Our courses & workshops
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.05rem", maxWidth: 520, lineHeight: 1.75 }}>
          Practical, project-based learning across AI, automation, agentic systems, and data analytics.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "1.5rem" }}>
        {courses.map((c, i) => (
          <div key={c.title}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i ? c.bg : "rgba(255,255,255,0.03)",
              border: `1px solid ${hovered === i ? c.border : "rgba(255,255,255,0.07)"}`,
              borderRadius: 16, padding: "2rem",
              transform: hovered === i ? "translateY(-4px)" : "none",
              transition: "all 0.3s", position: "relative", overflow: "hidden",
            }}>
            {hovered === i && (
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${c.color},transparent)` }} />
            )}
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <div style={{
                width: 46, height: 46, borderRadius: 12, background: c.bg,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem",
              }}>{c.icon}</div>
              <span style={{ fontSize: "0.72rem", fontWeight: 600, color: c.color, textTransform: "uppercase", letterSpacing: 1 }}>{c.category}</span>
            </div>
            <h3 style={{ fontFamily: "var(--font-space)", fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.6rem", color: "#fff" }}>{c.title}</h3>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: "1.2rem" }}>{c.desc}</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.35rem", marginBottom: "1.2rem" }}>
              {c.topics.map(t => (
                <li key={t} style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{ color: c.color, fontSize: "0.6rem" }}>▶</span>{t}
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: "1rem", fontSize: "0.78rem" }}>
              <span style={{ background: "rgba(255,255,255,0.06)", padding: "0.25rem 0.7rem", borderRadius: 6, color: "rgba(255,255,255,0.5)" }}>⏱ {c.duration}</span>
              <span style={{ background: "rgba(255,255,255,0.06)", padding: "0.25rem 0.7rem", borderRadius: 6, color: "rgba(255,255,255,0.5)" }}>📶 {c.level}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
