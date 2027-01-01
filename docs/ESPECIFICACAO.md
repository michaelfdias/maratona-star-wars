# Especificação — Maratona Star Wars

## Origem e arquitetura

Cópia dos nove arquivos versionados da Maratona Marvel, commit `4481e2203a473ec2e99057e81b31b98959214a1b`, adaptada ao repositório Star Wars. A origem permanece intacta. HTML/CSS/JavaScript estáticos, sem build ou backend. `index.html` concentra dataset, sinopses e interação; páginas `sobre`, `ordem-recomendada` e `privacidade` usam `shared-footer.css`, `oled-theme.css` e `back-to-top.js`.

## Contratos

- 16 IDs estáveis, 16 sinopses, cinco seções. `saga` = 9, `recommended` = 4, `optional` = 3.
- Filtros: Saga 9; Saga + cinema 13; Todos 16. Busca por título PT/EN, título alternativo (`alt`) ou ano, sem distinção de acentos, maiúsculas ou pontuação, combinada com o filtro.
- Ordem principal: longas de cinema por data de lançamento, divididos em quatro seções; TV histórica opcional ao final, também por lançamento. Alternativa por década, com a TV intercalada; não há cronologia interna. Novos filmes entram após o último lançamento.
- Estado por ID: visto, data e avaliação de 1 a 5. Seções recolhidas, filtros, busca e preferências persistidos.
- Aparência Claro/Escuro/OLED compartilhada entre quatro páginas; modo minimalista, barra flutuante e voltar ao topo preservados.
- LocalStorage próprio: `star-wars-watchlist-v1` / `star-wars-display-v1`; evento `star-wars-display-updated`.
- Backup JSON version 2, `catalog: "star-wars"`, progress e preferences. Importação exige identificador do catálogo antes de pedir substituição; IDs desconhecidos são ignorados.
- Links internos sob `/maratona-star-wars/`; WhatsApp compartilha esta maratona. Títulos abrem pesquisa externa.
- Sem analytics: token da origem removido de todas as páginas, política atualizada.

## Escopo temporal e editorial

Referência: 31/12/2026. Treze longas de cinema lançados e três extras históricos de televisão. Holiday Special é identificado como especial de variedades; não é contado como longa cinematográfico. Ewoks/TV histórica ficam separados do cânone atual. Starfighter tem estreia anunciada para 2027 e está fora dos contadores. Séries, LEGO, curtas, documentários e remontagens ficam fora; versões e relançamentos não duplicam entradas. Ver fontes e limitações na [auditoria](AUDITORIA.md).

## Catálogo estável

| ID | Título | Ano | Grupo |
| --- | --- | --- | --- |
| a-new-hope-1977 | Star Wars: Episódio IV — Uma Nova Esperança | 1977 | saga |
| empire-strikes-back-1980 | Star Wars: Episódio V — O Império Contra-Ataca | 1980 | saga |
| return-of-the-jedi-1983 | Star Wars: Episódio VI — O Retorno de Jedi | 1983 | saga |
| phantom-menace-1999 | Star Wars: Episódio I — A Ameaça Fantasma | 1999 | saga |
| attack-of-the-clones-2002 | Star Wars: Episódio II — Ataque dos Clones | 2002 | saga |
| revenge-of-the-sith-2005 | Star Wars: Episódio III — A Vingança dos Sith | 2005 | saga |
| force-awakens-2015 | Star Wars: Episódio VII — O Despertar da Força | 2015 | saga |
| last-jedi-2017 | Star Wars: Episódio VIII — Os Últimos Jedi | 2017 | saga |
| rise-of-skywalker-2019 | Star Wars: Episódio IX — A Ascensão Skywalker | 2019 | saga |
| clone-wars-2008 | Star Wars: A Guerra dos Clones | 2008 | recommended |
| rogue-one-2016 | Rogue One: Uma História Star Wars | 2016 | recommended |
| solo-2018 | Han Solo: Uma História Star Wars | 2018 | recommended |
| mandalorian-and-grogu-2026 | Star Wars: O Mandaloriano e Grogu | 2026 | recommended |
| holiday-special-1978 | The Star Wars Holiday Special | 1978 | optional |
| caravan-of-courage-1984 | Caravana da Coragem: Uma Aventura Ewok | 1984 | optional |
| battle-for-endor-1985 | Ewoks: A Batalha de Endor | 1985 | optional |

## Manutenção e validação

Ao incorporar um lançamento, verificar a fonte oficial, adicionar ID estável e sinopse, atualizar contagens na documentação e os testes de cobertura. Não incluir projetos anunciados como lançados. O relatório independente registra a fonte e a data da verificação; não implica auditoria de todo material audiovisual de Star Wars.

Executar `node --test tests/catalog.test.cjs` para validar conjuntos esperados, sinopses, grupos, metadados, scripts e rotas. Executar `node tests/browser.cjs` com servidor local e Playwright para verificar filtros, busca, progresso, isolamento, preferências, backup, páginas e layouts móvel/desktop. Não há build de produção.

## Identidade visual Star Wars

`star-wars-theme.css` é carregado após os estilos legados nas quatro páginas: preto espacial, amarelo, estrelas estáticas em CSS e título contornado com fallback acessível. Escuro é o padrão sem preferências salvas; Claro e OLED preservados, inclusive migração da preferência legada. OLED mantém fundo preto absoluto. Nenhuma fonte, imagem ou trilha externa é carregada.
