# 17/12/2026 — Arena PvE: ciclo completo, sorteio e arte do baú

Web Agência AD / David · America/Sao_Paulo. Site canônico Lendários do Rei, appgprj_6ae2a66e7f4c8191860c2d39db928ac7, https://lendariosdorei.com.br. Base pública 1.0.278 / Sites 288, SHA d1c25e5a25ba0b77d3b2d70bd789adec3c1e78f7; rollback Sites 288. Candidata 1.0.279. Fonte exata do Sites; GitHub de colaboração recebe patch e relato, sem substituir a base desatualizada. Nenhum save real ou conta utilizado.

## Diagnóstico e mudança

- A versão 278 sorteava normalmente apenas cinco famílias de poções (com variações por capítulo), causando repetição. Sorteio 279 alterna poções com materiais/alimentos do catálogo elegíveis por capítulo, nível e capacidade; 3–5 escolhas distintas, sem itens de missão ou equipamentos únicos, sem aumentar raridade, moedas ou XP. Usa o mesmo motor no solo e no servidor de dupla/trio; revelação é apresentação, não novo crédito. Moinho de prêmios inclui o catálogo de materiais elegíveis. Laranja, carvão, frutos azuis, resina, seda e minérios são exemplos; fruta da neve é própria do Vale do Gelo. Respeita limites individuais; sem promessa de não repetição entre partidas.
- No baú, sprites com largura/altura fixas de 96 px excediam a célula responsiva: carvão/resina tinham parte inferior cortada. Mantida proporção quadrada dentro da célula; animação muda escala/opacidade sem deslocar a arte para fora. A galeria revelou fragmentos da linha seguinte no atlas original em seda, pérola e carta de raízes. Inspeção do alfa dos tiles de 362 px encontrou intervalo vertical transparente entre item e vizinho (seda 318–333, pérola 300–330, raízes 329–340). Máscara local na área transparente, sem cortar o objeto nem criar novas imagens; arte original intocada.
- A indicação de saída no minimapa é limitada à área visível e usa cache da largura do texto; aviso do automático em retrato não cobre consumíveis.
- Nenhuma troca de cenário, sem alterações no combate, efeitos/poderes, contas, saves, domínio ou Meu Pet. A otimização 278 continua. Referências primárias consultadas em 17/12/2026: https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path e https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio; uso de máscara e proporção responsiva. Sem nova arte de carregamento neste ciclo focado.

## Partidas, evidências e limites

Chrome suportado + prévia isolada do Sites, tela real do motor React/Canvas, sem login. Fixture de QA Sala 1; Kael nível 100/HP1288, 100 moedas, e nível 1/HP8 para derrota. Entrada, joystick, ataques, poder Q, zoom, câmera/minimapa, modo automático e luz durante luta. Percurso e resultado naturais; não se ajustou a vida dos inimigos nem se forçou resultado.

| Versão | Modo/tela | Resultado | Saldo/recibos/mortes | Prêmios/observação |
|---|---|---|---|---|
|278| Solo 390×844 | Vitória 13/13 | 100→75→99; 3; 0 | 5 tipos de poção; retorno à vila |
|278| Solo 844×390 | Derrota | 100→75; 2; 1 | Sem prêmio, vida 100 restaurada, saída |
|279 antes de último ajuste de arte | Solo 390×844→844×390 | Vitória 13/13 | 100→75→97; 3; 0 | Cura Maior, laranja, magia, seda, captura; permanecer na Arena sem novo débito |
|279 antes de último ajuste de arte | Solo 844×390 | Vitória 13/13 | 97→120; 6 cumulativos; 0 | Cura, resina, cura das marés, carvão, captura; retorno à vila |
|279 final | Solo 844×390 | Derrota | 100→75; 2; 1 | HP8→0 após joystick, contagem 10s, sem prêmio, vida 100, saída |
|279 final | Solo 390×844; baú 568×320 e 320×568 | Vitória 13/13 | 100→75→96; 3; 0 | +21 moedas, XP no limite, 3 Cura, 3 minério de cobre, 4 Cura das Marés; retorno à vila com HP1104 |

Galeria isolada dos 32 IDs possíveis no sorteio de capítulos 1–5: inspeção visual de todos numa grade 844×650, seda/pérola/raízes sem fragmentos; caixas de 15 sprites quadradas e contidas nos formatos pequenos. Baú real aberto nas duas menores dimensões (incluindo roleta e resultado); botões visíveis, sprites sem cortes. Verificação de visual não é partida online.

Dupla/trio: API real `arenaPartyAction` em SQLite local isolado com migrações, engine/comandos reais e NPCs, sem forçar vida de inimigo ou resultado. Sala 37: dupla vitória 13/13 24,16s simulados; trio vitória 13/13 24,96s; dupla derrota 18,08s; trio derrota 21,12s. Resgates individuais idempotentes, observador sem acesso ao prêmio, sem recompensa na derrota; saída para coordenadas seguras. Dupla recebeu frutos azuis, trio seda. 152 testes direcionados do agente incluídos no escopo da Arena. Não equivale a partida de rede com humanos.

Cadência rAF observada no Chrome remoto: base vitória 55,7 FPS, p95 16,8 ms/p99 33,4 ms, 3 intervalos ≥100 ms/2840; derrota 53,2 FPS, p95 16,8/p99 50,0 ms, 7/2385. Amostras da base incluem esperas/resultado. Candidata em duas lutas (somente presença do controle de ataque), 55,6 FPS, p95 16,8/p99 66,6, 14/2654. Métodos não idênticos, não inferir regressão ou ganho da comparação. Sem medição de memória GPU/Android neste ciclo; não afirmar ausência de travadas. Alterações de arte não acrescentam imagens; filtros de três células só aparecem na roleta/resultados.

## Verificação e publicação

- 311/311 testes Arena/arena em 26 arquivos na revisão final; `npm run check` passou; build oficial de cliente/Worker/migrações D1 isoladas passou, 829 arquivos existentes preservados byte por byte. `git diff --check` sem erros. A suíte geral não foi repetida nesta correção dedicada.
- Publicação candidata preparada após QA. O SHA e número do Sites serão registrados no ramo GitHub após o retorno oficial do deploy; restauração 288 disponível. Uma revisão no máximo.
- Próxima ação: grupo online com perfis de QA, Android real, medir GPU/latência/snapshots e pausas de entrada (poster e NPCs tardios), antes de considerar refazer a arena. Não alegar ausência total de travadas nem auditoria 50/50.

## Confirmação após publicação

- **Publicado**: produto 1.0.279, Sites 289, SHA 307849f493bc8e273315e90ecd55c612210b79f0, version_id appgprj_6ae2a66e7f4c8191860c2d39db928ac7~appgver_383f7ecf98708191a2bb363d6155d0c3, deployment appgdep_6b2482f1657c819185d79d4c9d901dc7, status succeeded, 2026-12-18T00:49:06.686422+00:00 (UTC). URL https://lendarios-do-rei.aquimeusite.chatgpt.site. Chrome exibiu explicitamente Ver. 1.0.279 em https://lendariosdorei.com.br/ sem login. Rollback Sites 288. Um deploy neste ciclo.
- Patch dos arquivos modificados salvo em `docs/lendarios/reviews/2026-12-17/arena-playtest-279.patch` no commit fef0b02df88f1bdcccc336debb4fd672864817dc. A fonte e o build permanecem no Sites canônico; não foi aplicado sobre fonte GitHub antiga.
