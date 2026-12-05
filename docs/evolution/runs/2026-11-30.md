# 30/11/2026 — Reconciliação da publicação atual

Problema concreto: registro GitHub ainda apontava1.0.155/Sites158, mas a fonte atual é1.0.157/Sites160, commit8b18ee126a0fa7ed9f6c411e6b8b16aa8d5a3af6. Corrigida a proveniência documental para impedir retomada/deploy sobre base antiga. Não houve edição do runtime ou nova publicação.

Deploymentappgdep_6b0c850a325c819181d2a2470c6d585c, statussucceeded, confirmado pelo Sites. Publicação concluída em2026-11-29T20:03:41.215023+00:00. Fonte aberta pelo helper coincide com a revisão salva. AGENTS.md atual inclui autorização de publicação rotineira de29/11 e proibição de exportar/importar progresso na interface. README e documentação histórica consultados; prevalece fonte atual.

As revisões1.0.156/157 contêm patrulhas visíveis e paradas mais suaves do herói/pets, conforme notícias da fonte; não foram reproduzidas em gameplay neste ciclo. Preservadas integralmente.

Validação nova:50/50 testes em5arquivos de carregamento na fonte exata atual: loadingScenes, preparedLoadingScenes, loadingSceneLifecycle, loadingReveal, gameAssetLoading. Incluem limites regionais e300transições simuladas; não são playtest. Diff de loadingScenes.ts e preparedLoadingScenes.test.ts contra438d15a vazio, confirmando que as atualizações posteriores mantiveram esses módulos.

Sem build/typecheck ou navegador neste ciclo, pois nenhuma mudança de runtime foi feita. Sem nova arte, FPS/heap/aparelho físico ou auditoria100fases. Saves/contas não usados. Próximo: implementação visual de outro personagem com atlas ativo e navegador, ou validação da movimentação na frente específica de fluidez. Não repetir o roteiro documental de29/11 como entrega nova.

Referência técnica mantida: https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode (usada no desenho existente; sem nova pesquisa externa hoje).
