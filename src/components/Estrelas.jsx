export default function Estrelas() {
  return Array.from({ length: 72 }, (_, i) => (
    <span key={i} className="estrela" style={{ left: (i * 37) % 97 + "%", top: (i * 53) % 99 + "%", animationDelay: (i % 7) * 0.4 + "s", fontSize: 7 + ((i * 13) % 11) + "px", opacity: 0.35 + ((i * 17) % 60) / 100 }}>✦</span>
  ));
}
