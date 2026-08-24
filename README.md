# Site — Luccas Raota (Videomaker)

Site institucional em HTML/CSS/JS puro (sem framework, sem build step), inspirado no clima
cinematográfico do site de referência (abdalabrothers.com) e com o conteúdo do seu site atual
no SendPulse como base.

## Estrutura

```
site-luccasraota/
├── index.html
├── assets/
│   ├── css/style.css   → todo o visual (tema escuro, tipografia, layout, responsivo)
│   ├── js/main.js      → menu mobile, header sticky, animações de scroll e tilt
│   └── img/            → pasta vazia, pronta para receber suas fotos/thumbs reais
└── README.md
```

## Como ver localmente

Não precisa instalar nada. Duas opções:

1. Abra `index.html` direto no navegador (duplo clique).
2. Ou, se preferir rodar um servidor local (recomendado para o vídeo de fundo/paths
   funcionarem 100%): com Python instalado, rode `python3 -m http.server 8000` dentro
   da pasta do projeto e acesse `http://localhost:8000`.

## Ordem das seções

Início (hero) → Portfólio → Serviços → Clientes → Sobre → Contato.

## Conteúdo já atualizado

- **Hero**: vídeo de fundo é o seu `site.mp4` (comprimido para web em `assets/video/hero.mp4`,
  2.4MB, sem áudio) com um "color wash" azulado por cima para unificar com o resto da página.
- **Sobre**: foto real (`assets/img/about/about.jpg`).
- **Portfólio**: 4 cards que abrem um **player em popup** (modal) na própria página — não saem
  mais para o YouTube/Vimeo. Clique em qualquer card, o vídeo toca dentro do modal; Esc, clique
  fora ou o X fecham.
  - Institucional → [youtu.be/VUrKGnSEUgk](https://youtu.be/VUrKGnSEUgk)
  - Campanha → [youtu.be/CEyrjSrZOFE](https://youtu.be/CEyrjSrZOFE)
  - Editorial → [vimeo.com/1094214915](https://vimeo.com/1094214915)
  - Aftermovie → [vimeo.com/1024741662](https://vimeo.com/1024741662)

  As miniaturas usam URLs externas do YouTube/Vimeo (`i.ytimg.com` / `i.vimeocdn.com`) — têm
  um `onerror` que troca por um ícone caso não carreguem. Funcionam normalmente ao abrir
  `index.html` no navegador ou depois de publicado; só não carregam (e caem no ícone) dentro
  do preview restrito do Artifact, por causa da política de segurança dessa página de preview.
- **Clientes**: nova seção com um carrossel infinito (marquee) mostrando as empresas que já
  confiaram no seu trabalho — ZERO, PROPARTS, Specialized, Engenharia do Corpo, Jean Baú,
  Redfoot, CNA, SMR e Peak. Em vez de puxar as imagens dos logos (que estavam hospedadas no
  seu link antigo do SendPulse e podem sumir se você cancelar aquele plano), usei os nomes em
  wordmark — sem depender de nenhum link externo, funciona em qualquer lugar. Se você tiver os
  arquivos de logo em alta qualidade, me manda que eu troco por imagens de verdade.
  *Obs.: no seu código original também tinha entradas "R", "H" e "Logo Principal" — deixei de
  fora porque não dava pra saber a que empresa correspondem sem a imagem; me diga os nomes que
  eu adiciono.*

## O que ainda vale ajustar

- **Fonte de destaque**: usa Bebas Neue (Google Fonts) — troque em `style.css` (`--display`)
  se quiser outra fonte de exibição.
- **WhatsApp/Instagram/LinkedIn**: já usando seus links reais (extraídos do site atual).
- **Paleta**: cores de fundo agora mesclam um azul cinematográfico (tirado da cena do evento
  no vídeo) com o preto/dourado original — ajuste `--accent-blue` em `style.css` se quiser
  mais ou menos intensidade.

## Animações

As animações de entrada por scroll (fade + subida) e o tilt 3D ao passar o mouse no
portfólio foram inspiradas na sua biblioteca `anmt` (React), mas reimplementadas em
JavaScript puro com `IntersectionObserver` — mesmo efeito visual, sem dependências e
sem precisar de build (Next.js/React).

## Publicar

Como é HTML/CSS/JS estático, pode subir em qualquer lugar: Vercel, Netlify, GitHub Pages,
Cloudflare Pages, ou até um hosting compartilhado comum — basta enviar a pasta inteira.
