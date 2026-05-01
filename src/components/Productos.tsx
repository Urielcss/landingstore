"use client";
import CircularGallery from './CircularGallery';
import BlurText from './BlurText';

const items = [
  { image: "/Productos/bebidas.jpg", text: "Bebidas" },
  { image: "/Productos/abarrotes.jpg", text: "Abarrotes" },
  { image: "/Productos/limpio.png", text: "Limpieza" },
  { image: "/Productos/5-1.jpg", text: "Dulces y Botanas" },
  { image: "/Productos/salchichoneria.png", text: "Salchichoneria" },
  { image: "/Productos/basic.jpg", text: "Básicos del día" },
  { image: "https://picsum.photos/seed/101/800/600", text: "Bebidas" },
  { image: "https://picsum.photos/seed/102/800/600", text: "Abarrotes" },
  { image: "https://picsum.photos/seed/103/800/600", text: "Limpieza" },
  { image: "https://picsum.photos/seed/104/800/600", text: "Dulces y Botanas" },
  { image: "https://picsum.photos/seed/105/800/600", text: "Slchichoneria" },
  { image: "https://picsum.photos/seed/106/800/600", text: "Básicos del día" },
];

const TIENE_FOTOS = true;

const galleryItems = TIENE_FOTOS
  ? items.filter(i => !i.image.includes("picsum"))
  : items.filter(i => i.image.includes("picsum"));

export default function Productos() {
  return (
    <section
      id="productos"
      style={{
        background: "#000000",
        paddingTop: "100px",
        paddingBottom: "80px",
      }}
    >
      {/* Header centrado */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 1.5rem 3rem", textAlign: "center" }}>

        {/* Subtítulo con líneas decorativas */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          marginBottom: "1rem",
        }}>
          <div style={{ width: "32px", height: "1px", background: "rgba(244,244,244,0.3)", flexShrink: 0 }} />
          <BlurText
            text="Lo que encontrarás"
            animateBy="words"
            direction="top"
            delay={80}
            stepDuration={0.4}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(244,244,244,0.4)",
              margin: 0,
              justifyContent: "center",
              fontWeight: 400,
            }}
          />
          <div style={{ width: "32px", height: "1px", background: "rgba(244,244,244,0.3)", flexShrink: 0 }} />
        </div>

        {/* Título principal — misma tipografía que el h2 original */}
        <BlurText
          text="¿Qué ofrecemos?"
          animateBy="words"
          direction="top"
          delay={100}
          stepDuration={0.45}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "#F4F4F4",
            fontWeight: 300,
            margin: "0 auto",
            justifyContent: "center",
            lineHeight: 1.1,
          }}
        />
      </div>

      {/* Galería circular */}
      <div style={{ height: "500px", position: "relative", width: "100%" }}>
        <CircularGallery
          items={galleryItems}
          bend={1}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollSpeed={2}
          scrollEase={0.05}
          font="300 22px serif"
        />
      </div>

      {/* Categorías pill tags */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.6rem",
        padding: [].length > 0 ? "2.5rem 1.5rem 0" : "0",
        maxWidth: "700px",
        margin: "0 auto",
      }}> 
        {[].map((tag) => ( 
          <span
            key={tag}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              color: "rgba(244,244,244,0.5)",
              border: "1px solid rgba(244,244,244,0.1)",
              borderRadius: "100px",
              padding: "6px 16px",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {tag}
          </span> 
        ))}
      </div>
    </section>
  );
}