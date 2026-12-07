# 07/12/2026 — Preflight estrutural das artes de carregamento

Entrega de ferramentas, sem alteração de gameplay ou arte: scripts/verify-loading-art.mjs confere as URLs literais do catálogo atual, deduplica as orientações compartilhadas e rejeita referências vazias, arquivos ausentes, assinatura inválida, comprimento RIFF divergente, chunks truncados/padding inválido e cabeçalho VP8/VP8L ausente ou insuficiente. VP8 verifica dimensões não nulas. O build oficial executa o guard antes do Vite. Ainda não é um decodificador: corrupção interna do bitstream, qualidade visual e framing continuam exigindo decode/inspeção real.

Fonte aberta pelo helper oficial:9c42e4ecd03727377c350c1ffdcdd351085d7bef, produto1.0.194. Publicação confirmada:Sites198, fonte495ec6ab9aafeddc667544bbcb92dd8d81ec5535, deploymentappgdep_6b1696d64f0c8191a3a2e7d2750d3e23, status succeeded. A diferença entre fonte e publicação é o registro posterior de documentação conforme run movement-fluidity; não restaurada a antiga1.0.163. AGENTS, README, estado, relatórios recentes de moradores/fluidez e roteador local lidos. Preservados movimentos e saves atuais. Nenhuma alteração no Meu Pet.

Pesquisa em07/12/2026: https://developers.google.com/speed/webp/docs/riff_container — assinatura RIFF/WEBP, comprimento e limites/padding dos chunks. Técnicas adaptadas em Node, sem novo pacote ou mudança de lockfile. Revisão em leitura do especialista de arte:33URLs atuais válidas, cinco cenas antigas compartilham imagem nas duas orientações; não impor proporções novas a elas.

Validação:5/5 testes Node usando asset real e diretório temporário (arquivo ausente, duplicação, catálogo vazio, truncamento, tamanho de chunk forjado, assinatura, payload e dimensão inválidos).64/64 testes de carregamento em5arquivos passaram. Experimento no build: remoção temporária de leaf-moose-portrait-v1.webp recusada antes do Vite; original restaurado em finally. Build oficial passou depois da restauração,680arquivos do jogo conferidos byte a byte. TypeScript jogo+host e node --check passaram. Nenhuma inspeção visual nova, gameplay, FPS/heap ou celular físico; não necessários para declarar a execução deste guard de build, e não alegados como realizados. Nenhuma das100fases auditada; tentativas/mortes/tempo não medidos.

Sem nova cena ou publicação neste ciclo: o pacote de jogo continua1.0.194; a mudança atua antes da compilação, não na tela do jogador. Fonte e patch de revisão salvos separadamente, com commit final registrado no relatório de colaboração. Rollback da ferramenta: remover a chamada do preflight e seus dois scripts; não reverter a publicação nem mudanças concorrentes de movimento.

Próxima ação: manter o guard nos próximos builds e retomar variedade de cenas com identidade, enquadramento e navegador validados; não tratar aprovação estrutural como aprovação visual.

Fonte com proteção integrada: 32578d129da66a030bbe556c2e03974b0deb7a4e. Nenhuma nova versão Sites salva/deployada para esta entrega de tooling.
