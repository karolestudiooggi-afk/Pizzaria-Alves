# Pizzaria Alves

Landing page da Pizzaria Alves, delivery de pizza em Aracaju. Site estático: HTML, CSS e JavaScript, sem etapa de build.

## Arquivos

- `index.html`: estrutura e textos da página
- `styles.css`: visual
- `js/dados.js`: WhatsApp, horários, sabores, preços e adicionais
- `js/app.js`: carrossel automático (tempo em `TEMPO`), cenas de rolagem, carrinho e pedido no WhatsApp
- `img/`: logo, pizzas e ingredientes recortados das fotos do Instagram @pizzariaalves_, etapas da massa em ilustração e texturas

## Mudar preço, sabor ou horário

Edite só `js/dados.js`. Cada sabor é uma linha no formato `Nome|ingredientes|preço`. Em `HORAS`, a ordem vai de domingo a sábado, e `null` significa fechado.

## Rodar no computador

    npx serve .

## Publicar na Vercel

Importe o repositório, escolha "Other" em Framework Preset e deixe os campos de build vazios. Cada push na branch `main` atualiza o site.
