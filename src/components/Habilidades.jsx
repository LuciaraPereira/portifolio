import { siJavascript, siReact, siOpenjdk, siSpring, siPhp, siLaravel, siVuedotjs, siInertia, siMysql, siPostgresql, siGit, siGithub, siLinux, siTailwindcss, siPrimevue, siClaude, siGoogle } from "simple-icons";

const ferramentas = [siJavascript,siReact,siOpenjdk,siSpring,siPhp,siLaravel,siVuedotjs,siInertia,siMysql,siPostgresql,siGit,siGithub,siLinux,siTailwindcss,siPrimevue,siClaude,siGoogle];
export default function Habilidades({ claro }) {
  const faixa = [...ferramentas, ...ferramentas];
  return <section id="habilidades" className="caixa surge overflow-hidden">
    <span className="selo roxo">Minhas habilidades</span>
    <div className="ticker mt-5 overflow-hidden" aria-label="Ferramentas e tecnologias">
    <div className="ticker-track items-center gap-4 py-2">{faixa.map((icone,i)=><div key={`${icone.slug}-${i}`} aria-hidden={i>=ferramentas.length} title={icone.title} className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl border bg-violet-500/5 transition hover:scale-110 ${claro ? "border-violet-700/25 text-violet-800 hover:border-violet-800 hover:text-violet-950" : "border-violet-400/20 text-violet-300 hover:border-violet-400/60 hover:text-white"}`}><svg viewBox="0 0 24 24" className="h-9 w-9" role="img" aria-label={i>=ferramentas.length ? undefined : icone.title}><path fill="currentColor" d={icone.path}/></svg></div>)}</div>
    </div>
  </section>;
}
