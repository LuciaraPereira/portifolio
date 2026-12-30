export const irPara = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
};
