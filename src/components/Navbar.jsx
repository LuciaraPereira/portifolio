import { useState } from "react";
import useSecaoAtiva from "../hooks/useSecaoAtiva";
import { MENU } from "../data/conteudo";
import { irPara } from "../utils/rolagem";
import curriculo from "../assets/luciaraPereiracv.pdf";

export default function Navbar({ claro, alternarTema }) {
  const ativo = useSecaoAtiva();
  const [aberto, setAberto] = useState(false);
  return <nav className={`fixed inset-x-0 top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-violet-500/20 px-4 py-3 text-[var(--txt)] backdrop-blur sm:px-6 lg:px-10 ${claro ? "bg-[#f4efff]/95" : "bg-[#0d0533]/95"}`}>
    <b className="whitespace-nowrap"><em>&lt;/&gt;</em> Luciara Pereira</b>
    <div className={`${aberto ? "flex" : "hidden"} order-3 w-full flex-col gap-1 pb-2 md:order-none md:flex md:w-auto md:flex-row md:items-center md:pb-0`}>
      {MENU.map(([id, n]) => <a key={id} href={`#${id}`} onClick={(e) => { irPara(id)(e); setAberto(false); }} className={`rounded-full px-3 py-2 text-sm text-inherit no-underline ${ativo === id ? "bg-violet-700 text-white" : "hover:bg-violet-500/15"}`}>{n}</a>)}
    </div>
    <div className="flex items-center gap-2">
      <a href={curriculo} download="luciaraPereiracv.pdf" onClick={() => setAberto(false)} className="rounded-full border border-violet-500 px-3 py-2 text-xs font-semibold text-violet-200 no-underline transition hover:bg-violet-700 hover:text-white sm:px-4 sm:text-sm">Currículo</a>
      <button className="tema cursor-pointer border border-violet-500/30 bg-violet-900/30 px-3 py-2" onClick={alternarTema} aria-label="Alternar tema">{claro ? "☀️" : "🌙"}</button>
      <button className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-900/30 md:hidden" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)}><span className="h-0.5 w-5 bg-current"/><span className="h-0.5 w-5 bg-current"/><span className="h-0.5 w-5 bg-current"/></button>
    </div>
  </nav>;
}
