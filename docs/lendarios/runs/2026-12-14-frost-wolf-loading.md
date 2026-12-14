# 14/12/2026 — Lobo da Geada no carregamento

Destino exclusivo Lendários do Rei. Base produto 1.0.226 / Sites 231, fonte 729dd914dca29abccff3e76ebc5b31c766b5d848 aberta pelo helper oficial. Lidos AGENTS, README, retomada, README do app, estados local e GitHub e relatórios anteriores canônico/coordenação. Ramos GitHub antigos não usados como runtime. Preservados Worker com imports dinâmicos, recuperação de módulos, interface, conta/perfil, controles, poderes, home, guia, bestiário e saves. Meu Pet Virtual não alterado.

Entrega delimitada: cena original frost-wolf no pool regional do Vale do Gelo, salas visíveis 41–50 (índices40–49), antes de geada-portal. Sorteio de imagens preparadas, não uma aparição obrigatória. Não muda encontros. Identidade winter-wolf-west, artIndex3, sem coat; retrato winter-hostile-3.webp429×337 e atlas winter-directions-3-v1.webp. Esta variante exata ocorre na sala47. O nome Lobo da Geada também agrupa east/pack filtrados nas salas47/48/50. Não confundir com Mestre Lobo das Neves/artIndex5. Elegibilidade regional da ilustração não afirma presença da variante em todas as salas.

Arte original gerada com imagegen integrado,3 chamadas: paisagem com identidade atual e estilo da Sentinela; correção de escala/recuo; retrato recomposto. Lobo sozinho em repouso na grama nevada, bosque de pinheiros, sem repetir campo aberto da Sentinela. Preservados pelo cinza-prata, dorso escuro salpicado de geada, olhos azul-gelo, nariz preto e cauda cinza; quatro patas apoiadas. Sem cristais, armadura, acessórios, relógio, texto ou UI pintados. Personagem inteiro, terço inferior livre. Arte estática, não animação. Nenhum asset externo incorporado. Prompts exatos e manifesto acompanham revisão GitHub.

Arquivos finais client/public/lendarios/loading/frost-wolf-landscape-v1.webp1439×810/175684bytes e frost-wolf-portrait-v1.webp810×1439/153592bytes. Total329276bytes. Pillow thumbnail proporcional LANCZOS, RGB, WebPquality86/method6. asset_report aprovou2/2, folha de contato e imagens individuais inspecionadas; revisão de arte sem bloqueio. RGBA teórico do par8,89MiB; não é heap medido.

Pesquisa primária consultada14/12/2026:
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode — esperar download+decodificação antes da seleção.
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture — composição apropriada por orientação.
Gerenciador, retenção atual+seguinte, serialização, pausa e mínimo de1segundo/2frames preservados; sem mudança em saves/CSS.

Testes:124/124 de carregamento em5arquivos,12novos casos regionais;5/5verificador estrutural. TypeScript jogo+host e git diff --check passaram. Build Vite/Worker aprovado,744arquivos conferidos byte a byte. Dependências/lockfiles preservados.

Chrome no preview oficial, GameLoadingScreen+gerenciador reais em harness isolado sem login/save:375×667,375×812,390×844,844×390,1366×768. Personagem/patas/orelhas/cauda inteiros; marca e progresso separados. currentSrc e dimensões naturais confirmaram retrato810×1439/paisagem1439×810. Preparou41, selecionou lobo42, portal43 e lobo50. Progresso20→100% manteve lobo e contadores7/7. Duas falhas induzidas (4erros) mantiveram rest; após recuperar, preparou43 e selecionou lobo44 (10downloads/6decodes/4erros). Sem fundo verde nas trocas inspecionadas. Retorno com imagem preparada observado; cacheHTTP/bytes não medidos. Preview teve lock de sessão anterior, resolvido com status/stop/start oficial. Harness removido antes do pacote.

Limites: inspeção do componente não é gameplay. Nenhuma das100fases auditada; tentativas/mortes/tempo/dificuldades não medidos. Sem aparelho físico, heap/GC/FPS ou benchmark de rede; pausa/retenção cobertas pelos testes existentes, sem playtest autenticado. Não declarar100/100online. Rollback Sites231/fonte729dd914dca29abccff3e76ebc5b31c766b5d848 somente se não houver publicação posterior. Produto candidato1.0.227. Próxima ação: voltar à validação de gameplay/movimento em perfil isolado ou escolher outro personagem existente após conferir fonte corrente.

Publicação final pendente do retorno oficial.
