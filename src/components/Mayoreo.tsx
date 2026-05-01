"use client";
import BlurText from './BlurText';

const beneficios = [
  { num: "01", titulo: "Precios por volumen", desc: "Entre más llevas, mejor precio." },
  { num: "02", titulo: "Surtido constante", desc: "Stock permanente en las marcas más vendidas." },
  { num: "03", titulo: "Atención directa", desc: "Sin intermediarios. Trato personal y ágil." },
  { num: "04", titulo: "Ideal para negocios", desc: "Tiendas, fondas y negocios de la zona." },
];

const WA = `https://wa.me/521XXXXXXXXXX?text=${encodeURIComponent("Hola, quisiera una cotización de mayoreo.")}`;

export default function Mayoreo() {
  return (
    <section
      id="mayoreo"
      style={{
        background: "#000000",
        padding: "110px 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow decorativo */}
      <div style={{
        position: "absolute",
        top: "-100px",
        right: "-100px",
        width: "300px",
        height: "300px",
        background: "rgba(0,255,200,0.08)",
        filter: "blur(120px)",
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          {/* IZQUIERDA */}
          <div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "1.5rem",
            }}>
              <div style={{
                width: "32px",
                height: "1px",
                background: "linear-gradient(90deg, transparent, #00ffc8)",
              }} />
              <BlurText
                text="Venta al mayoreo"
                animateBy="words"
                direction="top"
                delay={80}
                stepDuration={0.4}
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                  margin: 0,
                }}
              />
            </div>

            {/* Título — igual que el h2 original, dos líneas */}
            <div style={{ marginBottom: "1.5rem", lineHeight: 1.1 }}>
              <BlurText
                text="Precios especiales"
                animateBy="words"
                direction="top"
                delay={120}
                stepDuration={0.5}
                style={{
                  fontFamily: "var(--font-display)",  // ← esto faltaba
                  fontSize: "clamp(2.2rem, 5vw, 4rem)",
                  fontWeight: 300,
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              />
              <BlurText
                text="para tu negocio"
                animateBy="words"
                direction="top"
                delay={180}
                stepDuration={0.5}
                style={{
                  fontFamily: "var(--font-display)",  // ← esto faltaba
                  fontSize: "clamp(2.2rem, 5vw, 4rem)",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.35)",
                  fontStyle: "italic",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              />
            </div>

            <p style={{
              fontSize: "0.9rem",
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
              maxWidth: "360px",
            }}>
              Cotización personalizada sin compromiso. Cuéntanos qué necesitas.
            </p>

            {/* BOTÓN */}
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 28px",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "6px",
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#fff",
                textDecoration: "none",
                backdropFilter: "blur(6px)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(0,255,200,0.08)";
                e.currentTarget.style.borderColor = "#00ffc8";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,200,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Cotizar ahora →
            </a>
          </div>

          {/* DERECHA */}
          <div>
            {beneficios.map((b, i) => (
              <div
                key={i}
                style={{
                  padding: "1.4rem",
                  marginBottom: "1rem",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.02)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  gap: "1.2rem",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "rgba(0,255,200,0.3)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span style={{
                  fontSize: "0.7rem",
                  color: "#00ffc8",
                  letterSpacing: "0.2em",
                  opacity: 0.8,
                  minWidth: "30px",
                }}>
                  {b.num}
                </span>

                <div>
                  <h4 style={{
                    fontSize: "1.05rem",
                    color: "#fff",
                    marginBottom: "0.4rem",
                    fontWeight: 400,
                  }}>
                    {b.titulo}
                  </h4>
                  <p style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.45)",
                    lineHeight: 1.6,
                  }}>
                    {b.desc}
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