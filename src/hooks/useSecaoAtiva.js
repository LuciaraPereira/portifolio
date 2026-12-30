import { useEffect, useState } from "react";
import { MENU } from "../data/conteudo";

export default function useSecaoAtiva() {
  const [ativo, setAtivo] = useState("inicio");
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAtivo(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    MENU.forEach(([id]) => obs.observe(document.getElementById(id)));
    return () => obs.disconnect();
  }, []);
  return ativo;
}
