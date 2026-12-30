import { SELOS } from "../data/conteudo";

export default function Sobre() {
  return (
    <section id="sobre" className="caixa surge">
      <div>
        <span className="selo roxo">Sobre mim</span>
        <h3>Prazer, eu sou a Luciara! 💜</h3>
        <p className="mb-10">Sou estudante do último ano de Tecnologia em Sistemas para Internet na FATEC e técnica em Desenvolvimento de Sistemas pela ETEC. Tenho experiência com desenvolvimento web, bancos de dados, prototipagem e sistemas, além de interesse por análise de dados e soluções digitais. Gosto de aprender na prática, colaborar em projetos e transformar necessidades em experiências funcionais e acessíveis.</p>
        {SELOS.map((t) => <span className="selo" key={t}>{t}</span>)}
      </div>
    </section>
  );
}
