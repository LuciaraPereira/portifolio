import { useEffect } from "react";

// Anima as seções quando entram na tela
export default function useRevelar() {
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("visivel")), { threshold: 0.12 });
    document.querySelectorAll(".surge").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}
