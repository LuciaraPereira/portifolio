import { FORMACAO } from "../data/conteudo";
export default function Trajetoria() {
  return <section id="experiencia" className="surge mx-auto max-w-4xl text-center">
    <span className="selo roxo">Experiência e formação</span>
    <h3 className="mt-2">Minha trajetória</h3>
    <div className="relative mx-auto mt-8 max-w-2xl space-y-6 text-left before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-0.5 before:bg-gradient-to-b before:from-violet-400 before:to-fuchsia-700">
      <article className="relative pl-10"><span className="absolute left-1 top-1.5 h-4 w-4 rounded-full border-4 border-violet-300 bg-[#0d0533] shadow-[0_0_14px_#a855f7]"/><div className="caixa"><h4 className="text-lg font-semibold">Estagiária Full Stack</h4><p className="mb-0 mt-1 text-sm text-violet-200">Prefeitura de Santos - SP <span className="px-1">·</span> Atual</p></div></article>
      <article className="relative pl-10"><span className="absolute left-1 top-1.5 h-4 w-4 rounded-full border-4 border-violet-300 bg-[#0d0533]"/><div className="caixa"><h4 className="text-lg font-semibold">Auxiliar de Escritório (Aprendiz)</h4><p className="mb-0 mt-1 text-sm text-violet-200">Clube Estrela de Ouro</p></div></article>
      <article className="relative pl-10"><span className="absolute left-1 top-1.5 h-4 w-4 rounded-full border-4 border-violet-300 bg-[#0d0533]"/><div className="caixa"><h4 className="text-lg font-semibold">Desenvolvedora Web (Freelancer)</h4><p className="mb-0 mt-1 text-sm text-violet-200">Gelateria Arducci</p></div></article>
      <article className="relative pl-10"><span className="absolute left-1 top-1.5 h-4 w-4 rounded-full border-4 border-violet-300 bg-[#0d0533]"/><div className="caixa"><h4 className="mb-4 text-lg font-semibold">Formação Acadêmica</h4><ol className="space-y-4">{FORMACAO.map(f=><li key={f.escola}><b>{f.escola}</b><br/><span className="text-sm opacity-80">{f.curso}</span></li>)}</ol></div></article>
    </div>
  </section>;
}
