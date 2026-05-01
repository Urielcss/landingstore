"use client";
import BlurText from './BlurText';

const horarios = [
  { dia: "Lunes — Viernes", hora: "7:00 am — 9:00 pm" },
  { dia: "Sábado", hora: "7:00 am — 9:00 pm" },
  { dia: "Domingo", hora: "8:00 am — 3:00 pm" },
];

export default function Ubicacion() {
  return (
    <section
      id="ubicacion"
      style={{
        background: "#000000",
        padding: "110px 1.5rem",
        color: "#fff",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
          <div style={{
            width: "32px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #00ffc8)",
          }} />
          <BlurText
            text="Encuéntranos"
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

        <BlurText
          text="Ubicación y horario"
          animateBy="words"
          direction="top"
          delay={120}
          stepDuration={0.5}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            fontWeight: 300,
            color: "#ffffff",
            margin: "0 0 3.5rem 0",
            lineHeight: 1.1,
          }}
        />

        {/* GRID */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "3rem",
        }}>

          {/* MAPA */}
          <div style={{
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "14px",
            overflow: "hidden",
            background: "rgba(255,255,255,0.02)",
            backdropFilter: "blur(10px)",
          }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d333.2008484217644!2d-97.70161553831383!3d19.119178452202295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c55eab0eda5a25%3A0xf7b60008cec072c7!2sElias%20Medina%20Martinez!5e0!3m2!1ses!2smx!4v1777510507283!5m2!1ses!2smx"
              width="100%"
              height="280"
              style={{ border: 0, display: "block" }}
              loading="lazy"
            />

            {/* Dirección */}
            <div style={{
              padding: "1.2rem",
              display: "flex",
              gap: "1rem",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}>
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,255,200,0.1)",
                color: "#00ffc8",
                fontSize: "14px",
              }}>
                📍
              </div>
              <div>
                <p style={{ fontSize: "0.9rem", marginBottom: "2px" }}>
                  Av. Reforma 307, Col. Centro
                </p>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.5)" }}>
                  Mazapiltepec de Juárez, Puebla
                </p>
              </div>
            </div>
          </div>

          {/* HORARIOS */}
          <div style={{
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "14px",
            padding: "1.5rem",
            background: "rgba(255,255,255,0.02)",
            backdropFilter: "blur(10px)",
          }}>
            <p style={{
              fontSize: "1.1rem",
              marginBottom: "1.5rem",
              color: "rgba(255,255,255,0.8)",
            }}>
              Horario de atención
            </p>

            {horarios.map((h, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "1rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}>
                <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>
                  {h.dia}
                </span>
                <span style={{ fontSize: "0.9rem", color: "#fff" }}>
                  {h.hora}
                </span>
              </div>
            ))}

            {/* Estado */}
            <div style={{
              marginTop: "1.5rem",
              padding: "0.9rem 1.2rem",
              borderRadius: "8px",
              background: "rgba(0,255,200,0.08)",
              border: "1px solid rgba(0,255,200,0.2)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}>
              <div style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#00ffc8",
                boxShadow: "0 0 8px #00ffc8",
              }} />
              <span style={{ fontSize: "0.85rem", color: "#00ffc8" }}>
                Abierto hoy · Cierra a las 9:00 pm
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}