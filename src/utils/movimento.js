export const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Inclina o cartão acompanhando o mouse
export const inclinar = (e) => {
  if (semMovimento()) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(600px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
};
export const soltar = (e) => (e.currentTarget.style.transform = "");
