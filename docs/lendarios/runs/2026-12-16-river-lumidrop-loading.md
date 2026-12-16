# Ciclo 2026-12-16 — Lumigota da Corrente
Data: 16/12/2026, America/Sao_Paulo. Destino exclusivo: Lendários do Rei; Meu Pet inalterado.

## Base e escopo
Publicação conferida: produto 1.0.251, Sites258, fonte b6c5dc3e860263e7182f4cfc26af90a3c23c4fde, deployment succeeded appgdep_6b220de277d48191b5e63c671382ef4c. HEAD nativo a9a5527a3ea7ce770d4d65ba44b4acab2e280f4f difere somente no state/run de documentação. README, AGENTS, estado, run cartas-pets de hoje e retomada histórica lidos. Código atual preservado, incluindo cartas de pets, captura, conta, controles e catálogo. GitHub está defasado; recebeu evidências e patch, não foi usado como fonte do jogo.

Entrega delimitada 1.0.252: nova ilustração original da Lumigota da Corrente BASE, em repouso junto a um riacho, enquadramentos independentes retrato/paisagem. Inserida no fim da alternância de Marés para salas visíveis 11–20 (índices10–19). Não muda encontros nem cria outro NPC. Catálogo e retrato executados: hopperStyle1, lumigotas-v2.webp 512×640, célula [0,128,128,128]; Mestra na16 possui crista extra e fica excluída da arte. Gel turquesa, olho único, núcleo claro e apêndices fluidos com ponta bege preservados; sem folhas do Musgo. Ilustração estática, sem alegação de nova animação.

## Arte e pesquisa
Duas chamadas imagegen com referências atuais do projeto; composições originais sem arte externa incorporada. Prompts completos e manifesto no diretório reviews/2026-12-16. WebP opaco, qualidade86/método6, normalização proporcional, personagem inteiro e terço inferior livre. Paisagem1439×810,109840bytes,SHA256 a6d3dab9ac079142c57261c3457d63a7b202731c1316f5287637b4c5884d7e30; retrato810×1439,86822bytes,SHA256 a25f3d3355815700c1b93639758d70e22b14298ae8e82341f24be20a81e7590e. Total196662bytes. Especialista de arte conferiu manifesto, asset_report das duas e folha; agente principal inspecionou ambos os WebPs e UI real.

Fontes primárias abertas e lidas em16/12/2026:
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode — aguardar decode antes da seleção.
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture — fontes responsivas por orientação.
Técnicas vinculadas ao preparador existente e ao picture de GameLoadingScreen; implementação do gerenciador e CSS preservadas.

## Validação
- Vitest:157/157 em5arquivos de loadingScenes, preparedLoadingScenes, loadingSceneLifecycle, loadingReveal e gameAssetLoading.17casos novos:10salas Marés e7chaves externas, sem candidatura regional fora do conjunto.
- Preflight estrutural:5/5; dois asset_report aprovados.
- TypeScript do jogo e host: ambos exit0.
- Build scripts/build-lendarios-sites.mjs: aprovado,790arquivos retidos verificados byte a byte. git diff --check aprovado.
- Chrome/CDP via CUA, preview oficial sites-preview. Harness isolado com GameLoadingScreen e gerenciador REAIS, sem conta/localStorage/saves; escolhas e falha injetadas somente no harness. Inspeção real, não playtest.
- UI inspecionada em375×667,375×812,390×844,844×390,1366×768,320×568 e568×320, com rotação. Personagem inteiro, logo separado e textos/barra legíveis, sem corte relevante. Desktop iframe1366×768 observado no viewport1363; screenshot normal cobriu composição/barra/personagem; tentativa fullPage deu timeout, sem afetar página.
- currentSrc retrato810×1439 e paisagem1439×810 confirmados. Progresso20→100% manteve river-lumidrop e contadores do preparador8downloads/8decodes/0erros, sem novas criações de Image.
- Alternância12river→13tide-master→20river. Ao entrar21, imagem atual mantida enquanto próxima região prepara, comportamento existente; elegibilidade nova restrita11–20.
- Falha nas duas orientações novas:4erros em duas tentativas11/12, imagem tide-master mantida e progresso avançou30%; sem fundo vazio/verde observado. Recuperação13prepara/14mostra river;12downloads/8decodes/4erros. Nenhuma cena quebrada selecionada.
- Gerenciador conserva atual+seguinte, uma preparação pendente, decode antecipado, pausa da simulação e mínimo1s/2frames; suite de300transições inclui cinco regiões. Limites: contadores Image não medem bytes de cacheHTTP; sem heap/FPS reais. ParRGBA estimado8,89MiB se ambas orientações decodificadas, não medição de memória.
- Não houve playtest autenticado nem auditoria das100fases. Tentativas/mortes/tempo/dificuldade de gameplay não medidos. Perfil real não alterado.

## Publicação e rollback
Validação concluída; uma publicação autorizada pendente de empacotamento oficial e conferência final. Rollback disponível:Sites258/1.0.251. Harness removido do output antes de empacotar. Nenhum force-push, merge, mensagem a terceiros, migração de dados ou mudança de rotina/frequência.
Próxima ação: publicar uma revisão, confirmar fonte/versão/status; depois validar carregamento em sessão de jogo isolada quando aplicável e escolher outro personagem existente sem repetir cenas.

## Resultado confirmado — 16/12/2026 08:57 America/Sao_Paulo
Uma revisão publicada: produto1.0.252, Sites259. Fonte nativa 14b99b302753fcb5ec6f444097564ec709756f4e; versão appgprj_6ae2a66e7f4c8191860c2d39db928ac7~appgver_4a47d951cbe48191931aa9dd8b8dfdac; deployment appgdep_6b227c8551388191a446ad32a1d23139, status succeeded, confirmado 2026-12-16T11:57:10.882850+00:00. URL https://lendarios-do-rei.aquimeusite.chatgpt.site.
Chrome público recarregado: Ver.1.0.252 e título “Uma pausa à margem do riacho” confirmados, preservando notícia das cartas de pets1.0.251. Revisão de código/arte GitHub e0f024711b886143d13ad3dda5c1bb38ef14ff04. Rollback Sites258/1.0.251 permanece disponível; não aplicar se houver revisão posterior sem reconciliação. Estado final e relatório gravados no ramo canônico; coordenação atualizada em recovery/mobile-review-20261009. O snapshot nativo empacotado contém o estado pré-publicação; este registro pós-publicação fecha a evidência sem segundo deploy.
Sem playtest autenticado ou medição real de heap/FPS; nenhuma alegação100/100. Próximo ciclo: conferir fonte/publicação novamente e prosseguir pelo catálogo real, ou realizar o playtest isolado do fluxo regional. Nenhuma rotina criada, desativada ou reprogramada.
