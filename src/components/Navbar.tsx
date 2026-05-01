"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { label: "Productos", href: "#productos" },
  { label: "Mayoreo", href: "#mayoreo" },
  { label: "Galería", href: "#galeria" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

const TIENE_LOGO = true;
const LOGO_SRC = "/sta.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 2rem", height: "70px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(0,0,0,0.25)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
        border:"none",
        transition: "all 0.4s ease",
        boxShadow: "none",
      }}>

        {/* Logo + nombre */}
        <a href="#" style={{
          textDecoration: "none",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "12px",
          flexShrink: 0,
        }}>
          {TIENE_LOGO && (
            <div style={{
              width: "48px", height: "48px",
              flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Image
                src={LOGO_SRC}
                alt="Abarrotes Santa Margarita"
                width={48}
                height={48}
                style={{ objectFit: "contain", width: "48px", height: "48px" }}
                priority
              />
            </div>
          )}
          <span style={{
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            color: "#FFFFFF",
            letterSpacing: "0.02em",
            fontWeight: 400,
            whiteSpace: "nowrap",
            textShadow: "0 1px 4px rgba(0,0,0,0.5)",
          }}>
            Abarrotes{" "}
            <span style={{ fontStyle: "italic", color: "rgba(255,255,255,0.7)" }}>
              Santa Margarita
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}
          className="desktop-only">
          {links.map((l) => (
            <a key={l.href} href={l.href} style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.90)",
              textDecoration: "none",
              fontWeight: 400,
              transition: "color 0.2s ease",
              textShadow: "0 1px 6px rgba(0,0,0,0.6)",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.90)")}
            >{l.label}</a>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          aria-label="Menú"
          style={{
            background: "none", border: "none", cursor: "pointer",
            padding: "6px", flexDirection: "column", gap: "5px",
            alignItems: "center", justifyContent: "center",
          }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: "24px", height: "1.5px",
              background: "#FFFFFF",
              transition: "all 0.3s ease",
              transform: menuOpen
                ? i === 0 ? "rotate(45deg) translate(4.5px, 4.5px)"
                  : i === 2 ? "rotate(-45deg) translate(4.5px, -4.5px)"
                  : "scaleX(0)"
                : "none",
            }} />
          ))}
        </button>
      </header>

      {/* Mobile menu — solo blur, cero azul */}
      <div style={{
        position: "fixed", top: "70px", left: 0, right: 0, zIndex: 99,
        background: "rgba(0,0,0,0.20)",
        backdropFilter: "blur(28px) saturate(1.8)",
        WebkitBackdropFilter: "blur(28px) saturate(1.8)",
        borderBottom: "none",
        maxHeight: menuOpen ? "320px" : "0",
        overflow: "hidden",
        transition: "max-height 0.35s ease",
        pointerEvents: menuOpen ? "auto" : "none",
        opacity: menuOpen ? 1 : 0,
      }}>
        <div style={{ padding: "0.5rem 2rem 1.5rem" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block", padding: "1rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                fontFamily: "var(--font-body)", fontSize: "0.9rem",
                color: "rgba(255,255,255,0.90)",
                textDecoration: "none",
                letterSpacing: "0.08em", textTransform: "uppercase",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.90)")}
            >{l.label}</a>
          ))}
        </div>
      </div>

      <style>{`
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}