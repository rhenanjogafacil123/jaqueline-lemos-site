# Mulheres em Ação — site, versão 2

## Projeto publicado

- **Site:** https://mulheres-em-acao.vercel.app
- **Repositório privado:** https://github.com/rhenanjogafacil123/mulheres-em-acao
- **Conta GitHub:** `rhenanjogafacil123` (Rhenan). Jaqueline Lemos e Mulheres em Ação designam este mesmo projeto.
- **Vercel:** projeto `mulheres-em-acao`, equipe `RHENAN` (`rhenan1`).
- **Branch de produção:** `main`, vinculada ao projeto da Vercel.
- Primeiro deploy de produção confirmado como `READY` em 11/11/2026, a partir do commit `9542cf2fd8603486794e96a4eec4d3d5b680bd8d`.
- Produção acessível publicamente; prévias protegidas por autenticação da Vercel.

Não utilizar a conta `victorrolin` para este projeto. Consulte `AGENTS.md` antes de alterações.

## O que mudou

A marca principal agora é Mulheres em Ação. Jaqueline Lemos aparece como fundadora e psicanalista na área de profissionais, não como foco da hero. A cena ilustrativa de mulheres abraçadas e sorrindo foi extraída do visual aprovado pelo cliente, sem o selo da fundadora.

A hero é implementada em HTML/CSS e contém links reais. Não é uma captura de tela usada como página.

- **Mobile (até 760 px):** marca compacta, título curto, imagem central e seis atalhos em uma grade de três colunas e duas linhas.
- **Desktop:** texto à esquerda, cena coletiva à direita, menu completo e seis atalhos horizontais.
- Entre 761 e 1023 px, o layout é intermediário, com menu recolhido.
- Os textos, ícones e botões continuam selecionáveis, acessíveis e navegáveis por teclado.
- No início mobile, a navegação inferior foi retirada para não competir com os seis atalhos. Ela permanece nas páginas internas.

## Desenvolvimento e build

Não há dependências para instalar. Abra `index.html` no navegador, mantendo os arquivos e a pasta `assets` juntos, ou execute:

```sh
npm run dev
```

Endereço local padrão: `http://127.0.0.1:3000`. A porta pode ser alterada pela variável `PORT`.

```sh
npm run check
npm run build
```

O build gera `dist/` somente com HTML, CSS, JavaScript público e imagens. Documentação, configurações, `AGENTS.md` e arquivos internos não são publicados. `vercel.json` configura o build, a saída estática e cabeçalhos básicos.

O arquivo separado `Site_Mulheres_em_Acao.html`, entregue anteriormente pelo Drive, é a versão autocontida. O código organizado neste repositório é a base para manutenção e publicação.

## Rotas

- `#/` — página inicial
- `#/projeto` — o projeto
- `#/profissionais` — equipe
- `#/profissionais/jaqueline-lemos` — perfil da fundadora
- `#/formacoes` — formações
- `#/formacoes/psicanalise-clinica`
- `#/formacoes/neurociencia`
- `#/acolhimento` — proposta de acolhimento
- `#/produtos` — catálogo e filtros
- `#/experiencias` — iniciativas, álbuns e agenda
- `#/contato` — direcionamento ao WhatsApp
- `#/privacidade` — funcionamento desta versão

Os links antigos `#/cursos`, `#/cursos/<slug>` e `#/sobre` continuam funcionando.

## Conteúdo e manutenção

Os dados editáveis ficam em `site-data.js`. As funções de página estão em `app.js`. `styles.css` preserva a base de componentes; `mea-theme.css` contém a identidade e as composições responsivas.

O array `professionals` aceita novos perfis reais. Há somente o perfil fornecido da Jaqueline; não foram inventados profissionais, credenciais ou depoimentos. Títulos adicionais e registros profissionais precisam de verificação.

O catálogo físico/digital, os álbuns de atividades realizadas e a agenda continuam vazios até a inclusão de dados confirmados. Os recursos de filtro, detalhes de produto, galeria e agenda estão implementados.

O WhatsApp é `5521981221802`. O site prepara mensagens para revisão e envio pelo visitante. Não há envio automático.

## Imagens

A cena da hero é ilustrativa, gerada por IA e recortada do mockup aprovado. Ela NÃO documenta participantes ou experiências reais. A indicação aparece junto à imagem, no rodapé e na página de transparência. O retrato de Jaqueline veio do material fornecido pelo cliente. Uma fotografia original maior pode melhorar sua nitidez.

Os arquivos `comunidade-mobile.webp` e `comunidade-desktop.webp` têm seleções responsivas via `<picture>`; o texto não faz parte das imagens. Os quatro arquivos de imagem foram importados sem alteração de bytes.

## Validação e procedência

O relatório da revisão anterior registra 175 verificações locais automatizadas no Chromium, incluindo dez larguras de 320 a 1440 px e catorze rotas. Consulte `docs/qa-report.json` e `docs/QA.md`. São testes em dimensões simuladas, não em aparelhos físicos.

Na importação ao GitHub, o pacote original foi verificado por SHA-256 e todos os 16 arquivos foram preservados. O manifesto está em `docs/source-manifest.json`. A automação temporária de importação foi removida após concluir a transferência. A validação de sintaxe é repetida no build da Vercel.

Nenhuma mensagem foi enviada pelo WhatsApp nos testes.

## Limites desta versão

O site está hospedado na Vercel; a VPS não foi alterada. O domínio próprio ainda não foi configurado. A diretiva `noindex, nofollow` permanece enquanto o conteúdo comercial e institucional é revisado.

Não inclui checkout, login, painel administrativo, banco de dados ou gestão de estoque. Nenhuma venda, inscrição ou coleta foi simulada como operação real. Validar preços, datas, certificados, fotos autorizadas e demais informações antes de preencher ou anunciar ofertas.
