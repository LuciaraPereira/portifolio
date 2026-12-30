import { LINKS } from "../data/conteudo";

export default function Contato() {
  return (
    <section id="contato" className="surge flex items-center justify-between gap-4">
      <div>
        <span className="selo roxo">Contato</span>
        <h3>Vamos conversar?</h3>
        <p>Estou aberta para novas oportunidades, projetos e conexões!</p>
        <a className="btn vazado" href="https://www.linkedin.com/in/luciarapereira/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn vazado" href="https://github.com/LuciaraPereira/" target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href="mailto:luciarapereir4@gmail.com" >Me envie uma mensagem</a>
      </div>
    </section>
  );
}
