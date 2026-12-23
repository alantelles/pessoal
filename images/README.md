# Pasta de imagens

Organize as imagens criando uma subpasta com o **mesmo `id` do projeto** definido em `../js/projects.js`:

```text
images/
└── caderno-de-rotas/
    ├── teste-1.svg
    ├── teste-2.svg
    └── teste-3.svg
```

Depois, em `../js/projects.js`, basta informar **apenas o nome do arquivo** em `image` e em `gallery`:

```js
{
  id: "caderno-de-rotas",
  image: "teste-1.svg",
  gallery: [
    { src: "teste-1.svg", caption: "Descrição da primeira imagem." }
  ]
}
```
