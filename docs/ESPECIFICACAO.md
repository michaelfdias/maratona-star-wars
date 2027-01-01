# Especificação da jornada integrada

16 filmes/especiais preservados, 26 temporadas de 11 séries. IDs antigos, chaves de armazenamento e identificação do backup mantidos. kind=film/season, chrono=posição editorial aproximada, episodes=quantidade da temporada. O array sections determina a recomendação; cronologia e lançamento usam chrono e year, com sequence como desempate.

Filmes é o filtro inicial. Preferências antigas saga/recommended migram para filmes; all permanece tudo. chronological legado é migrado para order=release. Novas opções: recommended, timeline, release. Backup importa ambas as gerações.

Continuar ignora a busca, respeita filtro e ordem, expande seções, posiciona e foca o próximo pendente. Progresso por tipo é calculado sobre o filtro sem busca; contador geral é da lista visível e mede itens, não tempo. Conclusão considera o filtro ativo.

A cronologia mantém temporadas inteiras: não é exata por episódio e contém sobreposições declaradas. Escopo inicial exclui antologias, infantis e Legends televisivos. Consulte a página Ordem recomendada. Auditoria anterior só cobre os filmes.

Reversão: commit anterior 92d96b2; reverter o commit da jornada preserva os dados salvos, embora temporadas deixem de aparecer.
