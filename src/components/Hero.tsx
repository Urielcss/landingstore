"use client";
import { useRef } from "react";
import BlurText from "./BlurText";

const TIENE_FOTO = true;
const FOTO_SRC = "/mini.jpg";

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <section style={{
      minHeight: "100vh",
      position: "relative",
      display: "flex",
      alignItems: "center",
      padding: "0 1.5rem",
      overflow: "hidden",
    }}>

      {TIENE_FOTO ? (
        <>
          {/* Imagen de fondo real */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 0,
            backgroundImage: `url(${FOTO_SRC})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }} />
          {/* Overlay negro suave — solo para legibilidad */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 1,
            background: "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.05) 100%)",
          }} />
        </>
      ) : (
        <>
          {/* Gradiente fallback */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 0,
            background: "linear-gradient(150deg, #0C2B4E 0%, #1A3D64 50%, #1D546C 100%)",
          }} />
          <div style={{
            position: "absolute", bottom: "2rem", left: "50%",
            transform: "translateX(-50%)", zIndex: 10,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "4px", padding: "8px 16px",
            fontFamily: "var(--font-body)", fontSize: "0.75rem",
            color: "rgba(244,244,244,0.5)", whiteSpace: "nowrap",
            letterSpacing: "0.05em",
          }}>
            📷 Coloca tu foto en /public/hero.jpg y activa TIENE_FOTO = true
          </div>
        </>
      )}

      {/* Contenido */}
      <div ref={contentRef} style={{
        maxWidth: "860px", margin: "0 auto", width: "100%",
        paddingTop: "130px", paddingBottom: "100px",
        position: "relative", zIndex: 3,
      }}>

        {/* Eyebrow */}
        <div style={{
          display: "flex", alignItems: "center", gap: "12px", marginBottom: "2.5rem",
        }}>
          <div style={{ width: "32px", height: "1px", background: "rgba(244,244,244,0.3)", flexShrink: 0 }} />
          <BlurText
            text="Mazapiltepec de Juárez, Puebla · Desde 1999"
            delay={80}
            animateBy="words"
            direction="top"
            stepDuration={0.4}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#F4F4F4",
              margin: 0,
            }}
          />
        </div>

        {/* Título línea 1 */}
        <BlurText
          text="Abarrotes"
          delay={100}
          animateBy="letters"
          direction="top"
          stepDuration={0.45}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 10vw, 8rem)",
            fontWeight: 300,
            color: "#F4F4F4",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            marginBottom: "0.1em",
          }}
        />

        {/* Título línea 2 */}
        <BlurText
          text="Santa Margarita"
          delay={80}
          animateBy="words"
          direction="top"
          stepDuration={0.45}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 10vw, 8rem)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "#F4F4F4",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            marginBottom: "2rem",
          }}
        />

        {/* Frase principal */}
        <BlurText
          text="Todo lo que necesitas, en un solo lugar."
          delay={100}
          animateBy="words"
          direction="top"
          stepDuration={0.4}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
            fontWeight: 300,
            color: "#F4F4F4",
            marginBottom: "1rem",
          }}
        />

        {/* Subtexto */}
        <BlurText
          text="Mayoreo · Menudeo"
          delay={60}
          animateBy="words"
          direction="top"
          stepDuration={0.35}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            color: "#F4F4F4",
            fontWeight: 300,
            letterSpacing: "0.06em",
          }}
        />

        {/* Scroll indicator */}
        <div style={{
          marginTop: "4rem", display: "flex", alignItems: "center", gap: "10px",
        }}>
          <div style={{
            width: "1px", height: "40px",
            background: "linear-gradient(to bottom, rgba(244,244,244,0.4), transparent)",
          }} />
          <span style={{
            fontFamily: "var(--font-body)", fontSize: "0.72rem",
            color: "rgba(244,244,244,0.3)", letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}>
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}