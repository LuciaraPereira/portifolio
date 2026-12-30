import { useRef } from "react";
import { PROJETOS } from "../data/conteudo";
import ProjetoCard from "./ProjetoCard";

export default function Projetos({ claro }) {
  const trilho = useRef(null);
  const mover = (direcao) => trilho.current?.scrollBy({ left: direcao * (trilho.current.clientWidth * 0.82), behavior: "smooth" });
  return (
    <section id="projetos">
      <div><span className="selo roxo">Projetos</span><h3 className="mb-0 mt-2">Meus projetos em destaque</h3></div>
      <div className="relative mt-6 px-12 sm:px-14">
        <button type="button" onClick={() => mover(-1)} aria-label="Projeto anterior" className={`absolute left-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border text-2xl shadow-lg transition sm:h-11 sm:w-11 ${claro ? "border-violet-700/40 bg-violet-100 text-violet-950 hover:bg-violet-200" : "border-violet-400/40 bg-[#241052] text-white hover:bg-violet-700"}`}>‹</button>
        <div ref={trilho} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Carrossel de projetos" role="region">{PROJETOS.map((p) => <ProjetoCard key={p.nome} {...p} />)}</div>
        <button type="button" onClick={() => mover(1)} aria-label="Próximo projeto" className={`absolute right-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border text-2xl shadow-lg transition sm:h-11 sm:w-11 ${claro ? "border-violet-700/40 bg-violet-100 text-violet-950 hover:bg-violet-200" : "border-violet-400/40 bg-[#241052] text-white hover:bg-violet-700"}`}>›</button>
      </div>
    </section>
  );
}
