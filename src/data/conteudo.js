import p1 from "../assets/anotandoCard.jpeg";
import p2 from "../assets/anotandoCard.jpeg";
import p3 from "../assets/Folha.jpeg";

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
  { img: p2, nome: "Anotando v2", desc: "Otimização do projeto Anotando para frontend com React e Backend com Java Spring Boot.", tags: ["Java","Reactjs","Spring Boot"], demo: "https://github.com/LuciaraPereira/Anotando_v2", codigo: "https://github.com/LuciaraPereira/Anotando_v2" },
  { img: p3, nome: "Folha", desc: "Folha é um sistema web de gestão de bibliotecas que centraliza o cadastro de acervo e usuários (livros, autores, categorias, editoras e leitores) e o controle de circulação (empréstimos, devoluções e renovações).", tags: ["Java","Spring Boot","JavaScript"], demo: "https://folha-8ygy.onrender.com/", codigo: "https://github.com/LuciaraPereira/Folha" },
];
export const FRASES = ["Engenheira de Software", "Desenvolvedora Full Stack", "Estudante de Sistemas para Internet"];

export const SELOS = ["🎓 Estudante", "💜 Tecnologia", "📊 Análise de Dados", "⭐ Inovação"];

export const FORMACAO = [
  { escola: "FATEC Rubens Lara – Santos/SP", curso: "Tecnologia em Sistemas para Internet • Ago/2024 – Jul/2027" },
  { escola: "ETEC Dra. Ruth Cardoso – São Vicente/SP", curso: "Técnico em Desenvolvimento de Sistemas • Concluído em Jun/2023" },
];
