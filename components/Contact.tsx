"use client";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" style={{ padding: "6rem 6%", background: "#080814", textAlign: "center" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#F59E0B", marginBottom: "1rem" }}>
          Get started
        </div>
        <h2 style={{ fontFamily: "var(--font-space)", fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.8px", marginBottom: "1rem", color: "#fff" }}>
          Enroll or book a workshop
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: "2.5rem" }}>
          Tell us what you want to learn and we&apos;ll get back to you within 24 hours.
        </p>

        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "2.5rem", textAlign: "left" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎉</div>
              <h3 style={{ fontFamily: "var(--font-space)", fontSize: "1.3rem", marginBottom: "0.5rem", color: "#fff" }}>You&apos;re registered!</h3>
              <p style={{ color: "rgba(255,255,255,0.5)" }}>We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                {[{ id: "name", label: "Full name", type: "text", placeholder: "Ahmed Khan" },
                  { id: "email", label: "Email address", type: "email", placeholder: "you@company.com" }].map(f => (
                  <div key={f.id} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <label htmlFor={f.id} style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.45)" }}>{f.label}</label>
                    <input id={f.id} type={f.type} placeholder={f.placeholder} style={{
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10, padding: "0.7rem 1rem", color: "#fff", fontSize: "0.9rem", outline: "none",
                    }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                <label htmlFor="course" style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.45)" }}>Course / workshop of interest</label>
                <select id="course" style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, padding: "0.7rem 1rem", color: "#fff", fontSize: "0.9rem", outline: "none",
                }}>
                  <option value="">Select a course...</option>
                  {["AI & Machine Learning Bootcamp","Intelligent Automation Masterclass","Agentic AI & LLM Applications","Data Analytics & Visualisation","Corporate AI Workshop","AI Integration for Developers"].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                <label htmlFor="type" style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.45)" }}>Type</label>
                <select id="type" style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, padding: "0.7rem 1rem", color: "#fff", fontSize: "0.9rem", outline: "none",
                }}>
                  <option>Individual enrollment</option>
                  <option>Corporate / team workshop</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                <label htmlFor="message" style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.45)" }}>Anything else?</label>
                <textarea id="message" rows={3} placeholder="Tell us about your background or team size..." style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, padding: "0.7rem 1rem", color: "#fff", fontSize: "0.9rem",
                  outline: "none", resize: "vertical", fontFamily: "inherit",
                }} />
              </div>
              <button onClick={() => setSubmitted(true)} style={{
                width: "100%", background: "linear-gradient(135deg,#F59E0B,#EF4444)",
                color: "#fff", border: "none", padding: "0.9rem",
                borderRadius: 10, fontSize: "0.95rem", fontWeight: 600, cursor: "pointer",
              }}>
                Submit enrollment →
              </button>
            </>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "3rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
          {[
            { label: "Email", val: "letsdoit@ecknteck.com" },
            { label: "Location", val: "Lahore, Pakistan" },
            { label: "Response time", val: "Within 24 hours" },
          ].map(c => (
            <div key={c.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem" }}>
              <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{c.label}</span>
              <span style={{ fontSize: "0.9rem", fontWeight: 500, color: "#fff" }}>{c.val}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
