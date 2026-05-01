"use client";

const razones = [
  { titulo: "Precios competitivos", desc: "Comparamos constantemente para darte el mejor precio de la zona." },
  { titulo: "Siempre disponible", desc: "Productos básicos que nunca faltan en nuestros estantes." },
  { titulo: "Buena atención", desc: "Trato directo, amable y sin complicaciones." },
  { titulo: "Ubicación accesible", desc: "En el corazón de Cholula, fácil de llegar." },
];

export default function PorQueElegirnos() {
  return (
    <section id="nosotros" style={{ background: "#fff", padding: "100px 1.5rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
          <div style={{ width: "32px", height: "1px", background: "var(--teal)" }} />
          <span style={{ fontFamily: "var(--font-body)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>
            Nuestra diferencia
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "1rem" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--navy)", fontWeight: 300 }}>
            ¿Por qué<br />
            <span style={{ fontStyle: "italic" }}>elegirnos?</span>
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", color: "var(--muted)", maxWidth: "280px", lineHeight: 1.7 }}>
            Años siendo el súper de confianza del vecindario.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden",
        }}>
          {razones.map((r, i) => (
            <div key={i} style={{
              padding: "2.25rem 1.75rem",
              borderLeft: i === 0 ? "none" : "1px solid var(--border)",
              borderTop: "1px solid var(--border)",
              background: "#fff",
              transition: "background 0.25s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#F4F4F4")}
              onMouseLeave={e => (e.currentTarget.style.background = "#fff")}
            >
              <div style={{ width: "28px", height: "1px", background: "var(--teal)", marginBottom: "1.25rem" }} />
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", color: "var(--navy)", marginBottom: "0.6rem" }}>
                {r.titulo}
              </h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.84rem", color: "var(--muted)", lineHeight: 1.7 }}>
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}