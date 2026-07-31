# Site pessoal — Alan Profeta

Portfólio acadêmico, bilíngue (PT/EN), em HTML/CSS/JS puro — sem build, sem
framework. O que está neste repositório é exatamente o que o navegador
serve.

**Site:** [alanprofeta.github.io](https://alanprofeta.github.io)

---

## Ideia

Um portfólio de pesquisa e projetos organizado por **linha de pesquisa**,
não por linha do tempo — cada área (sobrevivência e riscos competitivos,
finanças quantitativas, robótica probabilística) tem sua própria cor,
usada de forma consistente em todas as seções do site. A cor funciona como
informação para se localizar: ela marca a que linha um item pertence,
esteja ele em "Atualizações", em "Projetos" ou em "Escrita".

Áreas ainda sendo exploradas — sem projeto formal, apenas testadas —
aparecem numa camada intermediária, visualmente neutra, entre "interesse"
e "linha de pesquisa completa". Uma área nasce do interesse simples e se virar
projeto de verdade, ganha cor própria posteriormente.

O site é bilíngue de propósito — nenhuma seção existe só em português.

---

## Estrutura

```
site/
├── index.html          Início — hero, links e atualizações recentes
├── pesquisa.html       Linhas de pesquisa
├── publicacoes.html    Publicações & preprints
├── projetos.html       Projetos, com writeup e limitações
├── escrita.html        Notas técnicas e textos
├── ensino.html         Materiais e atividades de ensino
├── assets/
│   ├── style.css       Todo o visual do site
│   └── main.js         Alternância de tema e idioma
```

Cada página é um HTML independente. O visual e o comportamento de tema/idioma ficam centralizados
em `assets/`, então todas as páginas permanecem consistentes entre si.

---

## Design

- Tipografia serifada, paleta de tons neutros, hairlines finas no lugar de
  sombras — um registro visual próximo ao de páginas acadêmicas
  tradicionais, sem elementos decorativos.
- Um seletor permite alternar entre PT/EN em qualquer página.
- Notas técnicas com conteúdo matemático usam KaTeX para renderizar
  fórmulas; algumas notas incluem uma pequena visualização interativa
  feita em JavaScript puro.

---

## Stack

HTML, CSS e JavaScript sem framework. Hospedado como site estático via
GitHub Pages.
