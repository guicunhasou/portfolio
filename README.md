# Guilherme Cunha | Portfólio

Portfólio profissional de Guilherme Cunha, formado em Web Design pela FIAP, com foco em desenvolvimento front-end, UX/UI e design de interfaces. Reúne uma apresentação pessoal, canais de contato e projetos selecionados, com descrições de contexto e participação individual.

A interface combina uma identidade visual autoral com composição minimalista, fundo animado, temas claro e escuro e controles de experiência.

## Tecnologias

| Tecnologia | Uso no portfólio |
| --- | --- |
| React 19 e React DOM 19 | Componentes, estado e renderização da interface |
| TypeScript 6 | Tipagem de componentes, projetos, traduções e preferências, com modo estrito |
| Vite 8 e plugin React | Servidor de desenvolvimento, transformação dos arquivos e build |
| CSS | Layout responsivo, tokens visuais, temas, animações e estados de interação |
| HTML | Documento inicial, metadados e preparação das preferências antes da renderização |
| GitHub Actions | Verificação de TypeScript, build e fluxo de publicação |

As versões exatas das dependências estão registradas em [package-lock.json](package-lock.json). As tecnologias citadas nos cards pertencem aos respectivos projetos; React Native, Bootstrap e Node-RED, por exemplo, não são dependências deste portfólio.

## Funcionalidades

- Apresentação pessoal e links para e-mail, LinkedIn, GitHub e Behance.
- Sete projetos nesta ordem: Flui, Notare, Jardimental, Estelar, SportsX, ReUse e Iara Games. Em desktop, a grade abre com quatro cards completos e uma faixa de 4 px das duas imagens seguintes. Em telas menores, o botão “Ver mais projetos” expande a lista.
- Cards que abrem modais com descrição completa, tecnologias, créditos quando aplicáveis e links externos.
- Galerias com três imagens por projeto, navegação circular anterior/próxima e indicação da posição atual.
- Rotação automática das imagens a cada cinco segundos, interrompida ao navegar manualmente, focar os controles da galeria ou entrar com o ponteiro na área da imagem. A navegação manual continua disponível com movimento reduzido ou animações pausadas.
- Temas claro, escuro e opção de acompanhar o sistema.
- Interface em português, inglês, espanhol, francês e alemão.
- Preferências de redução de movimento, pausa de animações, contraste reforçado e destaque de links.
- Fundo decorativo animado, cujas animações são pausadas quando a página fica oculta.

## Arquitetura e diretórios

A aplicação é uma página única renderizada no cliente, sem roteador, backend ou banco de dados próprios. O conteúdo dos projetos é definido em arquivos TypeScript. Estado local e contextos React controlam idioma, preferências, seleção de projetos e galerias.

```text
portfolio/
├── .github/workflows/portfolio.yml   # Validação e publicação
├── public/                          # Assets copiados sem transformação
├── src/
│   ├── acessibilidade/              # Contexto e persistência das preferências
│   ├── assets/imagens/              # Perfil, capas, galerias e fundo
│   ├── components/                  # Perfil, cards, modais, controles e rodapé
│   ├── data/                        # Projetos e links sociais
│   ├── idiomas/                     # Contexto, idiomas e traduções
│   ├── styles/                      # Tokens, estilos globais e responsividade
│   ├── types/                       # Tipos de projetos e links sociais
│   ├── App.tsx                      # Composição da página e portal dos controles
│   └── main.tsx                     # Entrada React e provedores de contexto
├── index.html                       # Documento HTML inicial
├── package.json                     # Scripts e requisitos do ambiente
├── package-lock.json                # Versões resolvidas das dependências
├── tsconfig.json                    # Referências das configurações TypeScript
├── tsconfig.app.json                # Configuração da aplicação
├── tsconfig.node.json               # Configuração do arquivo Vite
└── vite.config.ts                   # Integração Vite e React
```

O [App.tsx](src/App.tsx) reúne os componentes e usa um portal para posicionar os controles de experiência dentro do modal aberto. O CSS é dividido entre arquivos globais e arquivos próximos aos componentes; [variaveis.css](src/styles/variaveis.css) centraliza os tokens e [global.css](src/styles/global.css) agrega os estilos da interface.

