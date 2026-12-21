# Segurança

## Como o site está protegido

- Site estático: não há servidor próprio, banco de dados, login, painel nem pagamento para invadir.
- Nenhuma senha ou chave no código.
- Nenhum código de terceiros: scripts, letras e imagens saem do próprio site.
- `vercel.json` só permite scripts do próprio site, impede que ele seja aberto dentro de outro site, obriga https e bloqueia câmera, microfone e localização.
- O pedido fica no navegador do cliente e só sai quando ele toca em enviar no WhatsApp. Ao reabrir, preços e nomes são conferidos com `js/dados.js`.

## O que depende de quem cuida das contas

- Ligar a verificação em duas etapas no GitHub, na Vercel e no WhatsApp da pizzaria.
- Dar acesso só a quem precisa e remover quem saiu.
- Nunca colocar senha, chave ou dado de cliente no repositório.
- Conferir o valor no WhatsApp antes de aceitar: o cliente pode editar a mensagem antes de enviar.

## Se algo estranho aparecer

Na Vercel, abra Deployments e use "Instant Rollback" na última versão boa. Depois troque as senhas das contas.
