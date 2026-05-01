"use client";
import BlurText from './BlurText';

const WA = `https://wa.me/522491739802?text=${encodeURIComponent(
  "Hola, me gustaría hacer un pedido o cotización de mayoreo."
)}`;

export default function Contacto() {
  return (
    <section
      id="contacto"
      style={{
        background: "#000000",
        padding: "120px 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow fondo */}
      <div style={{
        position: "absolute",
        top: "-200px",
        left: "-200px",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(0,255,200,0.08), transparent 70%)",
        filter: "blur(80px)",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-200px",
        right: "-200px",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(0,150,255,0.08), transparent 70%)",
        filter: "blur(80px)",
      }} />

      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        position: "relative",
        zIndex: 2,
      }}>

        {/* Header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "1rem",
        }}>
          <div style={{
            width: "32px",
            height: "1px",
            background: "rgba(255,255,255,0.2)",
          }} />
          <BlurText
            text="Contacto"
            animateBy="words"
            direction="top"
            delay={80}
            stepDuration={0.4}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
              margin: 0,
            }}
          />
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "4rem",
          alignItems: "center",
        }}>

          {/* LEFT */}
          <div>
            <div style={{ marginBottom: "1.5rem", lineHeight: 1.05 }}>
              <BlurText
                text="Compras a Mayoreo"
                animateBy="words"
                direction="top"
                delay={120}
                stepDuration={0.5}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.2rem, 5vw, 4.2rem)",
                  fontWeight: 300,
                  color: "#fff",
                  margin: 0,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                }}
              />
            </div>

            <p style={{
              fontSize: "0.9rem",
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
              maxWidth: "380px",
            }}>
              Escríbenos directamente por WhatsApp. Respuesta rápida, clara y sin vueltas.
            </p>

              <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "14px 28px",
                borderRadius: "999px",
                fontSize: "0.8rem",
                color: "#fff",
                textDecoration: "none",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 0 20px rgba(0,255,200,0.15)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,200,0.35)";
                e.currentTarget.style.border = "1px solid rgba(0,255,200,0.5)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,200,0.15)";
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.15)";
              }}
            >
              Contactar ahora →
            </a>
          </div>

          {/* RIGHT - CARDS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: "📱", label: "WhatsApp", valor: "+52 1 22X XXX XXXX" },
              { icon: "📍", label: "Ubicación", valor: "Mazapiltepec de Juárez, Puebla" },
              { icon: "🕐", label: "Horario", valor: "Lun–Sáb 7am–9pm" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "1.4rem 1.6rem",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.border = "1px solid rgba(0,255,200,0.4)";
                  e.currentTarget.style.boxShadow = "0 0 25px rgba(0,255,200,0.15)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "1.2rem" }}>{item.icon}</div>
                <div>
                  <p style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.12em",
                    color: "rgba(0,255,200,0.6)",
                    marginBottom: "4px",
                    textTransform: "uppercase",
                  }}>
                    {item.label}
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "#fff" }}>
                    {item.valor}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}