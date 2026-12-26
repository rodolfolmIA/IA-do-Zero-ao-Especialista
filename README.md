# IA do Zero ao Especialista

Aprenda a usar o Claude na prática, do primeiro pedido aos projetos da empresa. Curso independente, interativo e em português do Brasil.

![Capa do curso](v/boasvindas.jpg)

**Abrir o curso:** https://rodolfolmia.github.io/IA-do-Zero-ao-Especialista/

## O que tem aqui

- **44 aulas em 7 assuntos** (as 8 extras levam o selo Bônus):
  - **Primeiros passos:** Conheça o Claude; Modelos e esforço; Claude onde você está
  - **Pedir e conferir:** Pedir bem; Usar com juízo; Uma parte por vez; Boas práticas
  - **Ferramentas do dia a dia:** Projetos e memória; Criar com artifacts; Conectores e pesquisa; Skills; Delegar tarefas inteiras; Agentes
  - **Claude Duet:** Conheça o Claude Duet; Um dia com o Duet; O que pedir ao Duet; Duet com segurança
  - **Sistemas e programação:** Claude Code (duas aulas); GitHub do zero; Todos os recursos do GitHub; Claude dentro do GitHub; O que fazer com GitHub e Claude; Cloudflare do zero; Cloudflare com o Claude; O que fazer com Cloudflare e Claude; API, agentes e MCP; Microsoft 365; Google Workspace; Apps para Android e iPhone
  - **Segurança:** Segurança no uso diário; Golpes e ordens escondidas; Segurança em projetos e código; Publicar na internet com segurança; Implantar com segurança na empresa
  - **Claude na empresa:** Projetos de IA na empresa; Claude no Excel; Claude no Word e no PowerPoint; Outlook e os quatro juntos; Rotinas administrativas; Claude Duet no Office e no administrativo; Financeiro; Faturamento; Estoque
- **95 vídeos curtos**, com transcrição e perguntas no meio: Stella apresenta a teoria, e Vasco mostra os exemplos
- **16 ferramentas na Bancada:** a pessoa escreve o próprio caso e recebe a resposta na hora. Qual modelo e qual esforço usar, qual Claude abrir, o que falta no pedido, como repartir um projeto, que skills e agentes instalar, se um projeto do GitHub serve para o trabalho, que peças da Cloudflare usar, como escrever um agente, quanto conferir, o que pode colar, quanto a API custa por mês e outras. Nada do que ela escreve é guardado
- **A lista do mês:** as melhores skills, os melhores agentes e os melhores projetos do GitHub no momento, por tipo de trabalho. Cada ficha diz quando usar, o cuidado, por onde começar, o primeiro pedido e como saber se valeu. Nos projetos, diz também o que a licença deixa fazer. A lista é revista todo mês
- **Seis agentes prontos, em português,** que leem e apontam, sem a chave de mudar arquivo
- **Um método próprio**, os cinco passos da bancada: riscar, separar, provar, medir e assinar
- **Exercícios com gabarito**, quizzes, laboratórios interativos e um desafio final com 46 perguntas
- **Projeto final** avaliado por régua e certificado de curso livre
- **45 arquivos para adaptar:** planilhas de Excel com fórmulas, documentos de Word, modelos e códigos
- **Preços e limites** em uma página só, com data e fonte
- **Convites com aprovação:** quem administra convida por nome e e-mail, cada aluno pode enviar 2 convites por mês, e a entrada só vale depois da aprovação
- **Barra de progresso** em cada aula e a tela “Meu progresso”, com a opção de marcar a aula como assistida ou não assistida

## Como abrir

**No navegador:** pelo link do alto desta página. O site pede o e-mail do convite: só entra quem foi aprovado por quem administra o curso.

**No computador:** baixe o repositório em **Code, Download ZIP**, descompacte e abra o `index.html`. Não precisa instalar nada. A internet é usada para conferir o e-mail, para as fontes e para gerar os arquivos de Excel e Word.

**Progresso:** etapas, aulas marcadas e notas ficam no navegador e em uma planilha de quem administra o curso. O texto dos exercícios continua só no navegador. O guia da [entrada por e-mail e dos convites](acesso/LEIA.md) explica como funciona.

**Curso fechado:** este repositório e o site são públicos. Para só a sua turma entrar, siga o guia da [entrada protegida com o Cloudflare](acesso/CLOUDFLARE.md).

## Como manter em dia

Nome, autoria, personagens e avisos moram em `marca.js`. Modelos, preços, planos e limites moram em `fatos.js`, com data. Mudou algum deles? Dentro de `kit/`, rode:

```
node conferir.js
```

Ele lista cada vídeo, capa, planilha, imagem e texto que ficou para trás e dá o comando para refazer. As [instruções do kit](kit/LEIA.txt) explicam o resto.

