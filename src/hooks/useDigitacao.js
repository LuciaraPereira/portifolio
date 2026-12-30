import { useEffect, useState } from "react";
import { FRASES } from "../data/conteudo";
import { semMovimento } from "../utils/movimento";

export default function useDigitacao() {
  const [texto, setTexto] = useState(semMovimento() ? FRASES[0] : "");
  useEffect(() => {
    if (semMovimento()) return;
    let f = 0, n = 0, dir = 1, t;
    const passo = () => {
      n += dir;
      setTexto(FRASES[f].slice(0, n));
      let espera = dir > 0 ? 75 : 35;
      if (n === FRASES[f].length) { dir = -1; espera = 1800; }
      else if (n === 0) { dir = 1; f = (f + 1) % FRASES.length; }
      t = setTimeout(passo, espera);
    };
    passo();
    return () => clearTimeout(t);
  }, []);
  return texto;
}
