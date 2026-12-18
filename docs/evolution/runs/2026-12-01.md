# 01/12/2026 — Regressão de preparações entre biomas

Base exata aberta pelo helper:b715fbd09c06a3e20444af4c9a77ecb2948f43ba, produto1.0.158/Sites161. Preservada correção de duelos de treino publicada em30/11; nenhuma mudança de runtime.

Implementados dois casos de regressão em preparedLoadingScenes.test.ts: preparação de Marés pendente, destinos alternando Marés/Neves e término tardio com sucesso ou falha. Verificam uma única preparação por vez, descarte do par obsoleto, preparação de Neves e seleção apenas quando pronta.52/52 testes em5arquivos passaram na fonte atual.

Mutação: retirada temporária da condição scenePool(key)===pool fez o teste falhar; restaurada a fonte original em finally, diff de loadingScenes.ts vazio. O teste protege uma condição existente; nenhum defeito de produção foi alegado.

Entrega preservada como patch de revisão em docs/lendarios/reviews/2026-12-01/stale-biome-tests.patch. Reaplicar à fonte corrente antes de integrar; runtime antigo do ramo GitHub não foi publicado.

Sem build/typecheck (somente testes), navegador, nova arte ou gameplay neste ciclo. Não houve publicação nova, pois o código executado pelo jogador permanece igual. Sem acesso a saves/contas, sem desbloqueios. Não medidos FPS/heap/aparelho físico/100fases.

Referência do contrato: https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode — prontidão da imagem; roteiro existente de preparação por bioma. Sem pesquisa externa nova hoje.

Próxima ação: integrar os dois casos à próxima revisão de fonte e continuar arte original de outro personagem com atlas ativo e navegador. Não confundir estes testes de promises com playtest.
