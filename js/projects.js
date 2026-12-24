/* =====================================================================
   ARQUIVO DE TEMPLATE DO SITE
   Edite aqui seu resumo pessoal e a lista de sites desenvolvidos.
   Para adicionar um novo site, basta copiar um objeto de PROJECTS,
   colar no topo da lista e preencher os campos.
   ===================================================================== */

const SITE_PROFILE = {
  brand: "Alan Telles",
  name: "Alan Telles",
  eyebrow: "Portfólio",
  headline: "Sistemas para a vida real.",
  bio: "Um resumo rápido sobre mim e a coleção de sistemas que desenvolvi e mantenho. Clique em qualquer projeto abaixo para ver mais detalhes.",
  footerNote: "© 2026 · Feito com HTML, CSS e JS.",
  links: [
    { label: "GitHub ↗", url: "https://github.com/alantelles" },
    { label: "LinkedIn ↗", url: "https://linkedin.com/in/alantelles" },
  ]
};

/*
  TEMPLATE DE PROJETO (copie e cole dentro de PROJECTS):
  Salve as imagens do projeto em: images/<id>/

  {
    id: "identificador-unico", // também é o nome da pasta em images/
    title: "Nome do Site",
    year: "2026",
    status: "No ar", // Ex: "No ar", "Em desenvolvimento", "Arquivado" (opcional)
    tagline: "Resumo curto em uma frase para aparecer no card.",
    description: "Descrição mais completa que aparece ao clicar no card.",
    role: "Design e desenvolvimento", // opcional
    image: "capa.png", // apenas o nome do arquivo dentro de images/<id>/ (ou "" para capa automática)
    // Galeria opcional no modal: aceita imagens, vídeos locais (.mp4/.webm/.ogg/.mov) ou links do YouTube
    gallery: [
      {
        src: "tela-1.png", // apenas o nome do arquivo dentro de images/<id>/
        caption: "Descrição da primeira imagem (ex: tela inicial)."
      },
      {
        src: "demo.mp4", // vídeo local dentro de images/<id>/
        poster: "tela-1.png", // capa opcional do vídeo antes de dar play
        caption: "Demonstração em vídeo do funcionamento."
      },
      {
        src: "https://youtu.be/SEU_ID", // ou link do YouTube
        caption: "Vídeo de apresentação no YouTube."
      }
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://seusite.com.br", // opcional
    repo: "https://github.com/seu-usuario/repo" // opcional
  }
*/

const PROJECTS = [
  {
    id: "vamp",
    title: "Vamp - Virtual Arranger Multitrack Player",
    year: "2026",
    status: "No ar",
    tagline: "Player multitrack com função de arranjador virtual.",
    description:
      "Aplicativo web para tocar e organizar faixas de áudio em tempo real. Permite controlar volume, panorâmica e efeitos de cada faixa. Pode ter a  execução de trechos do arranjo controlada pela tela, com sincronia musical de execução fazendo a função de um teclado arranjador. Visual e operação otimizada para mobile. PWA: Pode ser instalado como um aplicativo.",
    role: "Música e performance ao vivo",
    image: "logo.png",
    gallery: [
      {
        src: "mixer.png",
        caption: "Visão geral do mixer multitrack com controles de volume e faixa em tempo real."
      },
      {
        src: "rodando.mp4",
        poster: "mixer.png",
        caption: "Demonstração em vídeo do funcionamento do player multitrack."
      },
      {
        src: "editor-projetos.png",
        caption: "Editor de projetos para organizar as faixas e estruturar o arranjo."
      },
      {
        src: "adapatativo.png",
        caption: "Interface adaptativa ajustando os controles a diferentes tamanhos de tela."
      },
      {
        src: "mixer-mobile.png",
        caption: "Versão mobile do mixer para ajustes rápidos direto pelo celular."
      },
      {
        src: "pads-control-mobile.png",
        caption: "Controle de pads no mobile para disparar trechos do arranjo durante a execução."
      }
    ],
    tags: ["Angular", "Tone.js", "PWA", "Música", "Live"],
    url: "https://alantelles.github.io/multichannel-player/#/",
    repo: "https://github.com/alantelles/multichannel-player"
  }
];
