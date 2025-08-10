# Nome do Aplicativo

Podcast Manager

# Descrição

um app estilo netflix, aonde possa centralizar diferentes episódios de podcast separados por categoria

# Domínio

Podcasts feitos em vídeo

### Features

- Listar os episódios dos podcasts em sessões de categorias
  - [saude, bodybuilder, mentalidade, humor, ciencia]
- Filtrar episódios por nome de podcast

## Como vou implementar

GET: listar os episódios

### Como vou implementar

Vou retornar em uma api rest o nome do podcast, nome do episódio, imagem de capa, link

```js
[
  {
    podcastName: "flow",
    episode: "ALOK ME CONTOU TUDO QUE DEU ERRADO NO SHOW",
    videoId: "XhQuJI8S55c",
    cover: "https://i.ytimg.com/vi/XhQuJI8S55c/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=XhQuJI8S55c"
    category: ["saude", "bodybuilder"]
  },{
    podcastName: "flow",
    episode: "SEREMOS EXTINTOS PELA INTELIGÊNCIA ARTIFICIAL?",
    videoId: "g-1ZLqvRvrg",
    cover: "https://i.ytimg.com/vi/g-1ZLqvRvrg/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=g-1ZLqvRvrg"
    category: ["mentalidade", "ciencia"]
  },
]
```

GET: retorna lista de episódios baseado em um parâmetro enviado pelo client do nome do podcast
