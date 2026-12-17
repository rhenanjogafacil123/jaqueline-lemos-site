# Publicação — Mulheres em Ação

O site é estático. Pode ser hospedado em um serviço de arquivos estáticos sem build e sem banco de dados.

1. Validar as ofertas e os dados institucionais com a responsável.
2. Revisar o uso do retrato fornecido e manter a distinção entre imagem ilustrativa e registro real.
3. Configurar domínio, HTTPS e pasta de publicação em ambiente autorizado.
4. Publicar `index.html`, `styles.css`, `mea-theme.css`, `app.js`, `site-data.js` e a pasta `assets`.
5. Revisar a página de transparência segundo o funcionamento efetivo da hospedagem e qualquer integração adicionada.
6. Remover `noindex, nofollow` somente quando a publicação final for autorizada.
7. Testar os links e o navegador interno do Instagram em aparelhos reais antes de divulgar.

As rotas usam hash, portanto não exigem regras de rewrite. `server.mjs` é um servidor de desenvolvimento; não deve ser tratado como servidor de produção.

Não foram feitas mudanças em domínio, DNS, VPS, GitHub ou hospedagem nesta entrega.
