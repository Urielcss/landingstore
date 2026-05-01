"use client";

export default function Footer() {
  const redes = [
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/>
        </svg>
      ),
      href: "https://facebook.com/TuPagina",
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7.75 2C4.57 2 2 4.57 2 7.75v8.5C2 19.43 4.57 22 7.75 22h8.5C19.43 22 22 19.43 22 16.25v-8.5C22 4.57 19.43 2 16.25 2h-8.5Zm0 2h8.5A3.75 3.75 0 0 1 20 7.75v8.5A3.75 3.75 0 0 1 16.25 20h-8.5A3.75 3.75 0 0 1 4 16.25v-8.5A3.75 3.75 0 0 1 7.75 4Zm8.75 1.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/>
        </svg>
      ),
      href: "https://instagram.com/TuUsuario",
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.77 11.77 0 0012.05 0C5.48 0 .11 5.37.11 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 005.78 1.48h.01c6.57 0 11.94-5.37 11.94-11.94 0-3.19-1.24-6.19-3.48-8.42ZM12.06 21.6h-.01a9.7 9.7 0 01-4.95-1.36l-.36-.21-3.72.97.99-3.63-.23-.37a9.7 9.7 0 01-1.49-5.16c0-5.36 4.36-9.72 9.73-9.72 2.6 0 5.05 1.01 6.88 2.85a9.66 9.66 0 012.85 6.87c0 5.36-4.36 9.72-9.72 9.72Zm5.33-7.27c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.14-.19.29-.73.94-.9 1.13-.17.19-.33.21-.62.07-.29-.14-1.2-.44-2.28-1.4-.84-.75-1.4-1.68-1.56-1.97-.16-.29-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.47-.64-.48-.17-.01-.36-.01-.55-.01-.19 0-.5.07-.76.36-.26.29-1 1-.99 2.43.01 1.43 1.02 2.81 1.16 3 .14.19 2 3.05 4.84 4.28.68.29 1.2.47 1.61.6.68.22 1.3.19 1.79.12.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.36-.07-.11-.26-.18-.55-.32Z"/>
        </svg>
      ),
      href: "https://wa.me/52122XXXXXXX",
    },
  ];

  return (
    <footer style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "4rem 1.5rem 2rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2.5rem",
          marginBottom: "3rem",
          paddingBottom: "2.5rem",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>

          {/* Marca */}
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", color: "#F4F4F4", marginBottom: "0.75rem" }}>
              Abarrotes <span style={{ fontStyle: "italic", opacity: 0.5 }}>Santa Margarita</span>
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.84rem", color: "rgba(244,244,244,0.4)", lineHeight: 1.7, maxWidth: "220px" }}>
              Todo lo que buscas en un solo lugar.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--teal)", marginBottom: "1.25rem" }}>
              Navegación
            </p>
            {["Productos", "Mayoreo", "Ubicación", "Contacto"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                style={{
                  display: "block",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.85rem",
                  color: "rgba(244,244,244,0.45)",
                  textDecoration: "none",
                  marginBottom: "0.65rem",
                  transition: "color 0.2s"
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#F4F4F4")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(244,244,244,0.45)")}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Contacto */}
          <div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--teal)", marginBottom: "1.25rem" }}>
              Contacto
            </p>

            {[
              "Av. Reforma 307, Col. Centro Mazapiltepec de Juárez",
              "+52 1 22X XXX XXXX",
              "Lun–Sáb 7am–9pm"
            ].map((t, i) => (
              <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "rgba(244,244,244,0.45)", marginBottom: "0.65rem" }}>
                {t}
              </p>
            ))}

            <div style={{ display: "flex", gap: "10px", marginTop: "1.25rem" }}>
              {redes.map((r, i) => (
                <a
                  key={i}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "34px",
                    height: "34px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(244,244,244,0.45)",
                    textDecoration: "none",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                    e.currentTarget.style.color = "#F4F4F4";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.color = "rgba(244,244,244,0.45)";
                  }}
                >
                  {r.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.76rem", color: "rgba(244,244,244,0.25)" }}>
            © {new Date().getFullYear()} Abarrotes Santa Margarita
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.76rem", color: "rgba(244,244,244,0.18)" }}>
            Todos los derechos reservados
          </p>
        </div>

      </div>
    </footer>
  );
}