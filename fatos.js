// FATOS QUE MUDAM: modelos, preços, planos, limites e prazos. Este é o único lugar do curso com preço de ferramenta.
// Os vídeos não falam preço nem limite de plano: apontam para a página "Preços e limites" (#fatos), que lê este arquivo.
// Cada grupo tem data de conferência (visto) e fonte oficial. Passou de 31 dias, a página avisa e o conferir.js cobra.
// fichas: valores curtos usados nos textos, como {opus}, {api-opus} ou {apple-conta}. Mude aqui e o curso inteiro acompanha.
// motores e niveis: TODOS os modelos e TODOS os níveis de esforço. A aula "Modelos e esforço", a tabela de bolso e a ferramenta da bancada
// (regras.js) leem daqui, e o conferir.js cobra que nenhum fique de fora. Saiu ou entrou um modelo? Mude aqui primeiro.
// o (opcional): como a aula apresenta o grupo na frase "... desta aula ficam em uma página com data e fonte".
// usa: aulas que dependem do grupo. procura: expressões que o "node kit/conferir.js --fato <id>" usa para achar os textos a revisar.
(raiz=>{
// preço da API por milhão de tokens: [entrada, saída]
const api={haiku:['US$ 0,10','US$ 0,50'],sonnet:['US$ 2','US$ 10'],opus:['US$ 4','US$ 20'],fable:['US$ 8','US$ 40']};
// a mesma tabela em número, para a ferramenta que calcula o gasto do mês
const nu=s=>+s.replace(/[^\d,]/g,'').replace(',','.');
const FATOS={
validade:31,
// do mais leve ao mais capaz. nome: família. padrao: nível em que ele começa (posição em niveis). ant: versões anteriores que ainda funcionam
// acesso: como cada plano usa o modelo. sim, nao, credito (créditos à parte), metade (até metade do limite semanal) ou assento (depende do assento)
motores:[
  {k:'haiku',nome:'Haiku',padrao:1,ant:['4.5'],acesso:{gratuito:'sim',pro:'sim',max:'sim',equipe:'sim',api:'sim'}},
  {k:'sonnet',nome:'Sonnet',padrao:1,ant:['5.5','5','4.6'],acesso:{gratuito:'sim',pro:'sim',max:'sim',equipe:'sim',api:'sim'}},
  {k:'opus',nome:'Opus',padrao:1,ant:['5.5','5','4.8','4.7','4.6','4.5'],acesso:{gratuito:'nao',pro:'sim',max:'sim',equipe:'sim',api:'sim'}},
  {k:'fable',nome:'Fable',padrao:2,ant:['5.1','5'],acesso:{gratuito:'nao',pro:'credito',max:'metade',equipe:'assento',api:'sim'}}],
// [nome no aplicativo em português, nome na API e no Claude Code]
niveis:[['Baixo','low'],['Médio','medium'],['Alto','high'],['Muito alto','xhigh'],['Máximo','max']],
// preço da API em número, por milhão de tokens. grande: preço do Haiku quando o pedido passa de 100 mil tokens. lote: desconto do envio em lote
apiN:{...Object.fromEntries(Object.entries(api).map(([m,[e,s]])=>[m,[nu(e),nu(s)]])),grande:{haiku:[100000,.5,2.5]},lote:.5},
fichas:{
  opus:'Opus 5.6',fable:'Fable 5.2',sonnet:'Sonnet 5.6',haiku:'Haiku 5.5',mythos:'Mythos 5.2',
  'id-opus':'claude-opus-5-6','id-fable':'claude-fable-5-2','id-sonnet':'claude-sonnet-5-6','id-haiku':'claude-haiku-5-5',
  ...Object.fromEntries(Object.entries(api).map(([m,[e,s]])=>['api-'+m,`${e} de entrada e ${s} de saída`])),
  'acesso-haiku':'Todos os planos, inclusive o gratuito','acesso-sonnet':'Todos os planos, inclusive o gratuito','acesso-opus':'Planos pagos. Em empresas, quem administra define os modelos liberados','acesso-fable':'Max, Ultra e assentos premium: até metade do limite semanal. Pro e assentos padrão: créditos à parte',
  'play-conta':'US$ 25','apple-conta':'US$ 99','play-teste':'12 pessoas por 14 dias seguidos','gh-actions':'US$ 12','duet-paises':'153','anpd-prazo':'3 dias úteis','jv-plano':'nos planos pagos','jv-gratis':'um aplicativo só','li-max':'3.000','li-agenda':'de 10 minutos a 3 meses antes'},
grupos:[
{id:'planos-pessoa',t:'Planos para uma pessoa',visto:'24/12/2026',usa:['conheca','modelos','lugares'],procura:['plano gratuito','planos? pagos?','Pro, Max','no Pro\\b'],
  cab:['Plano','Preço por mês','O que acrescenta'],
  lin:[
    ['Free','Grátis','Conversa, busca na web, arquivos, memória, skills, conectores e artifacts. Haiku e Sonnet. Até cinco projetos'],
    ['Pro','US$ 20, ou US$ 17 no plano anual','Mais uso, Opus, projetos sem limite de cinco, Pesquisa, tarefas agendadas, Claude Code, Duet, Chrome, Office e Google Workspace. Fable com créditos à parte'],
    ['Max','US$ 100','Cinco vezes o uso do Pro. Fable incluído, até metade do limite semanal. Crédito de US$ 100 por mês para usar na API'],
    ['Ultra','US$ 200','Dez vezes o uso semanal do Pro e, com a conta verificada, sem o limite de cinco horas. Fable incluído, até metade do limite semanal. Crédito de US$ 200 por mês para usar na API']],
  nota:'Preços em dólar, sem impostos. O valor em reais aparece na hora de assinar.',
  fonte:[['Planos e preços do Claude','https://claude.com/pricing']]},
{id:'planos-empresa',t:'Planos para equipes e empresas',visto:'24/12/2026',usa:['organizacao','lugares','seguranca-empresa'],procura:['Team','Enterprise'],
  cab:['Plano','Preço por pessoa, por mês','O que acrescenta'],
  lin:[
    ['Team, assento padrão','US$ 25, ou US$ 20 no plano anual','De 2 a 150 pessoas. Tudo do Claude, com mais uso que o Pro, cobrança central, login único (SSO), projetos compartilhados e Claude Tag no Slack'],
    ['Team, assento premium','US$ 125, ou US$ 100 no plano anual','Cinco vezes o uso do assento padrão. Fable incluído, até metade do limite semanal'],
    ['Enterprise','US$ 20, mais o uso cobrado como na API','Contrato anual, a partir de 20 assentos. Papéis e permissões finas, registro de auditoria, entrada e saída automática de pessoas (SCIM) e prazo próprio de guarda dos dados']],
  nota:'Preços em dólar, sem impostos. No Team e no Enterprise, o padrão é não treinar modelos com as suas conversas. No Team, cada assento soma crédito mensal para a API: US$ 20 no padrão e US$ 100 no premium, até US$ 500 por mês.',
  fonte:[['Planos e preços do Claude','https://claude.com/pricing'],['Papéis no Team e no Enterprise','https://support.claude.com/en/articles/9267276-roles-and-permissions']]},
{id:'recursos',t:'O que cada plano inclui',visto:'24/12/2026',usa:['conheca','lugares','projetos','artifacts','code','office-excel','office-outlook','github-claude'],procura:['todos os planos','qualquer plano','plano pago','planos pagos'],
  cab:['Recurso','Onde existe'],
  lin:[
    ['Memória, skills, conectores, voz e artifacts','Todos os planos, inclusive o gratuito'],
    ['Modo incógnito','Todos os planos'],
    ['Projetos','Gratuito: até cinco. Pagos: sem esse limite'],
    ['Pesquisa, tarefas agendadas e Claude Code','Planos pagos'],
    ['Claude in Chrome','Planos pagos, no Google Chrome de computador'],
    ['Claude no Excel, Word, PowerPoint e Outlook','Planos pagos. Funciona no navegador, no Windows e no Mac, com Microsoft 365. Não funciona no Office 2016 e 2019 nem no celular'],
    ['Claude no Google Workspace','Planos pagos, em teste (beta)'],
    ['Conector do Microsoft 365 e do GitHub','Todos os planos. Na empresa, a TI pode precisar liberar'],
    ['Claude Tag, no Slack','Team e Enterprise'],
    ['Login único (SSO)','Team e Enterprise'],
    ['Registro de auditoria, papéis finos, SCIM e prazo próprio de guarda','Enterprise']],
  fonte:[['Comparação de recursos por plano','https://claude.com/pricing'],['Claude no Microsoft 365','https://claude.com/docs/office-agents/overview'],['Claude no Google Workspace','https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides']]},
{id:'modelos',t:'Modelos e preços da API',visto:'24/12/2026',usa:['modelos','api'],procura:['Opus \\d','Fable \\d','Sonnet \\d','Haiku \\d','milhão de tokens','crédito por mês'],
  cab:['Modelo','Perfil','Entrada, por milhão de tokens','Saída, por milhão de tokens'],
  lin:[
    ['{haiku}','O mais rápido, para volume',...api.haiku],
    ['{sonnet}','Rápido e equilibrado',...api.sonnet],
    ['{opus}','Ponto de partida para trabalho',...api.opus],
    ['{fable}','O mais capaz',...api.fable]],
  nota:'No {haiku}, pedidos com mais de 100 mil tokens custam US$ 0,50 de entrada e US$ 2,50 de saída. Em lote (batch), a API cobra metade. A API é uma conta à parte do aplicativo. Max, Ultra e Team ganham um crédito por mês para ela, que precisa ser ativado nas configurações de cobrança.',
  fonte:[['Preços da API','https://claude.com/pricing#api'],['Visão geral dos modelos','https://platform.claude.com/docs/en/models/overview'],['Fable no seu plano','https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan'],['Crédito mensal para a API','https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans']]},
{id:'esforco',t:'Os cinco níveis de esforço',visto:'25/12/2026',usa:['modelos','code','api'],procura:['esforço (?:baixo|médio|alto|muito alto|máximo)','cinco níveis','/effort'],
  cab:['No aplicativo','Na API e no Claude Code','O que muda','Quando usar'],
  lin:[
    ['Baixo','low','O mais rápido e econômico. Pensa pouco e confere pouco','Pergunta curta, ajuste de texto, item simples em grande volume'],
    ['Médio','medium','Equilíbrio entre qualidade e gasto','O trabalho do dia a dia. É o ponto de partida do Haiku, do Sonnet e do Opus'],
    ['Alto','high','Usa quanto a tarefa precisar: pensa mais, abre mais arquivos, confere','Raciocínio difícil, código difícil, erro que custa caro. É o ponto de partida do Fable'],
    ['Muito alto','xhigh','Feito para trabalho longo, de muitas etapas','Programação e tarefas de agente com mais de 30 minutos'],
    ['Máximo','max','A maior capacidade do modelo, com mais espera e mais gasto','O mais difícil, quando acertar vale mais que o tempo']],
  nota:'No menu do aplicativo, o nível recomendado para cada modelo aparece marcado como “Padrão”. No Claude Code, todos os modelos atuais começam no Médio, inclusive o Fable. Nos quatro modelos atuais, o pensamento fica sempre ligado no aplicativo: quem regula é o esforço. O mesmo nome não quer dizer a mesma quantidade de trabalho em modelos diferentes. Em empresas, quem administra pode desligar modelos e níveis.',
  fonte:[['Qual modelo usar, na central de ajuda, em português','https://support.claude.com/pt/articles/8664678-which-claude-model-should-i-use'],['Esforço, na documentação da API','https://platform.claude.com/docs/en/build-with-claude/effort'],['Modelo e esforço no Claude Code','https://code.claude.com/docs/en/model-config']]},
{id:'modelos-anteriores',t:'Modelos anteriores que ainda funcionam',visto:'28/12/2026',usa:['modelos','api'],procura:['modelos? anterior(?:es)?'],
  cab:['Família','Versões anteriores','Esforço que aceitam'],
  lin:[
    ['Haiku','4.5','Não tem ajuste de esforço. Lê até 200 mil tokens, contra 1 milhão dos atuais'],
    ['Sonnet','5.5, 5 e 4.6','Os cinco níveis. O 4.6 não tem o Muito alto'],
    ['Opus','5.5, 5, 4.8, 4.7, 4.6 e 4.5','Os cinco níveis. O 4.6 não tem o Muito alto, e o 4.5 vai só até o Alto. O 4.5 sai da API em 22/01/2027: quem usa deve passar para o {opus}'],
    ['Fable','5.1 e 5','Os cinco níveis'],
    ['Mythos','5.2, 5.1 e 5','Só para organizações verificadas pela Anthropic. O 5.2 tem as mesmas capacidades do {fable}']],
  nota:'No aplicativo, parte deles fica em “Mais modelos”. Vale usar um anterior quando um trabalho já foi testado nele e a troca ainda não foi medida. Para tarefa nova, comece pelos atuais.',
  fonte:[['Visão geral dos modelos','https://platform.claude.com/docs/en/models/overview'],['Qual modelo usar, na central de ajuda, em português','https://support.claude.com/pt/articles/8664678-which-claude-model-should-i-use'],['Esforço, na documentação da API','https://platform.claude.com/docs/en/build-with-claude/effort'],['Modelos com data para sair da API','https://platform.claude.com/docs/en/about-claude/model-deprecations']]},
{id:'memoria',t:'Memória e instruções: onde cada coisa fica',visto:'25/12/2026',usa:['projetos'],procura:['Seu Claude','memória da conta','memória geral'],
  cab:['O quê','Onde fica','Onde vale'],
  lin:[
    ['Instruções suas','Configurações, Seu Claude, campo “Instruções”. No menu antigo: Conta, “Instruções para Claude”','Em todas as conversas'],
    ['Memória da conta','Peça na conversa: “lembre disto”. Para ler, corrigir ou apagar: Configurações, Seu Claude, “Memória do Claude”, Abrir','Nas suas conversas e também dentro dos projetos'],
    ['Memória do projeto','É salva no projeto enquanto você trabalha nele. Para separar: na página do projeto, em Memória, desligue “Usar memória da conta”','No projeto. Com a memória ligada, ele também pode citar fora dali. Um projeto não usa a memória de outro'],
    ['Instruções do projeto','Na página do projeto, botão “Definir instruções do projeto”','Só nas conversas daquele projeto'],
    ['Conversa sem memória','Botão +, desligue a memória antes da primeira mensagem. Ou abra no modo incógnito','Só naquela conversa']],
  nota:'No Team e no Enterprise, quem administra decide se a memória fica disponível.',
  fonte:[['Memória e busca nas conversas, na central de ajuda, em português','https://support.claude.com/pt/articles/11817273'],['Personalização: instruções, projetos e habilidades','https://support.claude.com/pt/articles/10185728'],['Criar e gerenciar projetos','https://support.claude.com/pt/articles/9519177']]},
{id:'skills',t:'Skills: o que o arquivo precisa ter e onde enviar',visto:'25/12/2026',usa:['skills'],procura:['SKILL\\.md','upload de uma habilidade','64 letras'],
  cab:['Assunto','Como está hoje'],
  lin:[
    ['Nome no menu','Em português, o aplicativo chama skill de “habilidade”'],
    ['Planos','Todos, inclusive o gratuito'],
    ['Antes de tudo','Em Configurações, Recursos, ligue “Execução de código e criação de arquivos”. No menu novo, o nome é “Criar e editar arquivos”'],
    ['Nome da skill','Até 64 letras: minúsculas sem acento, números e hifens. Não pode ter “claude” nem “anthropic”'],
    ['Descrição','Até 1.024 letras, em terceira pessoa. Diz o que a skill faz e quando usar'],
    ['Arquivo para enviar','Um .zip com uma pasta dentro. A pasta tem o mesmo nome da skill e guarda o SKILL.md'],
    ['Onde enviar','Na barra lateral, abra Plugins, Adicionar e “Fazer upload do plugin”. No menu antigo: Personalizar, Habilidades, botão + e “Fazer upload de uma habilidade”'],
    ['Na equipe','No Team e no Enterprise dá para compartilhar, depois que quem administra liberar. Quem recebe só lê']],
  fonte:[['Usar skills, na central de ajuda, em português','https://support.claude.com/pt/articles/12512180-use-skills-in-claude'],['Criar uma skill','https://support.claude.com/pt/articles/12512198-creating-custom-skills'],['Regras do arquivo, na documentação','https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices']]},
{id:'agentes',t:'Agentes e plugins: onde funcionam e quanto gastam',visto:'26/12/2026',usa:['agentes','skills','code-avancado'],procura:['\\.claude/agents','upload do plugin','4 vezes','15 vezes'],
  cab:['Assunto','Como está hoje'],
  lin:[
    ['Onde os agentes funcionam','No Claude Code e nas tarefas do aplicativo. No chat comum, uma conversa nova faz o mesmo papel'],
    ['O que já vem pronto','No Claude Code: Explore e Plan, que leem sem mudar arquivos, e um de uso geral'],
    ['O mínimo do arquivo','Nome e descrição. Sem a linha das chaves, o agente recebe todas as da conversa'],
    ['Onde guardar no Claude Code','Em .claude/agents/, para um projeto. Em ~/.claude/agents/, para todos os seus'],
    ['Como chamar','Diga o nome no pedido: “use o agente conferente”. No Claude Code também vale @agent-conferente'],
    ['Onde enviar um pacote','Em Plugins, Adicionar e “Fazer upload do plugin”. Vale a pasta, o .zip ou o .plugin, com até 5.000 arquivos e 200 MB'],
    ['Atualização','Plugin do catálogo do Claude se atualiza sozinho. O que você enviou fica igual, até você enviar outro'],
    ['Como desligar','O plugin se desliga inteiro. Não há botão para uma skill só dentro dele'],
    ['Quanto gasta','Em uma medida publicada pela Anthropic em 2025, um agente gastou cerca de 4 vezes o texto de uma conversa comum. Vários juntos, cerca de 15 vezes'],
    ['Agentes que conversam entre si','Os times de agentes do Claude Code ainda são experimentais e vêm desligados']],
  nota:'O gasto dos agentes sai do limite do seu plano. Em uma tarefa grande, peça antes: “diga quantos agentes você vai usar e por quê”.',
  fonte:[['Agentes no Claude Code','https://code.claude.com/docs/en/sub-agents'],['Plugins: o que funciona em cada lugar e os limites','https://claude.com/docs/plugins/platform-support'],['Plugins no aplicativo, na central de ajuda, em português','https://support.claude.com/pt/articles/13837440'],['Vários agentes em pesquisa: o gasto medido','https://www.anthropic.com/engineering/multi-agent-research-system'],['Times de agentes','https://code.claude.com/docs/en/agent-teams']]},
{id:'duet',t:'Claude Duet',visto:'28/12/2026',usa:['duet','duet-dia','duet-seguranca'],procura:['153 países','150 países','claude\\.ai/duet','limite semanal'],
  cab:['Assunto','Como está hoje'],
  lin:[
    ['Planos','Pro, Max, Ultra e Team, sem custo à parte. No Enterprise, a empresa pede acesso. O gratuito não tem'],
    ['Países','{duet-paises}, contando o Brasil. Vale o país de cobrança do plano. Portugal e o resto da Europa ainda esperam'],
    ['Aparelhos','iPhone, Android e Mac com chip da Apple. No Windows, pelo navegador, em claude.ai/duet'],
    ['Limite de uso','O mesmo do plano. Resumo da manhã e verificações contam no limite semanal, e não no de cinco horas'],
    ['Modelo e esforço','No Pro, no Max e no Ultra, você escolhe em Configurações. No Team e no Enterprise, só se a empresa permitir. O Fable aparece no Max, no Ultra e na maioria das vagas Premium do Team'],
    ['Compras','Com a carteira Link, nos planos Pro, Max e Ultra. O Brasil está na lista']],
  fonte:[['Guia oficial do Claude Duet','https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'],['Claude Duet para Mac','https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac']]},
{id:'dados',t:'Quanto tempo os seus dados ficam guardados',visto:'24/12/2026',usa:['fluencia','boas-praticas','seguranca-diaria','seguranca-empresa'],procura:['30 dias','5 anos','cinco anos','28 dias','180 dias'],
  cab:['O quê','Prazo'],
  lin:[
    ['Conversa que você apaga','Some do histórico na hora e dos sistemas em até 30 dias'],
    ['Conversas usadas para treinar modelos, se você permitir (planos pessoais)','Até 5 anos'],
    ['Conversa no modo incógnito','30 dias. Não vai para o histórico, para a memória nem para o treinamento'],
    ['Sessão aberta em um aparelho','28 dias desde o último uso'],
    ['Registro de auditoria (Enterprise)','Até 180 dias. Mostra quem fez o quê, sem o texto das conversas']],
  nota:'A escolha sobre treinamento fica em Configurações, Privacidade. No Team, no Enterprise e na API, o padrão é não treinar.',
  fonte:[['Política de privacidade','https://www.anthropic.com/legal/privacy'],['Treinamento e prazo de guarda','https://www.anthropic.com/news/updates-to-our-consumer-terms'],['Chats incógnito','https://support.claude.com/en/articles/12260368-use-incognito-chats'],['Quanto dura uma sessão','https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions'],['Registro de auditoria','https://support.claude.com/en/articles/9970975-access-audit-logs']]},
{id:'github',t:'GitHub, no plano gratuito',visto:'24/12/2026',usa:['github','github-recursos','github-claude','publicar-seguro'],procura:['plano Free','US\\$ 12','500 MB','60 horas'],
  cab:['Recurso','Repositório público','Repositório privado'],
  lin:[
    ['Actions, o robô','Grátis','{gh-actions} de uso por mês'],
    ['Pages, o site','Sim, até 1 GB','Só nos planos pagos'],
    ['Regras de proteção e CODEOWNERS','Sim','Só nos planos pagos'],
    ['Issues e Projects','Sim','Sim'],
    ['Codespaces','60 horas por mês na máquina de 2 núcleos','A mesma cota'],
    ['Packages','Grátis, em pacote público','500 MB guardados e 1 GB baixado por mês']],
  nota:'O Pages não pode hospedar loja nem serviço pago, e não serve para senha ou dado de cartão. O site publicado é público mesmo quando o repositório é privado, a não ser em alguns planos de empresa.',
  fonte:[['Planos do GitHub','https://docs.github.com/get-started/learning-about-github/githubs-plans'],['Uso incluído em cada plano','https://docs.github.com/billing/reference/product-usage-included'],['Limites do Pages','https://docs.github.com/pages/getting-started-with-github-pages/github-pages-limits']]},
{id:'cloudflare',t:'Cloudflare: o que cabe no plano gratuito',visto:'26/12/2026',usa:['cloudflare','cloudflare-claude','cloudflare-ideias','publicar-seguro'],procura:['Cloudflare','Workers','erro 1027','erro 1103','trycloudflare'],
  cab:['Peça','Sem pagar','Quando passa'],
  lin:[
    ['Páginas prontas','Visitas sem limite. Até 20 mil arquivos por versão, com 25 MB cada','Arquivo maior vai para o R2'],
    ['Worker','100 mil visitas por dia, com 10 milésimos de segundo de trabalho em cada uma','A visita recebe o erro 1027 até as 21h de Brasília, quando o dia vira'],
    ['D1, os registros','5 GB na conta, em até 10 bancos de 500 MB. Por dia, 5 milhões de linhas lidas e 100 mil gravadas. O banco volta no tempo em até 7 dias','Os pedidos ao banco falham até as 21h. O que estava gravado continua lá'],
    ['R2, os arquivos','10 GB por mês, 1 milhão de gravações e 10 milhões de leituras. Baixar não paga. O cadastro pede um meio de pagamento','Cobra o que passar. Por GB no mês, US$ 0,0185 para quem assina a partir de 01/01/2027. Quem já assinava paga US$ 0,015 até 15/03/2027'],
    ['KV, os avisos','100 mil leituras e mil gravações por dia','Os pedidos falham até as 21h'],
    ['Access, a lista de convidados','Até 50 pessoas. O cadastro pede um meio de pagamento, e o plano gratuito não cobra','Plano pago, por pessoa'],
    ['Código por e-mail, no Access','Vale 10 minutos e só serve uma vez. Em conta nova, ligue antes o One-time PIN','Quem não está na lista não recebe nada'],
    ['Turnstile, a catraca','20 catracas, com 10 endereços cada, e conferências sem limite','Só no plano de empresa'],
    ['E-mail','Receber, sem limite. Enviar, só para os endereços que você confirmou','No plano pago, 3 mil envios por mês. Depois, US$ 0,35 a cada mil'],
    ['Horário marcado','5 despertadores na conta','O plano pago aceita mais'],
    ['Publicar pelo GitHub','3 mil minutos por mês, uma publicação por vez','No plano pago, 6 mil minutos'],
    ['Registros de visita e erro','Guardados por 7 dias, até 500 MB por dia','Para de anotar até as 21h'],
    ['Drop','Mil arquivos, com 5 MB cada, no ar por uma hora e sem conta','Com o Claim, a página passa para a sua conta'],
    ['Plano pago do Workers','A partir de US$ 5 por mês, com 10 milhões de visitas','US$ 0,30 a cada milhão a mais']],
  nota:'O dia da Cloudflare vira à meia-noite no horário de Greenwich, 21h em Brasília. No plano pago, o limite de gasto vale para o Worker, e não para D1, R2, KV e e-mail. Por isso, ligue também o aviso de gasto, que olha a conta inteira, mas só avisa.',
  fonte:[['Limites do Workers','https://developers.cloudflare.com/workers/platform/limits/'],['Preços do Workers, D1 e KV','https://developers.cloudflare.com/workers/platform/pricing/'],['Preços do R2','https://developers.cloudflare.com/r2/pricing/'],['Zero Trust e Access','https://developers.cloudflare.com/cloudflare-one/setup/'],['Código por e-mail (one-time PIN)','https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/'],['Turnstile','https://developers.cloudflare.com/turnstile/plans/'],['E-mail','https://developers.cloudflare.com/email-service/platform/pricing/'],['Publicar pelo GitHub','https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/'],['Registros','https://developers.cloudflare.com/observability/pricing/'],['Limite de gasto','https://developers.cloudflare.com/billing/manage/spend-management/'],['Drop e conta temporária','https://developers.cloudflare.com/workers/platform/claim-deployments/']]},
{id:'lojas',t:'Lojas de aplicativos',visto:'24/12/2026',usa:['apps'],procura:['12 pessoas','doze pessoas','14 dias','catorze dias','Google Play'],
  cab:['Exigência','Google Play','App Store'],
  lin:[
    ['Conta de quem publica','{play-conta}, uma vez','{apple-conta} por ano'],
    ['Teste antes de publicar','Conta pessoal nova: {play-teste}','TestFlight, opcional'],
    ['Excluir a conta do usuário','No aplicativo e na web','Dentro do aplicativo']],
  fonte:[['Começar no Play Console','https://support.google.com/googleplay/android-developer/answer/6112435'],['Teste fechado no Google Play','https://support.google.com/googleplay/android-developer/answer/14151465'],['Programa de desenvolvedores da Apple','https://developer.apple.com/programs/']]},
{id:'google',t:'Google Apps Script',visto:'24/12/2026',usa:['google'],procura:['6 minutos','seis minutos','1\\.500','100 por dia','Apps Script'],
  cab:['Limite','Conta gratuita','Google Workspace'],
  lin:[
    ['Tempo de cada execução','6 minutos','6 minutos'],
    ['Destinatários de e-mail por dia','100','1.500']],
  fonte:[['Cotas do Apps Script','https://developers.google.com/apps-script/guides/services/quotas']]},
{id:'dividas',o:'Tetos, prazos e direitos',t:'Dívidas no Brasil: tetos, prazos e direitos',visto:'26/12/2026',usa:['dividas','orcamento'],procura:['cheque especial','rotativo','\\bCET\\b','Desenrola','superendividamento','mínimo existencial','antecipa(?:r|ção)'],
  cab:['Assunto','A regra','O que fazer com ela'],
  lin:[
    ['Cheque especial','Juro de no máximo 8% ao mês, para pessoa e MEI','8% ao mês dá 151,8% ao ano. Peça para trocar por um empréstimo com parcela'],
    ['Cartão: o rotativo','Só dura até o vencimento da fatura seguinte. Depois, o banco precisa oferecer parcelamento em condição melhor','Não deixe rolar sozinho: peça a condição por escrito'],
    ['Cartão: o teto','Juros e encargos do rotativo e do parcelamento da fatura não passam do valor original da dívida, desde janeiro de 2024','Uma fatura de R$ 1.000,00 não pode virar mais de R$ 2.000,00'],
    ['CET, o custo efetivo total','Precisa ser informado antes de contratar, em porcentagem ao ano, com juros, tarifas, impostos e seguros','Compare propostas pelo CET e pelo total, e não pela parcela'],
    ['Pagar antes','Quem adianta parcela ou quita tem desconto proporcional dos juros. Em contrato desde 10/12/2007, pessoa e microempresa não pagam tarifa por isso','Peça o valor para quitar hoje e compare com a soma das parcelas'],
    ['Levar a dívida para outro banco','O saldo do cartão, inclusive parcelado, também pode mudar de banco','Só mude se o total novo for menor'],
    ['Ver tudo o que está no seu CPF','Registrato, do Banco Central: relatório de graça, com conta gov.br prata ou ouro','Compare a lista com a sua'],
    ['Dívida que passou da conta','Superendividamento: um plano com todos os credores, em até 5 anos, com a primeira parcela em até 180 dias. Fica de fora o financiamento da casa e a dívida com garantia real','Procon, Defensoria Pública ou Cejusc do tribunal'],
    ['O que não pode ser tomado','O mínimo existencial, para as despesas básicas, é de R$ 600,00. O Supremo mandou rever esse valor todo ano','Confirme o valor do ano na hora de negociar'],
    ['Novo Desenrola para famílias','Terminou em 31/08/2026','Mensagem dizendo que ainda está aberto é sinal de golpe']],
  nota:'Vale para pessoa física no Brasil. Esta tabela não é orientação jurídica: para o seu caso, procure o Procon ou a Defensoria Pública.',
  fonte:[['Cheque especial (Resolução 4.765/2019)','https://normativos.bcb.gov.br/Lists/Normativos/Attachments/50875/Res_4765_v2_P.pdf'],['Rotativo do cartão (Resolução 4.549/2017)','https://normativos.bcb.gov.br/Lists/Normativos/Attachments/50330/Res_4549_v1_O.pdf'],['Teto do cartão e portabilidade (Lei 14.690/2023, voto do CMN)','https://normativos.bcb.gov.br/Votos/CMN/202367/Voto_do_CMN_67_2023.pdf'],['CET (Resolução 3.517/2007)','https://normativos.bcb.gov.br/Lists/Normativos/Attachments/48005/Res_3517_v4_P.pdf'],['Código de Defesa do Consumidor, artigo 52 (Procon-SP)','https://www.procon.sp.gov.br/wp-content/uploads/2025/02/CDC_2025.pdf'],['Antecipar empréstimo (Procon-SP)','https://www.procon.sp.gov.br/antecipacao-de-emprestimo/'],['Registrato','https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr'],['Superendividamento (cartilha do CNJ)','https://www.cnj.jus.br/wp-content/uploads/2022/08/cartilha-superendividamento.pdf'],['Mínimo existencial (Supremo, 2026)','https://noticias.stf.jus.br/postsnoticias/governo-federal-deve-revisar-anualmente-valor-do-minimo-existencial-em-negociacoes-de-superendividamento/']]},
// as seis primeiras linhas aparecem no laboratório do controle remoto, na ordem de casa.js: mude o texto, e não a ordem
{id:'tv',o:'Nomes e velocidades',t:'TV e internet: nomes dos ajustes e velocidades',visto:'26/12/2026',usa:['tv'],procura:['Auto Motion Plus','TruMotion','Motionflow','\\d+ Mbps','ESAQ','Anatel'],
  cab:['O que incomoda','Como se chama na sua marca','Bom saber'],
  lin:[
    ['Filme com cara de novela','Samsung: Auto Motion Plus ou Nitidez da Imagem. LG: TruMotion. Sony: Motionflow. TCL: Action Smoothing','O modo Filmmaker já vem sem esse efeito'],
    ['Imagem cortada nas bordas','LG: Proporção de tela, em 16:9 ou Original, com Just Scan ligado. Samsung: tamanho da imagem, na opção de ajustar à tela','Aplicativo de filme e decodificador têm um ajuste só deles'],
    ['Tela que escurece sozinha','Samsung: Otimização de Brilho e Redução de Brilho, em Energia. LG: Etapa de Economia de Energia','Na Samsung, o Modo Inteligente trava os outros ajustes. Desligue antes'],
    ['Voz baixa e música alta','LG: Clear Voice Pro, no modo de som. Samsung: Amplificar ou Amplificador de Voz Ativo','O da Samsung só funciona com o som saindo da própria TV'],
    ['Voz fora de hora','LG: Sincronizar tela e som. Samsung: Atraso do áudio, na saída digital','Em caixa de som Bluetooth, a Samsung avisa que não há ajuste que resolva'],
    ['Cor berrante e branco azulado','Troque o modo de imagem Dinâmico por Filme, Cinema ou Filmmaker. O nome muda, a ideia é a mesma','Dinâmico serve para sala muito clara. Filme, para sala escura'],
    ['Vídeo que trava','A Netflix pede 3 Mbps em HD, 5 em Full HD e 15 em 4K, para cada tela ligada','Meça ao lado da TV, e não ao lado do roteador'],
    ['Internet menor que a contratada','Aplicativos ESAQ e Anatel Qualidade, ou o site Brasil Banda Larga, todos de graça','O mínimo é 40% do contratado em cada medição e 80% na média do mês'],
    ['TV box','Só com a marca da Anatel e o número do certificado, que você confere no site da agência','A Anatel achou programa espião em mais de 1,8 milhão de aparelhos piratas no Brasil']],
  nota:'O caminho do menu muda com o ano da TV. Por isso a aula começa pela foto do menu. A Anatel prepara um canal oficial para testar a velocidade contratada, e as operadoras têm até 19/03/2027 para se adaptar.',
  fonte:[['Samsung: ajustes de imagem','https://www.samsung.com/us/support/answer/ANS10006969/'],['Samsung: a tela muda de brilho sozinha','https://www.samsung.com/hk_en/support/tv-audio-video/how-to-troubleshoot-if-the-screen-brightness-of-your-samsung-tv-changes-automatically-or-is-too-dark/'],['Samsung: atraso do áudio','https://www.samsung.com/africa_pt/support/tv-audio-video/how-to-troubleshoot-audio-delay/'],['Samsung: Amplificador de Voz Ativo','https://www.samsung.com/au/support/tv-audio-video/active-voice-amplifier-on-samsung-tvs/'],['LG: imagem cortada','https://www.lg.com/us/support/help-library/how-to-fix-a-zoomedin-picture-or-cutoff-text-on-your-lg-tv-CT10000018-20155399003922'],['LG: tela escura','https://www.lg.com/us/support/help-library/how-to-fix-a-dark-or-dim-picture-on-your-lg-tv--20155311256311'],['LG: ouvir melhor a voz','https://www.lg.com/us/support/help-library/lg-tv-how-to-hear-dialogue-clearly-when-background-music-is-loud--20155047763772'],['LG: som fora de hora','https://www.lg.com/us/support/help-library/lg-tv-troubleshooting-audio-and-video-out-of-sync-on-webos-60--20153130430724'],['Sony: Motionflow','https://www.sony.com/electronics/support/articles/00153243'],['Netflix: velocidade recomendada','https://help.netflix.com/en/node/306'],['Anatel: medir a internet','https://www.gov.br/anatel/pt-br/dados/qualidade/qualidade-dos-servicos-/duvidas-frequentes/velocidade-da-banda-larga/22'],['Anatel: TV box pirata','https://www.gov.br/anatel/pt-br/regulado/fiscalizacao/combate-a-pirataria/riscos-ao-utilizar-equipamentos-piratas']]},
{id:'casa',o:'Recursos e limites',t:'O Claude no celular e em casa',visto:'26/12/2026',usa:['app-familia','casa-carro','computador'],procura:['3D Builds','conector(?:es)? do (?:Gmail|Google)','Lembretes','modo de voz','ditado'],
  cab:['O quê','Como está hoje','Plano'],
  lin:[
    ['Ler o Gmail e criar evento no Google Agenda','Pelos conectores. Criar, mudar e enviar pedem a sua aprovação, no modo Manual','Todos, inclusive o gratuito'],
    ['Agenda, alarme e lembrete do próprio celular','No Android, cria evento, alarme e timer. No iPhone, cria evento e item em uma lista de Lembretes que já existe','Todos'],
    ['Falar em vez de digitar','Ditado em 60 línguas. O modo de voz fala português, em teste. Escolha a língua antes','Todos'],
    ['Foto e PDF na conversa','Até 20 arquivos por conversa. PDF de até 100 páginas é lido com as imagens. Acima disso, só o texto','Todos'],
    ['Claude 3D Builds','Em teste. Você descreve a peça, com medidas e foto, e ele entrega o arquivo para a impressora 3D','Pro, Max e Ultra'],
    ['Cartão do Claude na tela inicial, feito por você','Em teste. Android 12 ou mais novo, iPhone com iOS 26.4 ou mais novo','Pro, Max e Ultra'],
    ['Ligar o banco ao Claude','A área de finanças pessoais só funciona nos Estados Unidos. No Brasil, use o PDF do extrato','Não disponível aqui']],
  nota:'O que está em teste muda depressa. Se o botão não aparecer para você, atualize o aplicativo e confira o plano.',
  fonte:[['Conector do Gmail','https://claude.com/docs/connectors/google/gmail'],['Conector do Google Agenda','https://claude.com/docs/connectors/google/calendar'],['Claude com os aplicativos do Android','https://support.claude.com/en/articles/11869629-use-claude-with-android-apps'],['Claude com os aplicativos do iPhone','https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps'],['Ditado','https://support.claude.com/en/articles/10065434-use-dictation-on-claude-mobile'],['Modo de voz','https://support.claude.com/en/articles/11101966-use-voice-mode'],['Enviar arquivos','https://support.claude.com/en/articles/8241126-upload-files-to-claude'],['Claude 3D Builds','https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds'],['Finanças pessoais','https://support.claude.com/en/articles/18185620-use-personal-finance-in-claude']]},
{id:'pc',o:'Prazos e números',t:'Computador e celular: prazos, bateria e ajuda oficial',visto:'26/12/2026',usa:['computador'],procura:['Windows 10','Celular Seguro','ciclos','\\d+% livres'],
  cab:['O quê','Como está hoje','O que fazer'],
  lin:[
    ['Windows 10','O suporte acabou em 14/10/2025. O programa de atualizações de segurança para casa vai até 12/10/2027','Inscreva o aparelho: sem custo com a cópia das configurações ligada, com 1.000 pontos da Microsoft ou por US$ 30. Se ele aceitar, passe para o Windows 11'],
    ['Espaço livre no disco','A Microsoft recomenda deixar de 10% a 15% livres','Olhe em Configurações, Sistema, Armazenamento'],
    ['Bateria do notebook com Windows','O comando powercfg /batteryreport cria um relatório com a capacidade de fábrica e a de hoje','Divida a de hoje pela de fábrica'],
    ['Bateria do iPhone','Até o iPhone 14, guarda 80% depois de 500 ciclos. Do 15 em diante, depois de 1.000','Olhe em Ajustes, Bateria'],
    ['Celular perdido ou levado','O Celular Seguro, do governo, avisa bancos e operadoras de uma vez','Cadastre antes, com uma pessoa de confiança. Não substitui o boletim de ocorrência, e o governo não manda link']],
  nota:'O nome dos menus muda com a versão. Se não achar, peça ao Claude o caminho e diga a versão que aparece na tela.',
  fonte:[['Microsoft: segurança estendida do Windows 10','https://www.microsoft.com/pt-br/windows/extended-security-updates'],['Microsoft: espaço livre no disco','https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x24--ntfs-file-system'],['Microsoft: opções do powercfg','https://learn.microsoft.com/windows-hardware/design/device-experiences/powercfg-command-line-options'],['Apple: ciclos da bateria do iPhone','https://support.apple.com/pt-br/106348'],['Celular Seguro','https://www.gov.br/mj/pt-br/acesso-a-informacao/acoes-e-programas/celular-seguro']]},
{id:'anpd',t:'Vazamento de dados pessoais: prazos no Brasil',visto:'24/12/2026',usa:['seguranca-empresa'],procura:['três dias úteis','3 dias úteis','ANPD'],
  cab:['O que fazer','Prazo'],
  lin:[
    ['Comunicar a ANPD e as pessoas afetadas, quando houver risco ou dano relevante','{anpd-prazo} desde que a empresa soube que o incidente atingiu dados pessoais'],
    ['Completar as informações enviadas à ANPD','20 dias úteis'],
    ['Guardar o registro do incidente, mesmo sem comunicação','No mínimo 5 anos']],
  nota:'Empresas de pequeno porte podem ter prazo em dobro. Confirme com o encarregado de dados ou com um advogado: esta tabela não é orientação jurídica.',
  fonte:[['Resolução CD/ANPD nº 15, de 2024','https://www.legisweb.com.br/legislacao/?id=458235'],['LGPD, Lei 13.709 de 2018','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm']]}
]};
// {padrao-haiku}, {padrao-opus}...: o nível de esforço em que cada modelo começa
FATOS.motores.forEach(m=>FATOS.fichas['padrao-'+m.k]=FATOS.niveis[m.padrao][0]);
// data mais antiga entre os grupos: é ela que aparece no rodapé
const dia=s=>{const[d,m,a]=s.split('/').map(Number);return Date.UTC(a,m-1,d)};
FATOS.dia=dia;FATOS.visto=FATOS.grupos.map(g=>g.visto).sort((a,b)=>dia(a)-dia(b))[0];
FATOS.idade=(s,hoje=Date.now())=>Math.floor((hoje-dia(s))/864e5);
raiz.FATOS=FATOS;if(typeof module==='object')module.exports=FATOS;
})(typeof window==='object'?window:globalThis);
