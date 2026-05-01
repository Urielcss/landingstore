import LogoLoop from "@/components/LogoLoop";

const marcas = [
  { src: "/marcas/bi.png", alt: "Marca 1" },
  { src: "/marcas/coke.png", alt: "Marca 2" },
  { src: "/marcas/lays.png", alt: "Marca 3" },
  { src: "/marcas/corona.png", alt: "Marca 4" },
  { src: "/marcas/alpura.png", alt: "Marca 4" },
  { src: "/marcas/moderna.png", alt: "Marca 4" },
  { src: "/marcas/indio.png", alt: "Marca 4" },
  // agrega las que necesites
];

export default function Marcas() {
  return (
    <section className="py-12 bg-black">
      <h2 className="text-center text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">
        
      </h2>
      <LogoLoop
        logos={marcas}
        speed={80}
        direction="left"
        logoHeight={120}
        gap={100}
        pauseOnHover
        fadeOut
        fadeOutColor="#000000"
        ariaLabel="Marcas que manejamos"
      />
    </section>
  );
}