/* =====================================================================
   ARQUIVO DE TEMPLATE DO SITE
   Edite aqui seu resumo pessoal e a lista de sites desenvolvidos.
   Para adicionar um novo site, basta copiar um objeto de PROJECTS,
   colar no topo da lista e preencher os campos.
   ===================================================================== */

const SITE_PROFILE = {
  brand: "alan.dev",
  name: "Alan Telles",
  eyebrow: "Portfólio & Arquivo",
  headline: "Sites feitos com foco em simplicidade e boa leitura.",
  bio: "Um resumo rápido sobre mim e a coleção de páginas que desenvolvi e mantenho no ar. Clique em qualquer projeto abaixo para ver mais detalhes.",
  footerNote: "© 2026 · Feito com HTML, CSS e JS puro.",
  links: [
    { label: "GitHub ↗", url: "https://github.com/seu-usuario" },
    { label: "LinkedIn ↗", url: "https://linkedin.com/in/seu-usuario" },
    { label: "Email ↗", url: "mailto:seu-email@exemplo.com" }
  ]
};

/*
  TEMPLATE DE PROJETO (copie e cole dentro de PROJECTS):

  {
    id: "identificador-unico",
    title: "Nome do Site",
    year: "2026",
    status: "No ar", // Ex: "No ar", "Em desenvolvimento", "Arquivado" (opcional)
    tagline: "Resumo curto em uma frase para aparecer no card.",
    description: "Descrição mais completa que aparece ao clicar no card.",
    role: "Design e desenvolvimento", // opcional
    image: "images/meu-site.png", // capa do card (deixe "" para usar a capa automática em verde)
    // Galeria opcional no modal: cada imagem pode ter uma descrição própria
    gallery: [
      {
        src: "images/meu-site-1.png",
        caption: "Descrição da primeira imagem (ex: tela inicial)."
      },
      {
        src: "images/meu-site-2.png",
        caption: "Descrição da segunda imagem (ex: detalhe de uma seção)."
      }
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://seusite.com.br", // opcional
    repo: "https://github.com/seu-usuario/repo" // opcional
  }
*/

const PROJECTS = [
  {
    id: "caderno-de-rotas",
    title: "Caderno de Rotas",
    year: "2026",
    status: "No ar",
    tagline: "Guia leve de trilhas e paradas de café no interior.",
    description:
      "Mapa interativo pensado para explorar cidades pequenas a pé, com anotações manuais, tempo estimado e dicas honestas de parada. Substitua este exemplo pelos dados reais do seu primeiro site.",
    role: "Design e desenvolvimento",
    image: "images/teste-1.svg",
    gallery: [
      {
        src: "images/teste-1.svg",
        caption: "Primeira imagem de teste: visão geral da página inicial e destaque do projeto."
      },
      {
        src: "images/teste-2.svg",
        caption: "Segunda imagem de teste: área de listagem com filtros e leitura limpa."
      },
      {
        src: "images/teste-3.svg",
        caption: "Terceira imagem de teste: adaptação do layout para telas menores."
      }
    ],
    tags: ["Astro", "Tailwind", "Mapa"],
    url: "https://exemplo.com",
    repo: "https://github.com/seu-usuario/caderno-de-rotas"
  },
  {
    id: "pausa-timer",
    title: "Pausa Timer",
    year: "2025",
    status: "No ar",
    tagline: "Timer de foco silencioso com histórico diário local.",
    description:
      "Aplicação web sem login nem distrações. Salva os ciclos direto no navegador com visual calmo para sessões longas de estudo ou trabalho. Substitua este bloco quando adicionar seus projetos.",
    role: "Projeto pessoal",
    image: "",
    tags: ["React", "TypeScript"],
    url: "https://exemplo.com",
    repo: ""
  },
  {
    id: "acervo-vinyl",
    title: "Acervo Vinyl",
    year: "2025",
    status: "Arquivado",
    tagline: "Estante digital de discos favoritos e resenhas curtas.",
    description:
      "Catálogo inspirado em fichas de loja de música. Permite filtrar por década, humor e estilo usando apenas um arquivo simples de dados. Exemplo pronto para você editar.",
    role: "Design e código",
    image: "",
    tags: ["HTML/CSS", "JavaScript"],
    url: "",
    repo: "https://github.com/seu-usuario/acervo-vinyl"
  }
];
