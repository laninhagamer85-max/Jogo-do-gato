# 17/12/2026 — Arena PvE: fluidez e falhas da suíte

Escopo: Lendários do Rei, Web Agência AD / David, fuso America/Sao_Paulo. Base pública confirmada 1.0.277 / Sites 287 / commit 3bbaae9612b6e04e0feeec4edb1062d2a156d95c; domínio https://lendariosdorei.com.br. Candidata 1.0.278. Rollback: Sites 287. A fonte do Sites é canônica. Não alterar Meu Pet, autenticação configurada, domínio, dados reais ou saves.

## Implementação

- A Arena de grupo em telas compactas inicia em escala interna máxima 1,2 (antes 1,6), podendo cair até 1 se houver carga sustentada; tela grande e solo mantêm limite anterior de nitidez e adaptação. Quatro pausas de >=100 ms na janela acionam a redução, mesmo se o JS terminar rápido; pausas da aba oculta e redimensionamento descartam a janela. HUD DOM, física, IA, relógio, comandos e sincronização do servidor mantidos.
- Perfil interno somente da Arena: passe de luz de 192 px no lado maior (320 antes), análise a cada pelo menos 120 ms (64 antes), leitura luminosa a cada 500 ms (250 antes), até 24 amostras dos raios (64 antes), até 120 partículas (331 antes). Desfoque copia e compõe só a faixa superior visível com margem do filtro. Reflexos, bokeh, vinheta, sombras, raios, movimento e poderes preservados; preset, carregamento e exploração comuns inalterados. Nenhum cenário ou sprite substituído.
- Corrigidos a mensagem para credencial inválida, a seleção de guarda elegível sem duplicar retrato, posição final de fauna em terreno navegável e margem mineral vazia na sala 13. Mantidos IDs de encontros/recursos e progresso; testes de reabertura.
- Os 50 erros anteriores foram triados: expectativas de 41 salas, ambiente Node sem Image, trilha e mocks SSR, desbloqueios, capítulos, água, notícias e HP migrado atualizados. Duelos agora usam equipamentos legítimos, passos do motor, poderes, esquiva e cura finita; o caranguejo pacífico continua protegido (sem XP/loot). Não houve redução de HP/dano dos inimigos.
- Sincronização: 60/60 testes direcionados originais aprovados. Pausas sem snapshot confirmado não autorizam extrapolar golpes ou acelerar o servidor; latência de autenticação/DB/CAS é investigação distinta, sem causa medida nesta entrega.

## Pesquisa

Consultado em 17/12/2026: [MDN — Optimizing canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) (evitar redimensionamento e trabalho reiterado; medir o custo); [MDN — requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) (cadência e abas ocultas). Arte original existente preservada.

## QA de desempenho e visual

Chrome remoto via Sites preview e CUA, motor real e Canvas 2D com reprodução determinística dos mesmos snapshots da sala 37 (13 adversários, Kael/Lyra/Drake, níveis 82): 60 quadros por formação/orientação, 8 de preparação descartados, caminhada, poderes e zoom de 1× a 2×. JS95 mede envio dos comandos, não GPU. A primeira série usou as mesmas dimensões lógicas (390×844, 844×390), mas a exibição CSS variou conforme o buffer, por isso foi repetida com exibição lógica fixa e ordem invertida. Todos os valores são do navegador remoto, não promessa de FPS em Android.

| Formação/tela | Versão | FPS | p95 ms | p99 ms | >=100 ms | JS95 ms | Heap JS MiB aprox. |
|---|---|---:|---:|---:|---:|---:|---:|
| Dupla retrato | 277 | 2,7 | 1033,2 | 1049,8 | 21 | 44,4 | 24 |
| Dupla retrato | 278 | 11,8 | 1033,0 | 1033,1 | 4 | 14,9 | 29 |
| Dupla paisagem | 277 | 3,5 | 1033,2 | 1049,8 | 16 | 30,2 | 16 |
| Dupla paisagem | 278 | 13,6 | 33,5 | 1033,2 | 3 | 18,3 | 33 |
| Trio retrato | 277 | 1,9 | 1049,8 | 1066,4 | 30 | 44,4 | 16 |
| Trio retrato | 278 | 18,9 | 33,4 | 1016,5 | 2 | 15,6 | 24 |
| Trio paisagem | 277 | 2,2 | 1049,8 | 1049,8 | 28 | 66,9 | 16 |
| Trio paisagem | 278 | 14,3 | 33,4 | 1049,8 | 3 | 17,2 | 28 |

Pausas >=100 ms 95→12 em 240 intervalos (87,4% menos); persistem pausas próximas de 1 s no Chrome remoto. Repetição com CSS fixo, 40 intervalos por combinação, zoom nos quadros 12–27:

