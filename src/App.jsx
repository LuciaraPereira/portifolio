import { useState } from "react";
import Estrelas from "./components/Estrelas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Habilidades from "./components/Habilidades";
import Projetos from "./components/Projetos";
import Trajetoria from "./components/Trajetoria";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import useRevelar from "./hooks/useRevelar";

export default function App() {
  const [claro, setClaro] = useState(false);
  useRevelar();

  // Brilho que segue o cursor
  const brilho = (e) => {
    e.currentTarget.style.setProperty("--mx", e.clientX + "px");
    e.currentTarget.style.setProperty("--my", e.clientY + "px");
  };

  return (
    <div className={claro ? "pf claro" : "pf"} onMouseMove={brilho}>
      <div className="luz" />
      <Estrelas />
      <Navbar claro={claro} alternarTema={() => setClaro(!claro)} />
      <main className="pt-[72px]">
        <Hero />
        <Sobre />
        <Habilidades claro={claro} />
        <Projetos claro={claro} />
        <Trajetoria />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
