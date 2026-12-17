# 1.0.277 — Nitidez e iluminação de sala — 17/12/2026 (America/Sao_Paulo)

Publicação autorizada antes dos testes finais por David. Produto 1.0.277, Sites 287, commit fonte Sites `3bbaae9612b6e04e0feeec4edb1062d2a156d95c`, deployment `appgdep_6b2421396b248191898ae5cbd856f146`, status succeeded às 14:52 (São Paulo). URL https://lendarios-do-rei.aquimeusite.chatgpt.site; domínio https://lendariosdorei.com.br. Reversão: 1.0.276, Sites 286, fonte 9d031d9581ede04902ccf3a764d122d7b85a058f. Acesso público, projeto e contas preservados. Fonte publicada está no repositório próprio Sites; este commit GitHub registra a publicação e não reconcilia código posterior à versão 1.0.271.

## Alterações

Nove atlas WebP de maior detalhe (Kael, Lyra, Soren, Ayla, Drake, Rowan, Orion, Ember e Eldrin) em repouso e caminhada. Um bitmap ativo, fallback ao original durante decode e descarte de pedidos obsoletos. Luz na primeira renderização da sala, projeção de sombras e lente. Build oficial cliente/Worker aprovado; 829 arquivos retidos verificados byte a byte.

## Ensaios pós-publicação

- Frontend público mostrou Ver. 1.0.277 no navegador. Prévia isolada da mesma fonte e build, sem conta real: 1.800/1.800 amostras de renderização diferentes da base (72 repouso, 1.728 caminhada, oito direções); nenhuma falha de desenho nem borda cortada no harness. Comparação visual direta de Kael e Eldrin mostra mais detalhe; não é avaliação humana de cada quadro nem prova de playtest de todos.
- FPS em Canvas isolado, 200 amostras por versão/personagem: Kael 59,7 → 59,7 FPS, p95 16,7 → 16,8 ms; Eldrin 59,7 → 57,7 FPS, p95 16,8 → 16,8 ms. Mediana 16,7 ms para ambos. JS médio Kael 0,116 → 0,072 ms, Eldrin 0,057 → 0,186 ms. Sem cenário ou combate nessa medição; não extrapolar para dispositivo físico.
- Sala 5, fixture isolada, 320×568 e 568×320: primeira intensidade de luz 0,600 em ambas, evoluiu para 0,624; 322–323 partículas observadas. Tela de carregamento ilustrada visível antes da entrada. Não houve playtest completo das salas nem verificação do efeito durante combate.
- Retenção de atlas medida no navegador com instrumentação real de ImageBitmap: duas rodadas dos nove, 18 decodes e 17 liberações, máximo de um ativo, zero falhas. Estimativa RGBA do bitmap ativo 10,44–16,35 MiB, total arquivos comprimidos 6,06 MiB. Não mede heap, GPU ou memória total do navegador.
- TypeScript aprovado; 35/35 testes direcionados (legendDetail, roomLight, entardecer, controles), inclusive o teste que anteriormente atingiu timeout. Suíte geral mais extensa apresentou falhas em outros módulos (campanha, capítulos, lagos, ordem da vila, HUD e auth); interrompida para fechar este ensaio, sem comparação com a base e sem alegar que são preexistentes. Sem aprovação geral.
- Próxima ação: comparar falhas gerais com 1.0.276, validar nitidez de cada personagem e FPS/memória de sala real em celular, combate, trocas de salas e orientações; não duplicar publicação.
