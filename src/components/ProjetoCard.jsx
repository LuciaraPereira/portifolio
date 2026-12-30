
export default function ProjetoCard({ img, nome, desc, tags, demo, codigo }) {
  return (
    <article className="caixa flex h-[500px] basis-[86%] shrink-0 snap-start flex-col gap-4 transition hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-xl hover:shadow-violet-950/40 sm:h-[520px] sm:basis-[70%] lg:h-[540px] lg:basis-[calc(50%-8px)]">
      <img className="aspect-video w-200 object-contain" src={img} alt={"Tela do projeto " + nome} />
      <div>
        <h4>{nome}</h4>
        <p>{desc}</p>
        <div className="mt-3">
            {tags.map((t) => <span className="selo" key={t}>{t}</span>)}
        </div>
        
      </div>
      <div className="mt-auto">
        <a className="btn" href={demo}>Ver demo ↗</a>
        <a className="btn vazado" href={codigo} target="_blank" rel="noreferrer">Ver código</a>
      </div>
    </article>
  );
}
