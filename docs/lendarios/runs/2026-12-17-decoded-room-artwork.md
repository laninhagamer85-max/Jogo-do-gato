# 17/12/2026 — preparação segura das cenas temáticas
Data America/Sao_Paulo. Destino exclusivo Lendários do Rei; Meu Pet não alterado.
Base verificada: 1.0.269/Sites279, fonte cce422171920f247b7a0682bec1677a12691ab0e, deployment appgdep_6b23c593aa648191b09b8071beffbf76 succeeded em2026-12-17T11:21:07.398939+00:00. HEAD do helper corresponde exatamente. AGENTS, README, retomada histórica, estado e run2026-12-17-arena-loading-269 lidos. GitHub segue defasado; patch sobre fonte nativa, sem restaurar fonte antiga. Artes originais Arena v2 de hoje já integradas e preservadas; não duplicamos sua criação/publicação. Prioridade deste ciclo foi uma regressão concreta no fluxo de imagens.

## Problema e entrega1.0.270
GameLoadingScreen usava roomArtwork após loadingSceneFor: a preferência por inimigo podia substituir a imagem pronta por uma URL ainda não decodificada. Preferência agora ocorre ANTES de prepare no gerenciador; a tela recebe somente o resultado seguro. Atual+seguinte e uma preparação pendente preservados. Mudança de bioma/inimigos descarta resultado obsoleto e prepara a política vigente em série; falha mantém atual e tenta novamente na próxima entrada/política. Progresso, retry e metadados tardios não trocam a imagem do destino. Enquanto não houver tema pronto, imagem anterior pode pertencer a outro bioma, como fallback explícito.
Host: map<ArenaOpening> declara o tipo já existente para retorno de openings, corrigindo erro TS herdado de união npcHost, sem alteração de JS/comportamento. Sem alteração de saves, simulação, física, login, catálogo, luz/controles recentes ou Arena v2.

## Pesquisa e contratos
Fontes primárias abertas em17/12/2026:
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode — esperar Promise de decode antes de inserir imagem.
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture — orientação no picture, mantendo fontes existentes.
Motor próprio TypeScript/Canvas + React preservado. Integração em loadingScenes.createPreparedLoadingScenes/select e GameLoadingScreen, com decoder Promise.allSettled existente; nenhuma biblioteca/arte externa incorporada.

## Evidências
- 166/166 testes em6arquivos:5de carregamento + ExplorationRoomDisplay. Cinco regressões novas cobrem promessa pendente, rejeição/retry, troca de política durante resolve/reject e metadados mutáveis/tardios. Teste SSR antigo corrigido para exigir rest até haver API de imagens, sem autorizar URL não preparada.
- Preflight5/5 aprovado, referências WebP existentes válidas.
- Typecheck jogo aprovado após build gerar catálogo; host aprovado após anotação de tipo. Primeira checagem jogo anterior ao build falhou por catálogo gerado ausente; host expôs erro herdado descrito acima.
- Build oficial cliente+Worker aprovado,810arquivos retidos byte a byte. Build final repetido após anotação somente de tipo. git diff --check aprovado.
- Chrome/CDP CUA com sites-preview oficial e tela/gerenciador reais em harness isolado sem storage/contas. Falha deliberada apenas nos dois WebP amethyst-frog:2erros, rest permaneceu visível. Recuperação13prepara,14mostra amethyst-frog. Contadores9criações Image/7decode/2erros estáveis no progresso20→100%. Não equivalem a bytes/cacheHTTP.
- Inspeção real375×667,375×812,390×844,844×390,1366×768,320×568,568×320. Personagem/barra/textos legíveis e sem imagem vazia/verde observada. Desktop iframe observado num viewport menor, borda lateral excede, conteúdo relevante integral. Rotação e progresso preservados.
- Preparador retém atual+seguinte e um pending por testes; suite inclui300transições. Pausa/mínimo de exibição existentes intactos. Sem heap/FPS/cacheHTTP medidos, sem afirmação de otimização quantificada.
- Não houve playtest autenticado, física/animação nem auditoria100fases. Tentativas/mortes/tempo/dificuldade não medidos; partidas reais intactas.
## Publicação
Validado aguardando empacotamento oficial. Rollback Sites279/1.0.269; só aplicar após conferir publicações posteriores. Harness removido do output final. Uma revisão no máximo; sem force-push/merge, mensagens a terceiros ou nova automação. Cadência preservada.
Próxima ação: confirmar publicação e fonte; próximo ciclo validar o fluxo numa partida isolada e conferir catálogo vigente antes de escolher outra cena.

## Resultado final
Publicado1.0.270/Sites280, fonte 5a99e8eec6e913a0a6a4a64f18f81ba274e922ad, versão appgprj_6ae2a66e7f4c8191860c2d39db928ac7~appgver_0185ec3bbbe48191ad34fd547d4c54cc, deployment appgdep_6b23ca588048819189fa325f61cfd077, status succeeded, confirmado 2026-12-17T11:41:20.880431+00:00 (17/12/2026 08:41 America/Sao_Paulo). URL https://lendarios-do-rei.aquimeusite.chatgpt.site. Chrome público confirmou Ver.1.0.270 e título “Imagens prontas antes da troca”. Revisão GitHub 9d6c69cfa2cb4a5c13154810cd8306e6995b7316. Rollback Sites279. Nenhum segundo deploy por documentação; snapshot nativo contém pré-publicação, este registro pós-publicação fecha o ciclo. Próxima ação: playtest isolado do fluxo regional, sem desbloquear conta real; novas cenas futuras após conferir catálogo e concorrência.