O GitHub roda o mesmo conferidor a cada mudança. O resultado aparece na aba **Actions**, em “Conferir o curso”.

### A lista do mês

As skills e os agentes moram em `vitrine.js`, com a data da revisão. Os projetos do GitHub moram em `projetos.js`. Três papéis cuidam da lista:

1. **O robô vigia.** No dia 1 de cada mês, o GitHub visita a fonte de cada item e abre um aviso na aba **Issues**: o que mudou de versão, de licença ou de alcance, o que parou e o que apareceu de novo. Para rodar na hora: **Actions, Radar da lista do mês, Run workflow**.
2. **O Claude propõe.** Lê o aviso e as fontes, e escreve o que entra, o que sai e o que muda, com o motivo.
3. **Uma pessoa aprova.** O robô só avisa. A lista muda depois do “sim” de quem responde pelo curso.

O passo a passo está nas [instruções do kit](kit/LEIA.txt), em “A lista do mês”.

### Onde está cada coisa

| Arquivo | Conteúdo |
|---|---|
| `index.html` | a página |
| `marca.js` | nome, autoria, subtítulo, avisos, personagens e endereços |
| `fatos.js` | modelos, preços, planos, limites e prazos, com data e fonte |
| `regras.js`, `regras-mais.js`, `equipe.js`, `rede.js`, `bancada.js` | as 16 ferramentas da Bancada: as regras e a tela |
| `vitrine.js`, `projetos.js`, `lista.js` | a lista do mês: os dados e a tela |
| `agentes.js`, `equipe.js` | a aula de Agentes e os seis agentes prontos |
| `curso.js` | as 13 aulas principais, o guia e o desafio |
| `duet.js` | as 4 aulas do Claude Duet |
| `github.js` | as 4 aulas de GitHub |
| `cloudflare.js` | as 3 aulas de Cloudflare com o Claude |
| `seguranca.js` | as 5 aulas de Segurança |
| `labs.js` | os laboratórios de Segurança e o prédio da aula “Cloudflare do zero” |
| `escritorio.js` | as 5 aulas de Office, administrativo e Duet no escritório |
| `dicas.js` | a aula “Uma parte por vez”, os documentos de dicas e a tabela de bolso de modelo e esforço |
| `bonus.js` | as 8 aulas bônus, os assuntos, os exercícios, o glossário e as trilhas por perfil |
| `docs.js`, `planilhas.js` | os documentos, os códigos e as planilhas da biblioteca |
| `extras.js` | leitor de documentos, exercícios e simuladores |
| `paginas.js` | Preços e limites, projeto final, certificado, privacidade e sobre |
| `trilha.js` | barra de progresso, trilhas e “Meu progresso” |
| `acesso.js`, `config.js` | entrada por e-mail e painel do administrador |
| `convites.js` | convites: enviar, aceitar, aprovar e acompanhar |
| `acesso/` | o código da planilha do Google e os guias |
| `videos.js`, `v/` | falas, tempos, capas e vídeos |
| `previa.png` | imagem que aparece quando alguém recebe o link |
| `kit/` | roteiros, conferidor, radar da lista do mês e programas para refazer os vídeos, as planilhas e a imagem do link |
| `.github/workflows/` | os dois robôs: um confere o curso a cada mudança, e o outro visita as fontes da lista todo mês |

## Avisos

- Curso independente. Não é produzido, patrocinado nem certificado pela Anthropic. Claude e Anthropic são marcas da Anthropic, PBC, citadas apenas para identificar a ferramenta ensinada.
- Os textos são originais, e cada aula aponta para as páginas oficiais que serviram de fonte.
- As skills, os agentes e os projetos da lista do mês são de quem os criou, cada um com a própria licença. O curso indica e aponta para a fonte, sem copiar. Só os seis agentes da casa foram escritos aqui.
- As pessoas, as empresas e os números dos casos são inventados. A narração usa voz sintética.
- Preços, planos e regras mudam. O conteúdo foi conferido em 26/12/2026.
- O certificado é de curso livre. O curso não promete emprego, renda nem certificação oficial, e não substitui orientação contábil, fiscal, jurídica ou de segurança da informação.
- O código do Google que aparece na aula foi testado só em simulação, e a fórmula do Power Apps não foi executada. A receita do GitHub Actions teve só a sintaxe conferida. Teste com dados fictícios antes de usar. O conector de consulta das aulas de Cloudflare foi testado em um simulador, no computador, e não em uma conta de verdade. O código da entrada por e-mail já roda no site, e o dos convites foi testado em simulação.

## Direitos e créditos

© 2026 Rodolfo Martins. Todos os direitos reservados. Veja o que pode e o que não pode em [LICENSE](LICENSE). Vozes, bibliotecas e fontes de terceiros estão em [CREDITOS.md](CREDITOS.md).
