# Pasta de imagens e vídeos

Organize os arquivos criando uma subpasta com o **mesmo `id` do projeto** definido em `../js/projects.js`:

```text
images/
└── vamp/
    ├── mixer.png
    └── demo.mp4
```

Depois, em `../js/projects.js`, basta informar **apenas o nome do arquivo** em `image` e em `gallery`. O `gallery` aceita fotos, vídeos locais (`.mp4`, `.webm`, `.ogg`, `.mov`) e links do YouTube:

```js
{
  id: "vamp",
  image: "mixer.png",
  gallery: [
    { src: "mixer.png", caption: "Descrição da primeira imagem." },
    { src: "demo.mp4", poster: "mixer.png", caption: "Demonstração em vídeo." },
    { src: "https://youtu.be/SEU_ID", caption: "Vídeo no YouTube." }
  ]
}
```
