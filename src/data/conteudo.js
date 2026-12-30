import p1 from "../assets/p1.webp";
import p2 from "../assets/p2.webp";
import p3 from "../assets/p3.webp";

export const LINKS = {
  github: "https://github.com/LuciaraPereira/",
  linkedin: "https://www.linkedin.com/in/luciarapereira/",
  email: "luciarapereir4@gmail.com",
};

export const MENU = [["inicio", "Início"], ["sobre", "Sobre mim"], ["habilidades", "Habilidades"], ["projetos", "Projetos"], ["experiencia", "Experiência e formação"], ["contato", "Contato"]];
export const TECS = [["🟥","Laravel"],["💚","Vue.js"],["⏩","Inertia.js"],["🔷","PrimeVue"],["🌊","Tailwind CSS"],["☕","Java"],["🐍","Python"],["🐬","MySQL"],["🐘","PostgreSQL"],["🐙","Git & GitHub"]];
export const AREAS = ["Desenvolvimento Full Stack","Banco de Dados","Versionamento (Git)","Testes e Qualidade","Boas Práticas (Clean Code)","Design Responsivo"];

export const PROJETOS = [
  { img: p1, nome: "Anotando", desc: "Desenvolvimento de um sistema de anotações digitais e organização pessoal com design minimalista.", tags: ["JavaScript","LocalStorage","CSS"], demo: "https://anotando.vercel.app/", codigo: "https://github.com/LuciaraPereira/anotando"},
  { img: p2, nome: "Controle Financeiro", desc: "Gerencie suas receitas e despesas com gráficos e relatórios.", tags: ["Laravel","Vue 3","Tailwind"], demo: "#projetos", codigo: LINKS.github },
  { img: p3, nome: "Help Desk", desc: "Sistema de chamados para suporte de TI.", tags: ["Laravel","Inertia","PrimeVue"], demo: "#projetos", codigo: LINKS.github },
];
export const FRASES = ["Engenheira de Software", "Desenvolvedora Full Stack", "Estudante de Sistemas para Internet"];

export const SELOS = ["🎓 Estudante", "💜 Tecnologia", "📊 Análise de Dados", "⭐ Inovação"];

export const FORMACAO = [
  { escola: "FATEC Rubens Lara – Santos/SP", curso: "Tecnologia em Sistemas para Internet • Ago/2024 – Jul/2027" },
  { escola: "ETEC Dra. Ruth Cardoso – São Vicente/SP", curso: "Técnico em Desenvolvimento de Sistemas • Concluído em Jun/2023" },
];
