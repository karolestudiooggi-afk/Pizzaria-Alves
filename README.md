# Pizzaria Alves

Landing page da Pizzaria Alves, delivery de pizza em Aracaju. Site estático: HTML, CSS e JavaScript, sem etapa de build.

## Arquivos

- `index.html`: estrutura e textos da página
- `styles.css`: visual
- `js/dados.js`: WhatsApp, horários, sabores, preços e adicionais
- `js/app.js`: carrossel automático (tempo em `TEMPO`), cenas de rolagem, carrinho e pedido no WhatsApp
- `fontes/`: letras do site, guardadas aqui para não depender do Google (licenças livres: SIL OFL 1.1 e Apache 2.0)
- `vercel.json`: regras de segurança e de cache da Vercel
- `capa-alves.jpg`: imagem que aparece ao compartilhar o link
- `img/`: logo, pizzas e ingredientes recortados das fotos do Instagram @pizzariaalves_, etapas da massa em ilustração e texturas

## Mudar preço, sabor ou horário

Edite só `js/dados.js`. Cada sabor é uma linha no formato `Nome|ingredientes|preço`. Em `HORAS`, a ordem vai de domingo a sábado, e `null` significa fechado.

## Rodar no computador

    npx serve .

## Publicar na Vercel

Importe o repositório, escolha "Other" em Framework Preset e deixe os campos de build vazios. Cada push na branch `main` atualiza o site.

## Passar o site para outra pessoa

1. No GitHub, em Settings > General > Danger Zone, use "Transfer ownership" para passar o repositório, ou adicione a pessoa em Settings > Collaborators.
2. Na Vercel, a pessoa importa o repositório na conta dela. Não há variável nem senha para configurar.
3. Para usar domínio próprio, adicione em Settings > Domains do projeto na Vercel e troque `https://pizzaria-alves.vercel.app/` pelo endereço novo no início do `index.html` (é o que faz a capa aparecer no WhatsApp).
4. Troque WhatsApp, horários e preços em `js/dados.js`, se preciso.

Leia também `SEGURANCA.md`.
