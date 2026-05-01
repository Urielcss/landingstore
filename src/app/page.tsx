import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Productos from "@/components/Productos";
import Mayoreo from "@/components/Mayoreo";
import PorQueElegirnos from "@/components/PorQueElegirnos";
import Galeria from "@/components/Galeria";
import Ubicacion from "@/components/Ubicacion";
import Contacto from "@/components/Contacto";
import Marcas from "@/components/Marcas";
import Footer from "@/components/Footer";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Productos />
      <Mayoreo />
      <Ubicacion />
      <Contacto />
      <Marcas />
      <Footer />
      <WhatsAppFlotante />
    </main>
  );
}