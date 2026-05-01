"use client";

const fotos = [
  { label: "Entrada del local" },
  { label: "Estantes de abarrotes" },
  { label: "Zona de bebidas" },
  { label: "Productos de limpieza" },
  { label: "Mayoreo" },
];

function Placeholder({ label, height }: { label: string; height: string }) {
  return (
    <div style={{
      height, background: "linear-gradient(135deg, #1A3D64 0%, #1D546C 100%)",
      borderRadius: "8px", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: "0.6rem",
      border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }} />
      <span style={{ fontSize: "1.2rem", position: "relative", zIndex: 1 }}>📷</span>
      <span style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", color: "rgba(244,244,244,0.45)", letterSpacing: "0.1em", textTransform: "uppercase", position: "relative", zIndex: 1 }}>
        {label}
      </span>
    </div>
  );
}

export default function Galeria() {
  return (
    <section id="galeria" style={{ background: "#F4F4F4", padding: "100px 1.5rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
          <div style={{ width: "32px", height: "1px", background: "var(--teal)" }} />
          <span style={{ fontFamily: "var(--font-body)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>
            Nuestro espacio
          </span>
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--navy)", fontWeight: 300, marginBottom: "3rem" }}>
          El local por dentro
        </h2>

        {/* Grid responsivo */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px" }}>
          <Placeholder label={fotos[0].label} height="340px" />
          <Placeholder label={fotos[1].label} height="340px" />
          <Placeholder label={fotos[2].label} height="340px" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px", marginTop: "12px" }}>
          <Placeholder label={fotos[3].label} height="220px" />
          <Placeholder label={fotos[4].label} height="220px" />
        </div>

        <p style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "var(--muted)", textAlign: "center", marginTop: "1.5rem", opacity: 0.6 }}>
          Reemplaza los placeholders con fotos reales en <code>/public/galeria/</code>
        </p>
      </div>
    </section>
  );
}