## Instalação e execução local

### Requisitos

- Git.
- Node.js compatível com `^20.19.0 || >=22.12.0`, conforme o campo `engines` do [package.json](package.json). O workflow utiliza Node.js 22.
- npm e acesso à rede para instalar as dependências.

Para obter o repositório:

```bash
git clone https://github.com/guicunhasou/portfolio.git
cd portfolio
npm ci
npm run dev
```

Abra o endereço informado pelo Vite no terminal. A aplicação atual não exige arquivo `.env`, credenciais ou serviço de backend para executar localmente. A fonte Parkinsans é carregada do Google Fonts e depende de conexão externa; há fallback para `sans-serif`.

### Build e prévia local

```bash
npm run typecheck
npm run build
npm run preview
```

O build é gerado em `dist/`, diretório ignorado pelo Git. A prévia serve esse resultado localmente; execute o build novamente depois de alterar o código. Encerre o servidor de desenvolvimento ou de prévia com `Ctrl+C`.

## Comandos disponíveis

| Comando | O que executa |
| --- | --- |
| `npm ci` | Instala as dependências a partir do lockfile |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite |
| `npm run typecheck` | Executa `tsc -b` para verificar TypeScript |
| `npm run build` | Executa `tsc -b && vite build` |
| `npm run preview` | Serve localmente o build de `dist/` |
| `git diff --check` | Verifica problemas de whitespace no diff de arquivos rastreados |

Não há script `test`, script de lint ou suíte de testes automatizados configurados. TypeScript e build não substituem os testes funcionais, visuais e de acessibilidade no navegador.

## Internacionalização e temas

Os idiomas disponíveis são definidos em [tipos.ts](src/idiomas/tipos.ts). O [contexto de idioma](src/idiomas/IdiomaContexto.tsx) prioriza a preferência salva, depois considera o idioma do navegador e usa português como alternativa. Ele também atualiza o atributo `lang` do documento e os metadados traduzidos durante a execução.

Os dados originais em português ficam em [projetos.ts](src/data/projetos.ts). Os textos da interface e as traduções dos projetos para inglês, espanhol, francês e alemão ficam em [traducoes.ts](src/idiomas/traducoes.ts). Ao editar projetos, mantenha descrições, rótulos de links e textos alternativos correspondentes nos cinco idiomas.

O tema pode ser claro, escuro ou acompanhar a preferência do sistema. As escolhas de tema, idioma e acessibilidade são persistidas em `localStorage`, com tratamento de falhas de leitura e escrita. Sem acesso ao armazenamento, a interface continua usando o estado da sessão, mas as escolhas podem não persistir após recarregar.

## Recursos de acessibilidade implementados

- Estrutura com `main`, seções identificadas, headings, listas e botões nativos para abrir os projetos.
- Modais com `<dialog>` e `showModal()`, título e descrição associados, contenção de foco, fechamento por Escape e retorno ao acionador quando o fechamento ocorre pelo teclado.
- Controles de tema e idioma com grupos de seleção, estado anunciado e navegação por setas, Home e End; preferências de acessibilidade expostas como switches.
- Indicadores de foco visível e textos auxiliares destinados a leitores de tela.
- Textos alternativos nas imagens e elementos decorativos ocultos da árvore de acessibilidade.
- Controles de galeria com nomes traduzidos e indicação da posição anunciada de forma discreta quando a rotação está interrompida, reduzida ou pausada.
- Respeito a `prefers-reduced-motion`, além da preferência manual de redução de movimento. A rotação automática da galeria é suspensa nessas condições.
- Opções para pausar animações, reforçar contraste e destacar links.
- Avisos de abertura em nova aba nos links sociais e de projetos, com `rel="noopener noreferrer"`.

Esses recursos descrevem a implementação existente e não representam uma declaração de conformidade integral com WCAG. A compatibilidade com leitores de tela, dispositivos físicos e diferentes navegadores depende de testes específicos.

