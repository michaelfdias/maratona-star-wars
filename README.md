# Maratona Star Wars

Guia interativo estático, derivado de `michaelfdias/maratona-marvel` no commit `4481e2203a473ec2e99057e81b31b98959214a1b`. Preserva progresso, sinopses, avaliações, datas, busca, temas, modo minimalista e backup JSON.

## Catálogo

**16 títulos em 5 seções**, verificados em 31/12/2026:

- **Saga:** 9 episódios Skywalker.
- **Saga + cinema:** 13 longas (inclui The Clone Wars, Rogue One, Solo e The Mandalorian and Grogu).
- **Todos:** 16 títulos, acrescentando os dois telefilmes dos Ewoks e The Star Wars Holiday Special (especial de TV).

Starfighter (2027) é documentado como futuro, fora do contador. Séries, curtas, documentários, montagens, atrações de parques e especiais LEGO não fazem parte deste recorte. Reedições não geram novos itens.

Veja a [auditoria independente](docs/AUDITORIA.md) para a lista de referência, fontes, exclusões e limites; e a [especificação](docs/ESPECIFICACAO.md) para manutenção.

A lista principal segue a **ordem de lançamento** dos 13 longas; os três extras de TV ficam ao final. A opção “Organizar por década” intercala os extras pela data.

## Executar

Sem dependências de produção ou etapa de build. Na pasta pai do repositório:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Abra `http://localhost:3000/maratona-star-wars/`. Os caminhos usam o prefixo `/maratona-star-wars/`, adequado ao GitHub Pages deste repositório. A URL de destino é `https://michaelfdias.com.br/maratona-star-wars/`; a publicação não é realizada pelo código.

## Identidade visual

Tema espacial com capa estrelada, tipografia de abertura e acentos amarelos. Escuro é o padrão para novos visitantes; preferências já salvas são respeitadas. Claro e OLED permanecem disponíveis. `star-wars-theme.css` centraliza a identidade das quatro páginas, sem imagens externas ou animações.

## Dados e privacidade

Progresso e preferências ficam nas chaves próprias `star-wars-watchlist-v1` e `star-wars-display-v1`, isoladas da maratona Marvel no mesmo domínio. Backups têm `catalog: "star-wars"`; arquivos de outra maratona são rejeitados antes da substituição do progresso. Sem analytics nesta cópia: o token do site original foi removido.

## Verificação

```sh
node --test tests/catalog.test.cjs
node tests/browser.cjs
```

O teste de navegador requer Playwright e Chromium disponíveis (`/usr/bin/chromium` ou variável `CHROMIUM_PATH`) e o servidor acima em execução. Nenhum filme é reproduzido ou hospedado. Projeto independente, sem vínculo com Lucasfilm ou Disney.
