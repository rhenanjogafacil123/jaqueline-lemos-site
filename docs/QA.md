# Validação — versão 2.0.0

Data de referência: 10/11/2026.

175 verificações automatizadas executadas; 175 aprovadas, nenhuma falha registrada e nenhum erro JavaScript observado. O resultado completo está em `qa-report.json`.

## Cobertura

- Layout em 320, 360, 390, 430, 600, 760, 768, 1024, 1280 e 1440 px.
- Quatorze rotas: início, formações e dois detalhes, projeto, profissionais, perfil da fundadora, acolhimento, produtos, experiências e duas iniciativas, contato e transparência.
- Ausência de transbordamento horizontal nas combinações testadas; um H1 por rota; imagens carregadas.
- Hero mobile em coluna, atalhos em grade 3 × 2, seleção de imagem mobile e encaixe em viewport de 390 × 844 px.
- Hero desktop em duas colunas e atalhos em seis colunas.
- Menu mobile: abrir, Escape, navegação e fechamento.
- Aliases de rotas da versão anterior.
- Filtros de produtos; abas de iniciativas, registros e próximas atividades.
- Endereço WhatsApp correto e mensagem composta com assunto e texto opcional. Não foi efetuado envio.
- Perfis publicados: Jaqueline como psicanalista e fundadora, sem título de psicóloga.
- Teste de produto e galeria com dados sintéticos somente em memória. Esses dados não integram o arquivo entregue.

## Limitações da verificação

Chromium headless com dimensões simuladas e movimento reduzido. O HTML autocontido foi carregado em memória; o acesso HTTP local foi bloqueado pelas regras do navegador do ambiente. Não foram testados aparelhos físicos, Safari/iOS, a disponibilidade dos serviços externos, pagamentos ou um servidor de produção. Não é uma certificação de acessibilidade nem auditoria completa de desempenho.