## Projetos acadêmicos e demonstrações

Os trabalhos em equipe apresentam créditos e contribuições individuais. Jardimental é um estudo de caso de UX/UI com foco em prototipação. Emojis! permanece cadastrado no código, mas não é exibido nesta versão. ReUse tem demonstração em vídeo.

Os destinos de repositórios, páginas e protótipos estão definidos nos dados dos projetos. A disponibilidade e as permissões de acesso de demonstrações, Figma e demais serviços podem variar.

## Projetos publicados sob o domínio do portfólio

### SportsX

Na Vercel, a ação “Abrir demonstração” do modal usa `/sportsx/`. A execução local e o espelho no GitHub Pages continuam usando a [publicação original do SportsX](https://fiap-webdesign.github.io/enterprise-challenge-sportsx/). O build detecta os ambientes de prévia e produção por `VITE_VERCEL_ENV`, a variável de sistema que a Vercel disponibiliza para o Vite.

O [vercel.json](vercel.json) redireciona somente `/sportsx` para `/sportsx/` com status 307. A barra final faz o navegador resolver `css/style.css`, `index.html` e outros caminhos relativos dentro de `/sportsx/`. A regra de proxy encaminha os métodos GET e HEAD, preservando o caminho restante e os parâmetros, para `https://fiap-webdesign.github.io/enterprise-challenge-sportsx/`. Os fragmentos são tratados pelo navegador. Outros métodos sob `/sportsx/` recebem 405. Páginas inexistentes e falhas da origem têm respostas próprias, e a raiz do portfólio tem roteamento independente.

A Vercel faz a consulta à publicação externa durante o acesso. O piloto desativa o cache adicional de rewrites na CDN da Vercel. O cache da hospedagem original e o do navegador ainda podem adiar a propagação de uma atualização. As respostas intermediadas recebem `X-Robots-Tag: noindex` para preservar a publicação original como fonte indexável.

A regra remove `Cookie` e `Authorization` antes de consultar o GitHub Pages, e remove `Set-Cookie` e `Service-Worker-Allowed` da resposta externa. A CSP limita scripts à própria origem e ao arquivo versionado do Leaflet usado pelo SportsX, com SRI no HTML original. Estilos, fontes e imagens só incluem os provedores usados pelo site. A política bloqueia conexões iniciadas por script, submissões de formulários, frames e workers. A política de permissões bloqueia câmera, microfone, geolocalização e pagamento.

O SportsX compartilha a origem do portfólio na navegação. Os scripts revisados do SportsX não usam cookies, `localStorage`, `sessionStorage` ou service workers. O portfólio guarda preferências locais. Atualizações futuras do site compartilhado podem adicionar scripts com acesso a esse armazenamento. Revise mudanças de dependências, permissões e formulários junto com a equipe antes de manter a publicação intermediada. O Leaflet, as fontes e as imagens do mapa continuam dependentes dos seus provedores externos.

### Notare e Iara Games

- `/notare/` consulta `https://notare-startup.vercel.app/`. A demonstração guarda os dados e as preferências em chaves próprias `notare-*` no navegador. O armazenamento é da origem visitada e começa com a base fictícia nessa origem.
- `/iaragames/` consulta a publicação estática do GitHub Pages. A rota inclui o catálogo, as páginas de jogos, o formulário de simulação e seus recursos estáticos. O cadastro experimental em React e o fluxo Node-RED ficam fora dessa rota.
- Cada prefixo tem sua própria CSP. Ambos encaminham GET e HEAD, removem cabeçalhos de sessão do tráfego intermediado e usam a mesma política de cache e indexação do SportsX. Revise as regras de caminhos e fornecedores de recursos se a publicação de origem mudar.
- Para reverter um projeto, remova seu redirecionamento e suas rotas no `vercel.json` e restaure o link original do respectivo modal, se ele já tiver sido atualizado.

### ReUse

`/reuse/` encaminha a exportação estática do [ReUse Lab](https://github.com/guicunhasou/reuse-lab/tree/testes/reuse-portfolio/apps/web/portfolio-demo), publicada no projeto separado `reuse-portfolio-demo`. Cada atualização usa o build `npm run build:portfolio-demo --workspace=@reuse/web` e publica apenas `apps/web/portfolio-demo/dist` nesse projeto. A demonstração usa dados fictícios e o proxy encaminha GET e HEAD sem cookies ou credenciais.

Para remover a integração, reverta as regras de `/reuse` e o link do modal no mesmo commit.

### Flui

`/flui/` encaminha a exportação web do Expo Router publicada em `https://flui-next.vercel.app/flui/`. A exportação usa o Google Maps configurado no projeto de origem. O prefixo inclui seus recursos e um service worker com escopo em `/flui/`. A CSP dessa rota permite os recursos do mapa e o script de hidratação do Expo. Se o Expo mudar esse script, confira o hash na próxima validação.

Para reverter a integração, retire o link do modal e as regras de `/flui`. A publicação do Flui na raiz usa o build separado do mesmo projeto.

### Estelar e Jardimental

`/estelar/` e `/jardimental/` encaminham os sites estáticos para os projetos Vercel `guicunha-estelar` e `guicunha-jardimental`. Cada projeto publica o próprio `dist/`. As rotas internas usam fragmentos. O mockup do Jardimental carrega `app.html` na mesma origem.

Ao alterar a lista de arquivos publicados, confira os padrões de caminhos no `vercel.json`. Para remover uma integração, retire as regras do prefixo, o link do modal e o rótulo correspondente em cada idioma.

### Inclusão de outro projeto

1. Reserve um prefixo próprio, conferindo páginas, arquivos estáticos, regras da Vercel e futuros caminhos do portfólio. Use uma publicação HTTPS acessível. O repositório de origem pode ser privado.
2. Confirme que a publicação suporta o prefixo. Caminhos relativos devem resolver sob o prefixo. Recursos com URL absoluta para a raiz, redirecionamentos de origem, callbacks e roteadores SPA exigem análise própria. Valide a página inicial e acessos diretos a subpáginas.
3. Revise quem pode publicar na origem, os scripts, cookies, armazenamento, service workers e integrações. Para autenticação, dados pessoais ou código que precise de isolamento, avalie um subdomínio com origem própria e cookies restritos ao host.
4. Em uma branch de testes, defina o redirecionamento da raiz sem barra, o rewrite de origem fixa e os cabeçalhos específicos do projeto. Preserve as regras existentes. Confira as respostas de erro e a política de indexação antes de preparar o link no modal.
5. Na prévia protegida, teste navegação, acesso direto, recarga, parâmetros, fragmentos, arquivos, console, teclado e telas estreitas. Compare o carregamento com a origem, observe `Cache-Control`, `Age` e `x-vercel-cache`, e estime o tráfego adicional pelo volume de respostas e requisições que passam pela Vercel.
6. Com aprovação, publique e confira os domínios com e sem `www`. A configuração atual redireciona `www.guicunha.com.br` para `guicunha.com.br` com 308, preservando o caminho. Manter `www` na barra do navegador exige uma decisão sobre o redirecionamento de domínio na Vercel.

### Reversão

Para retirar o piloto do código, reverta juntos o link do modal e as regras de `/sportsx` no `vercel.json`. A publicação original permanece disponível. Se a mudança já estiver em produção e precisar de reversão imediata, use **Instant Rollback** para o deploy de produção anterior, disponível no plano Hobby, e depois reverta os commits no Git. O rollback desativa a atribuição automática dos domínios de produção. Quando o deploy do código revertido estiver pronto, promova esse deploy a produção para retomar o fluxo normal.

Referências oficiais da Vercel: [rewrites externos](https://vercel.com/docs/routing/rewrites), [regras e transformações](https://vercel.com/docs/project-configuration/vercel-json#routes), [variáveis do Vite](https://vercel.com/docs/frameworks/frontend/vite#environment-variables), [consumo da CDN](https://vercel.com/docs/manage-cdn-usage) e [rollback](https://vercel.com/docs/instant-rollback).

## Branches e validação contínua

- `main`: referência de produção do projeto `guicunhasous-projects/portfolio` na Vercel, publicado em https://guicunha.com.br/.
- `testes`: desenvolvimento e validação; o workflow não publica essa branch.

O [workflow](.github/workflows/portfolio.yml) executa `npm ci`, TypeScript e build em pushes para `main` e `testes`, em pull requests destinados a `main` e por acionamento manual. A preparação e a publicação no GitHub Pages estão condicionadas à referência `main` e a eventos que não sejam pull requests.

A versão 2.26.5 adapta a altura dos painéis no desktop de acordo com o espaço disponível. A lista interna continua rolável e revela o começo dos projetos adicionais. Quando a altura é insuficiente ou o texto está ampliado, a página pode rolar.

Flui, Notare e ReUse usam variantes WebP de 900 × 450 e 1774 × 887 nas galerias. A primeira imagem também fornece as fontes da capa. A foto de perfil usa variantes de 480 e 800 px e mantém o arquivo de 1254 px para telas que exigem mais detalhe. Os componentes declaram `srcset` e `sizes` para o navegador escolher o arquivo.

## Experiências nos modais

Na versão 2.27.4, os modais abrem no estudo de caso com os elementos da página principal ocultos. O painel translúcido deixa o fundo aparecer nos temas padrão, e os tópicos são apresentados um abaixo do outro. O cabeçalho reúne os links de acesso ao projeto, código ou estudo de caso e o botão que inicia a demonstração. Abrir projeto leva ao endereço público em `guicunha.com.br`. A demonstração carrega sob demanda e aparece em uma moldura de iPhone (Flui, Estelar e Jardimental) ou MacBook (ReUse, Notare, SportsX e Iara Games).

As origens ficam em [experiencias.ts](src/data/experiencias.ts) e na diretiva `frame-src` em [index.html](index.html). O iframe usa sandbox sem liberação de popups, envio nativo de formulários ou navegação da janela principal. Só o Flui recebe permissão de geolocalização, sujeita à decisão do visitante e ao suporte do navegador. As aplicações mantêm a própria origem e podem usar armazenamento particionado pelo navegador. As políticas das rotas públicas continuam em `vercel.json`.

A prévia do Notare mostra uma captura da visão geral demonstrativa no MacBook. A versão interativa abre em nova aba porque a rota pública e a origem usam `frame-ancestors 'none'` e `X-Frame-Options: DENY`. Nos demais projetos as imagens substituem o iframe em caso de erro HTTP, tempo limite ou erro de carregamento. Navegadores enviam o evento de carga do iframe mesmo quando bloqueiam a página. A consulta HTTP detecta falhas de acesso na entrada. O link externo continua disponível se o aplicativo não responder após a carga.

Escape fecha o diálogo quando o foco está no portfólio. Aplicações de outra origem podem consumir essa tecla. O controle Voltar ao projeto também fica disponível na ordem de Tab após o iframe. O painel ocupa 80% da largura disponível e 90% da altura que sobra após reservar o espaço dos controles suspensos. O estudo de caso usa rolagem própria. Voltar ao estudo preserva a instância do iframe enquanto o modal está aberto. Páginas longas dos aplicativos mantêm sua própria rolagem.

## Limitações conhecidas

- A página depende de JavaScript para renderizar o conteúdo principal; não há renderização no servidor nem pré-renderização configurada.
- Os modais dependem de suporte nativo a `<dialog>`, `showModal()` e recursos modernos de CSS, incluindo unidades `dvh`. Não há polyfill configurado.
- Não há navegação por gestos de swipe nas galerias; a navegação manual usa os botões anterior e próxima.
- O contraste do rodapé foi conferido nos temas claro e escuro; os cálculos de cores não equivalem a uma auditoria completa de acessibilidade.

Antes de homologar uma versão, confira a rolagem e a ordem dos sete cards, seus modais, a rolagem até os links em telas baixas, a navegação das galerias, os cinco idiomas, os dois temas, o teclado e as preferências de movimento. Inclua telas estreitas e texto ampliado nos testes manuais.
