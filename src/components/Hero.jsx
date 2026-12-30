import useDigitacao from "../hooks/useDigitacao";
import { FRASES, LINKS } from "../data/conteudo";
import { irPara } from "../utils/rolagem";
import hero from "../assets/hero-luciara.png";

export default function Hero() {
  const cargo = useDigitacao();
  return (
    <header id="inicio" className="grid min-h-[440px] scroll-mt-20 items-center gap-4 py-8 md:grid-cols-2">
      <div>
        <h1 className="my-3 text-5xl font-bold leading-tight sm:text-6xl">Eu sou a<br />Luciara <mark>Pereira</mark></h1>
        <h2 className="min-h-8 text-lg font-medium" aria-label={FRASES.join(", ")}>{cargo}<span className="animate-pulse text-violet-400">|</span></h2>
        <p>Estudante de Sistemas para Internet, transformando ideias em soluções digitais com código, criatividade e muito aprendizado. 💜</p>
        <a className="btn" href="#projetos" onClick={irPara("projetos")}>Ver meus projetos ↓</a>
        <a className="btn vazado" href="https://github.com/LuciaraPereira/" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
      <img className="flutua mx-auto w-full max-w-xl rounded-3xl [mask-image:radial-gradient(closest-side,#000_75%,transparent_108%)]" src={hero} alt="Ilustração de Luciara programando ao lado de um gatinho" />
    </header>
  );
}
