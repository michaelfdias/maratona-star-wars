# Maratona Star Wars

Filmes e temporadas integrados, com tema Star Wars, progresso local, avaliações, datas e backups.

Esta versão inclui 16 filmes/especiais e 26 temporadas de 11 séries narrativas. É uma seleção inicial; antologias, infantis e Legends televisivos não têm cobertura completa. Veja a página Ordem recomendada para os limites.

Filtros Filmes / Séries / Tudo; ordenações recomendada, cronológica aproximada por temporadas inteiras e lançamento. Continuar maratona revela o primeiro item pendente. Contadores separados por tipo; porcentagem geral mede itens, não horas.

As chaves localStorage e IDs dos filmes foram preservados. Backups Star Wars anteriores continuam aceitos. Novos IDs de temporadas não alteram marcações de filmes.

Execução: sirva a pasta pai por HTTP e abra `/maratona-star-wars/`. Sem build ou dependências de produção.

Validação: `node tests/catalog.test.cjs`; `node tests/browser.cjs` requer Chromium, Playwright e servidor local na porta 3000.

Versão anterior para reversão: `92d96b2`. A auditoria original em docs/AUDITORIA.md descreve apenas os 16 filmes/especiais, não certifica as séries acrescentadas.