| Formação/tela | Versão | FPS | p95 ms | p99 ms | >=100 ms | JS95 ms |
|---|---|---:|---:|---:|---:|---:|
| Dupla retrato | 277 | 1,5 | 1033,2 | 1066,4 | 25 | 62 |
| Dupla retrato | 278 | 5,0 | 1033,1 | 1033,2 | 7 | 34,2 |
| Trio paisagem | 277 | 1,4 | 1033,2 | 1049,8 | 27 | 55,1 |
| Trio paisagem | 278 | 6,9 | 1033,0 | 1033,1 | 5 | 23,5 |

52→12 pausas (76,9% menos) nessa repetição. Os buffers de tela a 1,2 têm aproximadamente 44% menos pixels que a 1,6; a 1,0 ~61% menos. Heap JS 16–24 MiB antes, 24–33 MiB depois na série principal; na repetição 23 antes e 35–44 depois, sem coleta de GC controlada e sem medida de memória GPU/nativa. Não se afirma redução de memória total nem ausência de pausas. Decodificação separada: primeira série base 578 ms cena, 459 ms heróis; candidata 689 ms cena, 601 ms heróis; operações e rede de cache não idênticas, sem ganho comprovado de carga. Nenhum download de arte adicional.

Playtest local isolado por interação no navegador, sem servidor/conta: dupla retrato e trio paisagem, movimento, ataque, dano, zoom 1,7×, dois poderes confirmados na dupla e um no trio. Vistos personagem, animais, ponte, água, efeitos de poder, luz e bokeh durante a luta. Não equivale a partida online com dois/três humanos nem comprovação de vitória, fluidez ou temperatura do aparelho de David. A nitidez do Canvas pode diminuir conforme carga; imagens fonte intactas. Recomendação: manter arte da Arena, medir no Android e investigar GPU/latência restante antes de redesenhar cenário inteiro.

## Testes funcionais

313/313 nos 13 módulos auditados antes (50 falhas na base); 4/4 regressões novas incluindo 870 pares sala/semente, IDs/HP após reload, margem coletável e guarda. Tests de duelo são do motor isolado, não auditoria online de 50 salas: Mestre Troncos 23,25 s, 86/232 HP, 2 ervas; Guardião Marés 21,75 s, 239/352 HP; Mestre Marés 43,25 s, 125/352 HP, 14 ervas; todos 0 mortes. Fauna nível 1 com Lyra: 3 casos antes falhos vencidos em 15–27,75 s sem mortes. A cura de 14 ervas é uma hipótese de estoque finito acumulado em salas anteriores, não uma concessão em jogo real.

Typecheck passou após gerar o catálogo pelo build oficial. Build de cliente, Worker e migrações D1 isoladas passou; 829 arquivos preservados conferidos byte por byte, 51 WebP de carregamento verificados estruturalmente. Sem nova arte de carregamento nesta correção de desempenho.

Verificação final direcionada: 659/659 testes em 43 arquivos (50,36 s), incluindo os módulos anteriores, Arena e iluminação. Typecheck final sem erros. Prévia do Worker exibiu 1.0.278, notícia e abertura de /jogar/, seguida pelo formulário de login, sem efetuar login. A suíte geral iniciada antes da atualização final dos testes de duelo permaneceu sem relatório por cerca de 11 minutos e foi interrompida (código 130). Não há aprovação global; a publicação foi condicionada à validação direcionada e visual acima, concluída com sucesso. Status: publicação confirmada abaixo. Próxima ação: medir Android e latência de snapshots em partida isolada online, verificar pausas de renderização restantes, manter restauração Sites 287.


Fonte Sites salva: `d1c25e5a25ba0b77d3b2d70bd789adec3c1e78f7` (descendente de 3bbaae9). O ramo GitHub ainda usa package 1.0.9 e não contém os módulos atuais; para preservar colaboradores, a mudança completa para aplicação sobre a fonte canônica foi registrada em [arena-fluidez-278.patch](../reviews/2026-12-17/arena-fluidez-278.patch). Não substituir o ramo pelo checkout do Sites.


## Publicação confirmada

- Produto **1.0.278**; Sites **288**; fonte `d1c25e5a25ba0b77d3b2d70bd789adec3c1e78f7`; versão `appgprj_6ae2a66e7f4c8191860c2d39db928ac7~appgver_4adf50c563688191bd58929354931c88`.
- Deployment `appgdep_6b247c9def80819182174fdee304ad79`, status Sites **succeeded**, confirmado em 17/12/2026 às 21:22 (America/Sao_Paulo). Acesso público, domínio https://lendariosdorei.com.br preservado; link Sites https://lendarios-do-rei.aquimeusite.chatgpt.site.
- Navegador confirmou no domínio público a notícia “Arena PvE com desenho mais leve” e rodapé “Ver. 1.0.278”. Nenhuma conta real usada. Rollback disponível em Sites 287. Uma revisão publicada neste ciclo.
