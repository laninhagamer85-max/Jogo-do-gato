# 03/12/2026 — Alce das Folhas no carregamento

Base verificada: produto 1.0.162 / Sites 166, fonte 256be39049fad937e4a9595992b868a22e96ad1d. Fonte atual aberta pelo helper oficial; AGENTS.md, README, retomada, estado e último relatório lidos. Preservadas as mudanças de movimento 1.0.161–162 e arena 1.0.160. Destino exclusivo: Lendários do Rei. Meu Pet não modificado.

## Entrega

Cena original leaf-moose: alce acobreado com pintas, galhadas ramificadas, pernas esguias e garganta clara, sozinho na grama de uma clareira de outono. Duas composições próprias, sem UI pintada: paisagem 1439×810 (215964 bytes) e retrato 810×1439 (166290 bytes), total WebP 382254 bytes. Geração pelo imagegen integrado; conversão proporcional com Pillow/WebP qualidade86, sem distorção. Prompts: ilustração infantil pintada, atlas ativo como identidade, cenário de outono como paleta; personagem inteiro central, topo livre para marca real e terço inferior para progresso real. Retrato recomposto a partir da paisagem, não recortado. Nenhum asset externo incorporado.

Identidade conferida no bestiário público em Chrome: Alce das Folhas, pelagem acobreada, capítulo3. Resolvedor ativo explorationCreatureArt.ts → faunaMotionArt(4), atlas fauna/motion-4-v2.webp, filtro hue-rotate(-9deg) saturate(1.38). Referência de tema map-autumn-landscape-a-v1.webp. Não usado animal-4.webp histórico. Salas visíveis21–30 / índices internos20–29. Nova seleção regional alterna com cenas existentes de floresta; Marés11–20 e Neves41–50 preservadas. A imagem atual pode permanecer ao mudar de região enquanto a próxima é preparada, conforme contrato existente.

## Pesquisa em03/12/2026

- https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode — aguardar download e decodificação antes de selecionar; erros mantêm a imagem atual.
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture — composições alternativas por orientação, via source e img existentes.
- https://lendariosdorei.com.br/bestiario/ — inspeção real da prévia pública e da identidade acobreada. Fichas protegidas não acessadas, sem login ou alteração de jogadores.

## Verificação

64/64 testes em5arquivos de carregamento aprovados: inclui12novos limites/salas das Folhas e os2testes pendentes de descarte de preparação obsoleta (sucesso/falha) de01–02/12, agora integrados. TypeScript jogo e host aprovados. Build oficial Worker aprovado,619arquivos existentes do jogo conferidos byte a byte. git diff --check aprovado. Sem alteração de dependências/lockfiles, saves ou configuração de acesso.

Chrome, componente GameLoadingScreen e gerenciador reais em harness isolado sem conta:375×667,375×812,390×844,844×390,1366×768. Animal inteiro e separado de marca/progresso nas cinco medidas; portrait/landscape currentSrc e dimensões naturais conferidos. Alternância Folhas22→rest23→Folhas30 e mudança41→Neves42→11→Marés12 confirmadas. Progresso20→100% manteve cena e contadores7preparações/7decodes. Retorno com imagens já carregadas funcionou; não medidos bytes HTTP de cache. Falha induzida apenas na arte nova produziu4erros em duas tentativas, manteve beetle; restauração voltou à arte Folhas na sala29. Sem tela verde observada nas trocas inspecionadas. Harness/JS/CSS removidos antes do pacote.

Retenção do gerenciador continua limitada à cena atual/seguinte, com preparação serial; código de pausa da simulação e intervalo mínimo preservado e testes de lifecycle/reveal aprovados. Não foi novo playtest de gameplay. Estimativa bruta do par RGBA:8,89MiB; heap real, GC, FPS e celular físico não medidos. Nenhuma das100fases jogada neste ciclo; tentativas/mortes/tempo/dificuldade não medidos.

## Publicação e continuidade

Publicado produto1.0.163 / Sites167, deploymentappgdep_6b1156bd96e08191b8b38a2aa30daf81, status succeeded, concluído2026-12-03T11:47:30.583080+00:00. Fonte32c90bc198a67e57951d44fa37b04f717b159bea; versão salvaappgprj_6ae2a66e7f4c8191860c2d39db928ac7~appgver_299c2d3e095081918252cd9c635be279. Pacote655arquivos/265492480bytes. Uma única publicação neste ciclo. Chrome confirmou Ver.1.0.163 e notícia do Alce das Folhas na home pública. URL:https://lendarios-do-rei.aquimeusite.chatgpt.site. Código/patch/artes também salvos no GitHub no commit2a786cd05a84a019b7377951217edac0501a6360. Rollback: Sites166 / fonte256be39049fad937e4a9595992b868a22e96ad1d. Não restaurar sobre uma publicação concorrente posterior.

Próxima ação: conferir a revisão publicada e seguir outra melhoria delimitada a partir da fonte corrente, variando personagens/cenas sem repetir as já produzidas. Manter eventual validação em aparelho físico separada da inspeção de componente.

Conferência adicional do catálogo gerado pela fonte atual: explorationBestiary() retornou Alce das Folhas nos índices20–29, faunaArt4 e filtro acobreado esperado.
