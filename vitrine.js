// A LISTA DO MÊS: as melhores skills, conjuntos, agentes, times e projetos do GitHub, com motivo, cuidado e data. É a única fonte da lista:
// as aulas de Skills, de Agentes e de GitHub, a página #lista e as ferramentas "Monte o seu kit" e "Raio X do repositório" leem daqui.
// Os projetos do GitHub moram em projetos.js, com os campos explicados lá. Este arquivo junta os dois: carregue projetos.js antes.
// Quem muda: a revisão mensal, e só depois do "sim" de quem é dono do curso. O caminho está em kit/LEIA.txt, "A lista do mês".
// kit/radar.js vigia as fontes (campo rad) e avisa o que mudou. kit/vitrine.teste.js confere tudo antes de publicar.
//
// Cada item:
//   id, t (skill, conjunto, agente ou time), n (nome), de (quem faz), selo (anthropic, marca ou comunidade)
//   pap: o papel no kit (faz, confere ou guarda)          onde: app (site e aplicativo) e code (Claude Code)
//   alc: o alcance, veja ALC logo abaixo. Vazio = só orienta   proj: para que projetos serve, do mais para o menos
//   f: o que faz, em uma frase     pq: por que entrou na lista
//   r: Riscar, use quando…         s: Separar, o cuidado        p: Provar, o primeiro pedido        m: Medir, valeu se…
//   inst: cat (catálogo oficial), pac e rep (pacote de um repositório), zip, arq (arquivo de um agente) ou vem (já vem no Claude)
//   traz: o que há dentro. qt: quantas skills ou agentes. ex: números do dia (v versão que a pessoa instala, ins instalações, est estrelas, lic licença)
//   rad: o que o radar vigia (rep = repositório, cam = pastas ou arquivos, sabe = alcance que só parte do pacote tem e que o cuidado já explica)
(raiz=>{
const P=typeof module==='object'?require('./projetos.js'):raiz.PROJETOS; // os projetos do GitHub, com a régua e as licenças deles
const ALC={ // alcance: nome curto, o que quer dizer e o peso (0 leve, 3 pesado)
  orienta:['Só orienta','São instruções em texto. Não traz programa.',0],
  le:['Só lê','Procura e lê. Não muda nada.',0],
  web:['Busca na web','Traz conteúdo de fora. Peça a fonte.',1],
  muda:['Muda arquivos','Pode criar e alterar arquivos.',2],
  roda:['Roda programas','Executa código. Leia antes e use dados de teste.',2],
  conecta:['Conecta contas','Pode ligar a uma conta sua. Comece sem ligar nenhuma.',2],
  sempre:['Liga sozinho','Traz um gatilho automático, que roda em toda sessão mesmo quando você não chama.',3]};
const PROJ=[ // tipos de projeto, na ordem dos botões
  ['texto','Textos e comunicação'],['numero','Planilhas, finanças e dados'],['venda','Vendas e atendimento'],['gestao','Rotina, pessoas e processos'],
  ['estudo','Estudo e pesquisa'],['visual','Páginas, slides e visual'],['sistema','Sistemas e programação'],['criar','Ensinar o meu jeito ao Claude']];
const TIPO={skill:'Skill',conjunto:'Conjunto de skills',agente:'Agente',time:'Time de agentes',projeto:'Projeto'};
const PARTE={skill:'skills',conjunto:'skills',agente:'agentes',time:'agentes',projeto:'projetos'}; // em que parte da lista cada tipo fica
Object.assign(ALC,P.ALC);
const SELO={anthropic:'a própria criadora do Claude',marca:'empresa',comunidade:'comunidade',curso:'feita para este curso',grupo:'fundação ou associação'};
const PAPEL={faz:'Faz',confere:'Confere',guarda:'Guarda o seu jeito'};
const OFICIAL='anthropics/claude-plugins-official',TRAB='anthropics/knowledge-work-plugins',EXEMPLOS='anthropics/skills';
const of=(p,cam)=>({rep:OFICIAL,cam:[cam||'plugins/'+p]}),tr=p=>({rep:TRAB,cam:[p]}),exe=p=>({rep:EXEMPLOS,cam:['skills/'+p]});
// repositórios que também funcionam como loja: endereço, nome da loja e pacote
const LOJA={[EXEMPLOS]:'anthropic-agent-skills',[TRAB]:'knowledge-work-plugins','VoltAgent/awesome-claude-code-subagents':'voltagent-subagents','wshobson/agents':'claude-code-workflows'};

const V={
visto:'26/12/2026',      // última revisão da lista inteira
validade:40,             // dias até a página avisar que a lista passou da hora
mes:'dezembro de 2026',
comece:{skills:['office','skill-creator','doc-coauthoring','discernment-nudge','frontend-design','small-business'],agentes:['equipe-da-casa','embutidos','code-review','meeting-notes-synthesizer'],projetos:P.comece},

itens:[
/* ================= skills ================= */
{id:'skill-creator',t:'skill',n:'Skill Creator',de:'Anthropic',selo:'anthropic',pap:'guarda',alc:['roda'],onde:['app','code'],proj:['criar','gestao'],
 f:'Entrevista você, escreve a skill, testa com pedidos e melhora a descrição.',
 pq:'É a ferramenta oficial para criar as suas. Uma skill com o seu jeito vale mais que qualquer pronta.',
 r:'Você já fez a mesma tarefa três vezes e corrigiu os mesmos pontos.',
 s:'Roda programas para comparar versões, e os testes gastam mais uso. Para uma skill simples, diga que dispensa os testes longos.',
 p:'Quero uma skill que monta a ata da reunião de segunda. Me entreviste primeiro, uma pergunta por vez. Depois escreva, teste com três pedidos e me mostre onde errou.',
 m:'Em uma conversa nova, ela entra sozinha e você corrige menos que antes.',
 inst:{cat:'skill-creator'},ex:{lic:'Apache 2.0'},rad:of('skill-creator')},

{id:'doc-coauthoring',t:'skill',n:'Doc Co-Authoring',de:'Anthropic',selo:'anthropic',pap:'faz',alc:[],onde:['app','code'],proj:['texto','gestao'],
 f:'Escreve um documento com você em três etapas: contexto, uma seção por vez e teste com um leitor novo.',
 pq:'É a aula “Uma parte por vez” em forma de skill. O teste do leitor acha o que você esqueceu de explicar.',
 r:'Proposta, política, projeto: texto que alguém vai usar para decidir.',
 s:'Conte a história sem nome de cliente nem dado de pessoa. A etapa de contexto faz muitas perguntas: responda em tópicos.',
 p:'Vamos escrever juntos a política de reembolso de uma empresa de 40 pessoas. Quem lê é a equipe, no celular. Comece pelas perguntas de contexto.',
 m:'O leitor do teste entendeu tudo sem você explicar nada.',
 inst:{rep:EXEMPLOS,pac:'example-skills'},ex:{lic:'sem arquivo de licença na pasta'},rad:exe('doc-coauthoring')},

{id:'internal-comms',t:'skill',n:'Internal Comms',de:'Anthropic',selo:'anthropic',pap:'faz',alc:[],onde:['app','code'],proj:['texto','gestao'],
 f:'Formatos prontos de comunicado interno: situação da semana, boletim, perguntas frequentes e aviso de problema.',
 pq:'Resolve o texto que toda equipe escreve toda semana. É pequena e fácil de trocar pelo formato da sua empresa.',
 r:'Você escreve o mesmo tipo de aviso para a equipe ou para a diretoria.',
 s:'Os modelos seguem o tom de empresa dos Estados Unidos. Peça a versão do seu jeito e guarde.',
 p:'Escreva a situação da semana em progresso, planos e problemas. Progresso: 12 pedidos entregues e 1 atrasado. Plano: trocar o fornecedor de embalagem. Problema: falta aprovar o orçamento.',
 m:'Quem recebe decide sem perguntar “e o que eu faço com isso?”.',
 inst:{rep:EXEMPLOS,pac:'example-skills'},ex:{lic:'Apache 2.0'},rad:exe('internal-comms')},

{id:'discernment-nudge',t:'skill',n:'Discernment Nudge',de:'Anthropic',selo:'anthropic',pap:'confere',alc:[],onde:['app','code'],proj:['estudo','texto','numero','venda'],
 f:'Depois de uma resposta importante, acrescenta duas ou três perguntas para você conferir antes de usar.',
 pq:'É a única da lista que treina você, e não a resposta. Combina com a aula “Usar com juízo”.',
 r:'Você decide com base no que o Claude escreve: plano, estimativa, recomendação.',
 s:'Aparece no máximo uma vez por conversa, e não confere nada por você. Abrir a fonte continua sendo a sua parte.',
 p:'Estime quanto custa trocar 25 computadores de uma empresa e diga de onde tirou cada número.',
 m:'Uma das perguntas fez você abrir a fonte ou mudar um número.',
 inst:{rep:EXEMPLOS,pac:'discernment-nudge'},ex:{lic:'Apache 2.0'},rad:exe('discernment-nudge')},

{id:'frontend-design',t:'skill',n:'Frontend Design',de:'Anthropic',selo:'anthropic',pap:'faz',alc:[],onde:['app','code'],proj:['visual','sistema','venda'],
 f:'Faz páginas com cara própria: escolhe cor, letra e desenho antes de montar, e critica o resultado.',
 pq:'É a mais instalada do catálogo oficial e só orienta: não traz programa nenhum.',
 r:'Página de evento, portfólio, catálogo ou painel que precisa parecer seu.',
 s:'Cuida do visual, e não do conteúdo. Traga os textos, os preços e as fotos de verdade.',
 p:'Crie a página de uma oficina de cerâmica em Olinda, com horários, três turmas e um botão de inscrição. Antes de montar, me mostre o plano de cores e letras.',
 m:'Ao lado da versão feita sem a skill, alguém de fora escolhe esta.',
 inst:{cat:'frontend-design'},ex:{v:'1.1.1',ins:1134112,lic:'Apache 2.0'},rad:of('frontend-design')},

{id:'theme-factory',t:'skill',n:'Theme Factory',de:'Anthropic',selo:'anthropic',pap:'faz',alc:[],onde:['app','code'],proj:['visual','texto','venda'],
 f:'Dez temas prontos de cor e letra para slides, documentos e páginas.',
 pq:'Você escolhe vendo, e o conjunto inteiro sai com a mesma cara.',
 r:'O conteúdo está pronto, e o visual não.',
 s:'Se a empresa tem marca própria, entregue o guia dela no lugar dos temas.',
 p:'Aplique um tema nesta apresentação. Mostre as opções e espere a minha escolha. Não mude nenhum texto nem número.',
 m:'Os slides parecem do mesmo conjunto, e nenhum texto mudou.',
 inst:{rep:EXEMPLOS,pac:'example-skills'},ex:{lic:'Apache 2.0'},rad:exe('theme-factory')},

{id:'playground',t:'skill',n:'Playground',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['roda'],onde:['app','code'],proj:['visual','estudo','sistema'],
 f:'Monta uma página com controles: você mexe, vê na hora e copia o pedido pronto.',
 pq:'Transforma dúvida de gosto em botão. É a melhor saída para quem só sabe o que quer quando vê.',
 r:'Você não consegue descrever, mas reconhece quando aparece.',
 s:'Cria um arquivo e tenta abrir o navegador do computador. No aplicativo, peça que ela entregue como artifact.',
 p:'Faça um playground para eu escolher um cartão de visita: cores, tamanho da letra e posição do nome. Traga quatro pontos de partida.',
 m:'Você decidiu mexendo, sem escrever “um pouco mais para a esquerda”.',
 inst:{cat:'playground'},ex:{ins:64198,lic:'Apache 2.0'},rad:of('playground')},

{id:'grill-me',t:'skill',n:'Grill Me',de:'Matt Pocock',selo:'comunidade',pap:'confere',alc:[],onde:['code'],proj:['gestao','venda','estudo','sistema'],
 f:'Entrevista você sobre um plano, em rodadas de perguntas, com uma sugestão de resposta em cada uma.',
 pq:'É o caminho mais curto para achar o furo de um plano antes de gastar dinheiro com ele.',
 r:'Antes de contratar, lançar, mudar de sistema ou assinar.',
 s:'São muitas perguntas. As decisões continuam suas: discorde da sugestão e peça para parar quando bastar.',
 p:'/grill-me Quero abrir uma segunda loja em março. Me entreviste até não sobrar suposição no plano.',
 m:'Você mudou pelo menos uma decisão por causa de uma pergunta.',
 sem:'No aplicativo, cole a ideia: “Me entreviste sobre este plano, em rodadas de perguntas numeradas, com a sua sugestão em cada uma. Não faça nada até eu confirmar que terminamos.”',
 inst:{cat:'mattpocock-skills'},ex:{v:'1.3.1',est:357500,lic:'MIT'},rad:{rep:'mattpocock/skills',cam:['skills/productivity/grill-me','skills/productivity/grilling']}},

{id:'teach',t:'skill',n:'Teach',de:'Matt Pocock',selo:'comunidade',pap:'faz',alc:['muda','roda','web'],onde:['code'],proj:['estudo'],
 f:'Ensina um assunto em várias sessões, com aulas curtas, exercícios e registro do que você já sabe.',
 pq:'Usa duas técnicas que funcionam: lembrar sem olhar e espaçar as sessões.',
 r:'Você quer aprender algo em semanas, e não só tirar uma dúvida.',
 s:'Cria vários arquivos. Abra uma pasta só para isso e confira as fontes que ela escolheu.',
 p:'/teach Quero aprender a ler um balanço. Tenho um mercado pequeno e 20 minutos por dia.',
 m:'Uma semana depois, você explica o assunto sem olhar.',
 inst:{cat:'mattpocock-skills'},ex:{v:'1.3.1',est:357500,lic:'MIT'},rad:{rep:'mattpocock/skills',cam:['skills/productivity/teach']}},

{id:'web-design-guidelines',t:'skill',n:'Web Design Guidelines',de:'Vercel',selo:'marca',pap:'confere',alc:[],onde:['app','code'],proj:['visual','sistema'],
 f:'Confere o código da sua página com uma lista de regras de uso e acessibilidade e aponta arquivo e linha.',
 pq:'As regras vêm dentro da skill, em uma versão fixa. Ela não busca nada na internet.',
 r:'Antes de publicar um site ou um app.',
 s:'Olha o código, e não a tela aberta. Teste também no celular, com o dedo.',
 p:'Confira os arquivos da página de inscrição com as regras. Liste só o que impede alguém de usar.',
 m:'Cada problema tem arquivo e linha, e você confirma abrindo a página.',
 inst:{zip:'https://github.com/vercel-labs/agent-skills/raw/main/skills/web-design-guidelines.zip',ver:'https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines'},ex:{v:'1.1.0',est:36400,lic:'MIT, segundo a apresentação'},rad:{rep:'vercel-labs/agent-skills',cam:['skills/web-design-guidelines']}},

{id:'webapp-testing',t:'skill',n:'Webapp Testing',de:'Anthropic',selo:'anthropic',pap:'confere',alc:['roda'],onde:['code'],proj:['sistema'],
 f:'Abre o seu app em um navegador de teste, clica, tira fotos da tela e lê os erros.',
 pq:'Troca o “deve estar funcionando” por uma foto.',
 r:'Você mudou o app e quer prova.',
 s:'Roda programas no seu computador. Use dados inventados, e nunca a conta de um cliente.',
 p:'Teste o cadastro do app que está rodando em localhost:3000. Preencha com dados inventados, envie e me mostre a foto de cada passo.',
 m:'Você viu a tela do resultado, e não só a frase “passou”.',
 inst:{rep:EXEMPLOS,pac:'example-skills'},ex:{lic:'Apache 2.0'},rad:exe('webapp-testing')},

{id:'claude-md-management',t:'skill',n:'CLAUDE.md Management',de:'Anthropic',selo:'anthropic',pap:'guarda',alc:['muda','roda'],onde:['code'],proj:['sistema','criar'],
 f:'Dá nota de A a F ao CLAUDE.md do projeto e propõe as correções.',
 pq:'O CLAUDE.md vale para toda sessão. Uma linha velha ali atrapalha todos os dias.',
 r:'O Claude Code esquece as regras do projeto ou segue uma que já mudou.',
 s:'Só mexe no arquivo depois do seu sim. Leia linha por linha antes de aceitar.',
 p:'Avalie o CLAUDE.md deste projeto. Mostre a nota, o que está velho e o que falta. Não mude nada ainda.',
 m:'Você parou de repetir a mesma correção.',
 inst:{cat:'claude-md-management'},ex:{ins:287247,lic:'Apache 2.0'},rad:of('claude-md-management')},

{id:'claude-code-setup',t:'skill',n:'Claude Code Setup',de:'Anthropic',selo:'anthropic',pap:'guarda',alc:['roda'],onde:['code'],proj:['sistema','criar'],
 f:'Lê o seu projeto e sugere uma ou duas opções de cada tipo: skill, agente, hook e conector.',
 pq:'É o melhor começo para quem não sabe o que instalar: sugere pelo que existe na sua pasta e não muda nada.',
 r:'Projeto novo no Claude Code, ou velho e sem nenhum ajuste.',
 s:'Usa só comandos de leitura e pode buscar na web. Trate a resposta como sugestão e instale uma coisa por vez.',
 p:'Olhe este projeto e diga qual automação me pouparia mais trabalho. Escolha uma só e aponte o arquivo que prova.',
 m:'A sugestão cita um arquivo seu, e não um conselho que serve para todo mundo.',
 inst:{cat:'claude-code-setup'},ex:{ins:195067,lic:'Apache 2.0'},rad:of('claude-code-setup')},

/* ================= conjuntos ================= */
{id:'office',t:'conjunto',n:'Word, Excel, PowerPoint e PDF',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['roda'],onde:['app','code'],proj:['numero','texto','visual','gestao'],qt:4,
 f:'Cria e edita o arquivo de verdade: documento, planilha com fórmula, slides e PDF.',
 pq:'Já vem ligado para todo mundo. É o primeiro conjunto a aprender, porque não há o que instalar.',
 r:'Você quer o arquivo, e não o texto na conversa.',
 s:'Precisa da criação de arquivos ligada nas configurações. Abra a planilha e troque um valor para ver se a conta acompanha.',
 p:'Monte uma planilha com estas despesas, total por categoria e um gráfico. Use fórmulas, e não números digitados.',
 m:'A soma muda quando você troca um valor.',
 traz:[['docx','documentos do Word'],['xlsx','planilhas e fórmulas'],['pptx','apresentações'],['pdf','ler, juntar e preencher PDF']],
 inst:{vem:'No site e no aplicativo, já vem.',rep:EXEMPLOS,pac:'document-skills'},ex:{lic:'Apache 2.0'},rad:{rep:EXEMPLOS,cam:['skills/docx','skills/xlsx','skills/pptx','skills/pdf']}},

{id:'productivity',t:'conjunto',n:'Productivity',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['muda','conecta'],onde:['app','code'],proj:['gestao'],qt:4,
 f:'Lista de tarefas, memória do trabalho e um quadro para ver tudo.',
 pq:'Bom primeiro conjunto de escritório: funciona com arquivos de texto na sua pasta, sem conectar nada.',
 r:'As suas tarefas estão em cinco lugares diferentes.',
 s:'Guarda nomes, apelidos e projetos em um arquivo. Combine com a equipe o que pode ficar escrito.',
 p:'/start Coordeno o atendimento de uma clínica com seis pessoas. As prioridades da semana são a escala de janeiro, dois treinamentos e o estoque de material.',
 m:'Na segunda, ele sabe o que ficou aberto na sexta.',
 traz:[['/start','prepara a lista, a memória e o quadro'],['/update','revê o que parou'],['task-management','cuida da lista'],['memory-management','aprende nomes e siglas do trabalho']],
 inst:{cat:'productivity',rep:TRAB,pac:'productivity'},ex:{v:'1.3.1',lic:'Apache 2.0'},rad:tr('productivity')},

{id:'small-business',t:'conjunto',n:'Small Business',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['venda','gestao','numero'],qt:44,
 f:'Rotinas de empresa pequena: cobrança, caixa, estoque, contrato, clientes, redes e o plano da semana.',
 pq:'É o conjunto mais completo para quem toca o negócio quase sem ajuda. Nada é enviado, publicado nem pago sem o seu sim.',
 r:'Você cuida de tudo e quer saber por onde começar a semana.',
 s:'Impostos e folha de pagamento seguem as regras dos Estados Unidos: não use essas partes no Brasil. Essa conversa é com a contabilidade.',
 p:'Quero começar (get me started). Tenho uma padaria com oito pessoas, controlo tudo em planilha e ainda não vou conectar nenhuma conta.',
 m:'Uma rotina rodou duas semanas seguidas, e você corrigiu pouco.',
 traz:[['invoice-chase','cobra o que venceu'],['cash-flow-snapshot','mostra o caixa das próximas semanas'],['inventory-planner','diz o que repor'],['contract-review','lê contrato e aponta risco'],['monday-brief','abre a semana com o que importa']],
 inst:{cat:'small-business',rep:TRAB,pac:'small-business'},ex:{v:'1.35.4',lic:'Apache 2.0'},rad:tr('small-business')},

{id:'marketing',t:'conjunto',n:'Marketing',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['venda','texto'],qt:8,
 f:'Plano de campanha, conteúdo, sequência de e-mails, revisão da marca e relatório de resultado.',
 pq:'Cobre a campanha do plano ao resultado, e cada parte funciona sozinha com o que você colar.',
 r:'Lançamento, promoção ou calendário de conteúdo.',
 s:'Os números de mercado podem vir da web: peça a fonte. As ferramentas pagas que ele cita são opcionais.',
 p:'/campaign-plan Lançamento de um curso de costura em fevereiro. Verba de R$ 1.500, 600 seguidores e uma lista com 200 e-mails autorizados.',
 m:'O plano tem data, responsável e um número para acompanhar.',
 traz:[['/campaign-plan','plano com canais e datas'],['/draft-content','texto para cada canal'],['/email-sequence','série de e-mails'],['/brand-review','confere o tom'],['/performance-report','resultado e próximo passo']],
 inst:{cat:'marketing',rep:TRAB,pac:'marketing'},ex:{v:'1.2.0',lic:'Apache 2.0'},rad:tr('marketing')},

{id:'customer-support',t:'conjunto',n:'Customer Support',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['venda'],qt:5,
 f:'Separa os chamados por urgência, pesquisa, rascunha a resposta e escreve o artigo de ajuda.',
 pq:'A escala de urgência é clara, e a resposta sai como rascunho.',
 r:'A fila cresce, e as respostas se repetem.',
 s:'Tire nome, telefone e documento antes de colar. Quem envia é você.',
 p:'Separe estes oito chamados por urgência e rascunhe a resposta dos dois primeiros. Já tirei nome e telefone: [cole aqui].',
 m:'Você envia mais da metade dos rascunhos quase sem mexer.',
 traz:[['ticket-triage','urgência de 1 a 4'],['draft-response','rascunho da resposta'],['customer-research','procura o histórico'],['kb-article','vira artigo de ajuda'],['customer-escalation','passa o caso adiante com contexto']],
 inst:{cat:'customer-support',rep:TRAB,pac:'customer-support'},ex:{v:'1.3.0',lic:'Apache 2.0'},rad:tr('customer-support')},

{id:'operations',t:'conjunto',n:'Operations',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['gestao'],qt:9,
 f:'Põe processo no papel, compara fornecedor, planeja mudança, mede capacidade e escreve o relatório.',
 pq:'É o melhor par da aula “Rotinas administrativas com o Claude”: tudo termina em documento que outra pessoa consegue seguir.',
 r:'O processo está na cabeça de uma pessoa só.',
 s:'Conte como é hoje, e não como deveria ser. Depois peça a versão melhor.',
 p:'/process-doc Documente o recebimento de mercadoria de um mercado: quem confere, o que anota e o que faz quando falta item.',
 m:'Alguém novo segue o documento sem perguntar.',
 traz:[['/process-doc','processo com passos e donos'],['/vendor-review','avalia fornecedor'],['/change-request','planeja uma mudança'],['/runbook','roteiro para repetir'],['/status-report','situação para a diretoria']],
 inst:{cat:'operations',rep:TRAB,pac:'operations'},ex:{v:'1.3.0',lic:'Apache 2.0'},rad:tr('operations')},

{id:'finance',t:'conjunto',n:'Finance',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['numero'],qt:8,
 f:'Concilia contas, organiza o fechamento do mês e explica por que o número mudou.',
 pq:'A conciliação e a análise de variação servem em qualquer país e mostram a conta.',
 r:'O extrato e o controle não batem, ou a diretoria pergunta “por que subiu?”.',
 s:'Lançamentos, demonstrações e controles seguem normas dos Estados Unidos. No Brasil, isso fica com a contabilidade.',
 p:'/reconciliation Compare este extrato de novembro com o meu controle. Liste cada diferença com data e valor. Não ajuste nada.',
 m:'Toda diferença tem explicação ou virou pergunta.',
 traz:[['/reconciliation','compara duas fontes'],['/variance-analysis','explica a mudança'],['close-management','roteiro do fechamento']],
 inst:{cat:'finance',rep:TRAB,pac:'finance'},ex:{v:'1.3.0',lic:'Apache 2.0'},rad:tr('finance')},

{id:'human-resources',t:'conjunto',n:'Human Resources',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['gestao'],qt:9,
 f:'Integra gente nova, prepara entrevista, organiza avaliação e responde pela política da casa.',
 pq:'O plano de integração e o roteiro de entrevista saem prontos para adaptar.',
 r:'Gente chegando, vaga aberta ou época de avaliação.',
 s:'Férias, jornada e contrato seguem regras de fora: confira com a CLT. Dado de saúde e avaliação com nome ficam de fora.',
 p:'/onboarding Monte os primeiros 30 dias de uma pessoa no caixa de um mercado: o que aprender, com quem e como saber que aprendeu.',
 m:'A pessoa nova sabe o que fazer em cada dia da primeira semana.',
 traz:[['/onboarding','plano de integração'],['/interview-prep','roteiro de entrevista'],['/performance-review','avaliação com exemplos'],['/policy-lookup','procura na política']],
 inst:{cat:'human-resources',rep:TRAB,pac:'human-resources'},ex:{v:'1.3.0',lic:'Apache 2.0'},rad:tr('human-resources')},

{id:'data',t:'conjunto',n:'Data',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['roda','conecta'],onde:['app','code'],proj:['numero','estudo'],qt:10,
 f:'Conhece a planilha, analisa, faz gráfico e painel e confere a análise antes de você mostrar.',
 pq:'Tem um passo só para achar problema nos dados e outro só para conferir a conclusão.',
 r:'Planilha grande, pergunta de verdade e alguém esperando a resposta.',
 s:'Funciona com a planilha enviada. Ligar ao banco de dados da empresa pede o aval de quem cuida dele.',
 p:'/explore-data Olhe esta planilha de vendas e liste linhas repetidas, vazios e valores estranhos. Ainda não conclua nada.',
 m:'Ele achou um problema nos dados que você não tinha visto.',
 traz:[['/explore-data','conhece a planilha'],['/analyze','responde a pergunta'],['/create-viz','gráfico'],['/build-dashboard','painel com filtros'],['/validate-data','confere a análise']],
 inst:{cat:'data',rep:TRAB,pac:'data',obs:'No Claude Code há outro pacote chamado “data”, de outra empresa. Use os comandos como estão aqui.'},ex:{v:'1.1.1',ins:7655,lic:'Apache 2.0'},rad:tr('data')},

{id:'canva',t:'conjunto',n:'Canva',de:'Canva',selo:'marca',pap:'faz',alc:['conecta'],onde:['app','code'],proj:['visual','venda'],qt:15,
 f:'Cria, edita e adapta peças no seu Canva pela conversa.',
 pq:'É feito pela própria Canva e devolve a peça aberta para você ajustar à mão.',
 r:'Post, convite, cartaz ou a mesma arte em vários tamanhos.',
 s:'Entra na sua conta do Canva. Trabalhe em uma cópia e confira os textos. Criar muitas peças com uma lista pede plano pago do Canva.',
 p:'Crie um post quadrado para a liquidação de janeiro de uma livraria de bairro. Me mostre três opções antes de salvar.',
 m:'Você ajustou detalhes, e não refez a peça.',
 traz:[['canva-instagram-post','post pronto'],['canva-resize-for-social-media','mesma arte em vários tamanhos'],['canva-brand-check','confere cores e letras da marca'],['canva-bulk-create','muitas peças com uma lista']],
 inst:{cat:'canva',obs:'No aplicativo vêm as 15 skills. Na revisão de dezembro, o Claude Code ainda entregava uma versão anterior, com 6 delas.'},ex:{v:'1.3.0',ins:1094,lic:'Apache 2.0'},rad:{rep:'canva-sdks/canva-skills',cam:['plugins/canva']}},

{id:'superpowers',t:'conjunto',n:'Superpowers',de:'Jesse Vincent',selo:'comunidade',pap:'faz',alc:['muda','roda','sempre'],onde:['code'],proj:['sistema'],qt:15,
 f:'Um método inteiro de programação: pergunta, divide, planeja, testa e revisa.',
 pq:'É o conjunto da comunidade mais instalado do catálogo. Ele impede o Claude de escrever código cedo demais.',
 r:'Sistema que leva mais de um dia.',
 s:'Liga sozinho em toda sessão e quer mandar no processo. Use só no projeto que precisa e não junte com outro método.',
 p:'Quero um sistema de reservas para uma barbearia com três cadeiras. Não escreva código ainda.',
 m:'Menos voltas depois do “está pronto”.',
 traz:[['brainstorming','pergunta antes de criar'],['writing-plans','plano em passos pequenos'],['test-driven-development','teste antes do código'],['systematic-debugging','procura a causa'],['verification-before-completion','prova antes de dizer que acabou']],
 inst:{cat:'superpowers'},ex:{v:'7.0.2',ins:1009371,est:343700,lic:'MIT'},rad:{rep:'obra/superpowers',cam:['skills','hooks','.claude-plugin']}},

{id:'mattpocock-skills',t:'conjunto',n:'Matt Pocock Skills',de:'Matt Pocock',selo:'comunidade',pap:'faz',alc:['muda','roda'],onde:['code'],proj:['sistema','estudo','criar'],qt:27,
 f:'Skills curtas para pensar, aprender e programar, cada uma com um trabalho só.',
 pq:'Mais da metade só entra quando você chama pelo nome. Quem manda no processo é você.',
 r:'Você programa e prefere escolher a hora de usar cada uma.',
 s:'Algumas criam arquivos e tarefas no projeto. Comece com uma e leia o arquivo dela antes.',
 p:'/ask-matt Tenho um sistema de estoque antigo, sem testes, e preciso mudar o cálculo do frete. Qual destas skills eu uso primeiro?',
 m:'Você usa três delas toda semana e esqueceu que instalou.',
 traz:[['/grill-me','entrevista sobre o plano'],['/teach','aulas em sessões'],['/to-spec','conversa vira especificação'],['/handoff','passa o trabalho para outra sessão'],['tdd','teste antes do código']],
 inst:{cat:'mattpocock-skills'},ex:{v:'1.3.1',ins:1745,est:357500,lic:'MIT'},rad:{rep:'mattpocock/skills',cam:['skills','.claude-plugin']}},

{id:'mercadopago',t:'conjunto',n:'Mercado Pago',de:'Mercado Pago',selo:'marca',pap:'faz',alc:['roda','conecta','sempre'],onde:['code'],proj:['sistema','venda'],qt:4,
 f:'Põe pagamento no seu site ou app: checkout, assinatura, QR e maquininha.',
 pq:'É feito pela própria empresa, com cartões de teste e uma revisão antes de publicar.',
 r:'Você vai receber dinheiro pelo sistema que criou.',
 s:'Use credenciais de teste até o fim. A chave de produção nunca vai para a conversa nem para o repositório.',
 p:'Quero cobrar a mensalidade de uma escola de música pelo site. Compare as opções e monte a versão de teste, sem chave de produção.',
 m:'Você viu um pagamento aprovado, um recusado e um devolvido, todos de teste.',
 traz:[['/mp-integrate','monta a integração'],['/mp-test-cards','cartões de teste'],['/mp-review','revisão antes de publicar'],['mp-webhooks','avisos de pagamento']],
 inst:{cat:'mercadopago'},ex:{v:'4.3.2',ins:849,lic:'Apache 2.0'},rad:{rep:'mercadopago/mercadopago-claude-marketplace',cam:['plugins/mercadopago']}},

/* ================= agentes ================= */
{id:'equipe-da-casa',t:'time',n:'Equipe da casa',de:'este curso',selo:'curso',pap:'confere',alc:['le','web'],onde:['app','code'],proj:['texto','numero','gestao','venda','estudo','visual','criar','sistema'],qt:6,
 f:'Seis agentes em português para o trabalho de qualquer pessoa: conferir, pesquisar, ler contrato, criticar, ler pela primeira vez e arrumar arquivos.',
 pq:'Quase todo agente pronto é para quem programa. Estes não são, e nenhum tem a chave de mudar arquivo.',
 r:'Você terminou algo e quer outros olhos antes de enviar.',
 s:'O pesquisador busca na web: abra a fonte antes de usar o número. Os outros cinco só leem o que você entregar.',
 p:'Use o agente conferente para comparar a tabela de despesas com os recibos desta pasta. Traga cada diferença com o nome do arquivo.',
 m:'Ele achou um erro que você plantou de propósito.',
 traz:[['conferente','compara o resultado com a fonte'],['pesquisador','traz fatos com link e data'],['leitor-de-contratos','prazos, valores e multas, com a cláusula'],['critico','procura o furo do plano'],['primeira-leitura','diz onde o texto se perde'],['arquivista','propõe nomes e pastas, sem mover nada']],
 inst:{casa:1},ex:{lic:'use e adapte no seu trabalho'},rad:null},

{id:'embutidos',t:'time',n:'Explore, Plan e o geral',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['le','roda'],onde:['code'],proj:['sistema','estudo','gestao'],qt:3,
 f:'Os três que já vêm: um procura e lê, um planeja e um faz de tudo.',
 pq:'Resolvem a maior parte dos casos sem instalar nada. Aprenda com eles antes de procurar outros.',
 r:'A resposta está espalhada em muitos arquivos.',
 s:'Explore e Plan não editam arquivos. O geral pode editar: diga o que ele não deve tocar.',
 p:'Use o agente Explore para achar, nesta pasta, todo lugar em que o prazo de entrega aparece. Traga o arquivo e o trecho. Não mude nada.',
 m:'Cada achado tem endereço, e a sua conversa continuou curta.',
 traz:[['Explore','procura e lê muitos arquivos'],['Plan','estuda e propõe o caminho'],['general-purpose','pesquisa e faz, em vários passos']],
 inst:{vem:'Já vêm no Claude Code. No aplicativo, o Claude divide sozinho as tarefas grandes.',ver:'https://code.claude.com/docs/en/sub-agents'},ex:{},rad:null},

{id:'code-explorer',t:'agente',n:'Code Explorer',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['le','web'],onde:['code'],proj:['sistema'],
 f:'Segue um recurso do começo ao fim e explica como ele funciona, com arquivo e linha.',
 pq:'É o melhor primeiro agente para quem herdou um sistema: só lê e mostra a prova.',
 r:'Você precisa mudar algo que não foi você que fez.',
 s:'Só lê, mas pode buscar na web. Abra os arquivos que ele citar antes de confiar no desenho.',
 p:'Use o code-explorer para explicar como funciona o cálculo do frete: onde começa, por onde passa e onde grava.',
 m:'Você abre os arquivos citados, e a explicação bate.',
 inst:{cat:'feature-dev'},ex:{ins:256017,lic:'Apache 2.0'},rad:of('feature-dev','plugins/feature-dev/agents/code-explorer.md')},

{id:'code-simplifier',t:'agente',n:'Code Simplifier',de:'Anthropic',selo:'anthropic',pap:'confere',alc:['muda','roda'],onde:['code'],proj:['sistema'],
 f:'Deixa o código mais simples sem mudar o que ele faz.',
 pq:'Olha só o que mudou há pouco, e por isso a revisão cabe em uma leitura.',
 r:'Funcionou, e ficou difícil de ler.',
 s:'Edita arquivos. Trabalhe em uma branch e rode os testes antes e depois.',
 p:'Use o code-simplifier nos arquivos que mudei hoje. Rode os testes antes e depois e me mostre a diferença.',
 m:'Os mesmos testes passam, com menos linhas para ler.',
 inst:{cat:'code-simplifier'},ex:{ins:346763,lic:'Apache 2.0'},rad:of('code-simplifier')},

{id:'silent-failure-hunter',t:'agente',n:'Silent Failure Hunter',de:'Anthropic',selo:'anthropic',pap:'confere',alc:['muda','roda'],onde:['code'],proj:['sistema'],
 f:'Procura erro que some sem avisar ninguém.',
 pq:'Tem um olhar só, e é isso que o torna bom. Ele acha o que uma revisão geral deixa passar.',
 r:'O sistema “às vezes não salva”, e ninguém sabe por quê.',
 s:'Recebe todas as ferramentas da conversa. Peça só o relatório e corrija depois.',
 p:'Use o silent-failure-hunter na parte que envia o pedido. Aponte arquivo e linha. Não corrija nada.',
 m:'Você conseguiu provocar um dos erros que ele apontou.',
 inst:{cat:'pr-review-toolkit'},ex:{ins:114856,lic:'Apache 2.0'},rad:of('pr-review-toolkit','plugins/pr-review-toolkit/agents/silent-failure-hunter.md')},

{id:'agent-creator',t:'agente',n:'Agent Creator',de:'Anthropic',selo:'anthropic',pap:'guarda',alc:['muda'],onde:['code'],proj:['criar','sistema'],
 f:'Escreve o arquivo de um agente novo a partir da sua descrição.',
 pq:'Já sabe o formato certo e capricha na descrição, que é a parte que decide quando o agente entra.',
 r:'Você pediu três vezes o mesmo ajudante, com as mesmas instruções.',
 s:'Ele costuma dar ferramenta demais. Leia a lista e tire o que a missão não usa.',
 p:'Use o agent-creator para montar um agente que confere notas fiscais com pedidos. Ele só pode ler. Me mostre o arquivo antes de salvar.',
 m:'O agente novo funciona em uma sessão limpa, sem você explicar de novo.',
 inst:{cat:'plugin-dev'},ex:{ins:67663,lic:'Apache 2.0'},rad:of('plugin-dev','plugins/plugin-dev/agents/agent-creator.md')},

{id:'meeting-notes-synthesizer',t:'agente',n:'Meeting Notes Synthesizer',de:'VoltAgent',selo:'comunidade',pap:'faz',alc:['muda'],onde:['code'],proj:['gestao','texto'],
 f:'Transforma anotações em decisões, tarefas com dono e dúvidas, com a frase que prova cada uma.',
 pq:'Tem a regra que falta em quase todos: não inventa combinado. Sem data, escreve que está em aberto.',
 r:'Reunião longa, anotação bagunçada e gente que faltou.',
 s:'Só use gravação que todos autorizaram. Ele pode criar arquivos: diga se você não quer.',
 p:'Use o meeting-notes-synthesizer no arquivo reuniao-segunda.txt. Quero decisões, tarefas com dono e prazo e o que ficou em aberto. Não crie arquivos.',
 m:'Cada decisão traz a frase de onde saiu.',
 inst:{arq:'https://github.com/VoltAgent/awesome-claude-code-subagents/blob/main/categories/08-business-product/meeting-notes-synthesizer.md'},ex:{est:27500,lic:'MIT'},rad:{rep:'VoltAgent/awesome-claude-code-subagents',cam:['categories/08-business-product/meeting-notes-synthesizer.md']}},

{id:'assumption-mapping',t:'agente',n:'Assumption Mapping',de:'VoltAgent',selo:'comunidade',pap:'confere',alc:['muda','web'],onde:['code'],proj:['venda','gestao','estudo'],
 f:'Lista as suposições de uma ideia e diz qual testar primeiro.',
 pq:'Separa o que você sabe do que você só espera, e termina em um teste barato.',
 r:'Antes de investir em produto, loja ou serviço novo.',
 s:'Ele não conhece o seu cliente. Marque você mesmo o que já tem prova.',
 p:'Use o assumption-mapping: quero vender marmita por assinatura para escritórios do bairro. Quais suposições derrubam o plano, e como testo a pior em uma semana?',
 m:'Você saiu com um teste pequeno e uma data.',
 inst:{arq:'https://github.com/VoltAgent/awesome-claude-code-subagents/blob/main/categories/08-business-product/assumption-mapping.md'},ex:{est:27500,lic:'MIT'},rad:{rep:'VoltAgent/awesome-claude-code-subagents',cam:['categories/08-business-product/assumption-mapping.md']}},

{id:'ux-microcopy-reviewer',t:'agente',n:'UX Microcopy Reviewer',de:'VoltAgent',selo:'comunidade',pap:'confere',alc:['le'],onde:['code'],proj:['visual','sistema'],
 f:'Revisa botão, aviso de erro e formulário: a pessoa sabe o que aconteceu e o que fazer?',
 pq:'Só lê, cita a regra de acessibilidade e devolve a sugestão ao lado do texto de hoje.',
 r:'O sistema funciona, e as pessoas travam nas telas.',
 s:'Diga a língua e o tom do produto, senão ele sugere em inglês.',
 p:'Use o ux-microcopy-reviewer nas telas de cadastro. O produto fala português do Brasil, com “você” e frases curtas.',
 m:'Alguém de fora entende cada aviso de erro na primeira leitura.',
 inst:{arq:'https://github.com/VoltAgent/awesome-claude-code-subagents/blob/main/categories/08-business-product/ux-microcopy-reviewer.md'},ex:{est:27500,lic:'MIT'},rad:{rep:'VoltAgent/awesome-claude-code-subagents',cam:['categories/08-business-product/ux-microcopy-reviewer.md']}},

/* ================= times ================= */
{id:'code-review',t:'time',n:'Code Review',de:'Anthropic',selo:'anthropic',pap:'confere',alc:['le','roda'],onde:['code'],proj:['sistema'],
 f:'Agentes diferentes leem a mudança do seu código, e o achado só aparece depois de confirmado.',
 pq:'É a melhor aula de time que existe: quem acha não é quem confirma.',
 r:'Antes de publicar qualquer mudança.',
 s:'Só corrige se você pedir. Comentário no GitHub também depende de você ligar.',
 p:'/code-review',
 m:'Cada achado aponta a linha, e você concorda com a maioria.',
 inst:{vem:'Já vem no Claude Code: digite /code-review.',cat:'code-review',obs:'O catálogo tem um pacote com o mesmo nome, em outra versão. Prove o que já vem antes de instalar.'},ex:{v:'1.0.1',ins:438525,lic:'Apache 2.0'},rad:of('code-review')},

{id:'pr-review-toolkit',t:'time',n:'PR Review Toolkit',de:'Anthropic',selo:'anthropic',pap:'confere',alc:['muda','roda'],onde:['code'],proj:['sistema'],qt:6,
 f:'Seis revisores, cada um com um olhar: testes, erro escondido, comentário, tipo, simplicidade e regra do projeto.',
 pq:'Mostra o valor do olhar único, e você escolhe quais chamar.',
 r:'Mudança grande, ou parte do sistema que não pode falhar.',
 s:'Chamar os seis gasta bem mais uso. Escolha dois pelo risco da mudança.',
 p:'Revise a minha mudança com o pr-review-toolkit, só com os olhares de testes e de erro escondido. Não corrija ainda.',
 m:'Pelo menos um achado mudou o código antes de ir para o ar.',
 traz:[['pr-test-analyzer','o que os testes não cobrem'],['silent-failure-hunter','erro que some'],['comment-analyzer','comentário que mente'],['type-design-analyzer','tipos mal desenhados'],['code-simplifier','o que dá para simplificar'],['code-reviewer','regras do projeto']],
 inst:{cat:'pr-review-toolkit'},ex:{ins:114856,lic:'Apache 2.0'},rad:of('pr-review-toolkit')},

{id:'feature-dev',t:'time',n:'Feature Dev',de:'Anthropic',selo:'anthropic',pap:'faz',alc:['muda','roda','web'],onde:['code'],proj:['sistema'],qt:3,
 f:'Um recurso novo em sete fases: entende, explora, pergunta, desenha, constrói, revisa e resume.',
 pq:'Para e pergunta antes de escrever. Os três agentes só leem: quem escreve é a conversa principal.',
 r:'Recurso novo em um sistema que já existe.',
 s:'Trabalhe em uma branch. Não use junto com o Superpowers: os dois querem mandar no processo.',
 p:'/feature-dev Adicionar o botão Repetir pedido na tela de histórico.',
 m:'As perguntas vieram antes do código.',
 traz:[['code-explorer','entende o que existe'],['code-architect','propõe caminhos'],['code-reviewer','revisa no fim']],
 inst:{cat:'feature-dev'},ex:{ins:256017,lic:'Apache 2.0'},rad:of('feature-dev')},

{id:'claude-security',t:'time',n:'Claude Security',de:'Anthropic',selo:'anthropic',pap:'confere',alc:['roda','sempre'],onde:['code'],proj:['sistema'],qt:17,
 f:'Procura falha de segurança no seu código, confirma cada uma e prepara a correção.',
 pq:'Um grupo procura, outro tenta provar que o achado está errado. Sobra menos alarme falso.',
 r:'Antes de pôr no ar um sistema com login, pagamento ou dado de pessoa.',
 s:'Só em código seu ou com autorização por escrito. Demora e gasta bastante: ele avisa e pede confirmação antes.',
 p:'/claude-security',
 m:'Cada falha tem um caminho para repetir, e a correção passou nos testes.',
 inst:{cat:'claude-security'},ex:{v:'0.13.1',ins:8580,lic:'licença da Anthropic: use e adapte, sem redistribuir'},rad:of('claude-security')},

{id:'brand-voice',t:'time',n:'Brand Voice',de:'Tribe AI',selo:'marca',pap:'confere',alc:['muda','conecta'],onde:['app','code'],proj:['venda','texto'],qt:5,
 f:'Cinco agentes leem os seus materiais, descobrem o tom da marca e conferem os textos novos.',
 pq:'É um dos poucos times feitos para quem não programa, e mostra o trecho que prova cada regra.',
 r:'Várias pessoas escrevem em nome da empresa, e cada texto sai de um jeito.',
 s:'Precisa ligar o lugar onde os materiais estão. Aponte uma pasta só, com textos já aprovados.',
 p:'Descubra o tom da nossa marca a partir da pasta Textos aprovados. Traga o trecho que prova cada regra e o que ficou em dúvida.',
 m:'Dois textos de pessoas diferentes parecem da mesma empresa.',
 traz:[['discover-brand','procura os materiais'],['document-analysis','lê os documentos'],['conversation-analysis','lê as conversas'],['content-generation','escreve no tom'],['quality-assurance','confere no fim']],
 inst:{cat:'brand-voice',rep:TRAB,pac:'brand-voice'},ex:{v:'1.1.0',lic:'MIT'},rad:{rep:TRAB,cam:['partner-built/brand-voice']}},

{id:'voltagent',t:'time',n:'Awesome Subagents',de:'VoltAgent',selo:'comunidade',pap:'faz',alc:['muda','web'],onde:['code'],proj:['sistema','gestao','estudo'],qt:172,
 f:'Coleção com dez pacotes por área, do código ao negócio e à pesquisa.',
 pq:'É o melhor lugar para achar um ponto de partida e adaptar.',
 r:'Você quer uma ideia de agente para a sua área.',
 s:'A qualidade varia: muitos são listas genéricas, e alguns citam ajudantes que não existem. Leia e leve um por vez.',
 p:'Leia os agentes desta pasta e diga qual serve para comparar fornecedores. Mostre as ferramentas que ele pede e o que você cortaria.',
 m:'O agente adaptado passou na prova com erro plantado.',
 inst:{rep:'VoltAgent/awesome-claude-code-subagents',pac:'voltagent-biz'},ex:{est:27500,lic:'MIT'},rad:{rep:'VoltAgent/awesome-claude-code-subagents',cam:['categories','.claude-plugin']}},

{id:'wshobson',t:'time',n:'Agents, de Seth Hobson',de:'Seth Hobson',selo:'comunidade',pap:'faz',alc:['muda','roda'],onde:['code'],proj:['sistema'],qt:199,
 f:'Coleção de programação em pacotes pequenos: você instala só a linguagem ou a tarefa que usa.',
 pq:'A divisão em pacotes evita encher a sessão com agentes que você não vai chamar.',
 r:'Você programa todo dia e já sabe o que falta no seu time.',
 s:'São mais de 90 pacotes, e dois ligam sozinhos: protect-mcp e review-agent-governance. Instale um, use por uma semana e só depois pense no segundo.',
 p:'Instalei o pacote python-development. Quais agentes ele trouxe, que ferramentas cada um usa e qual serve para revisar este arquivo?',
 m:'Você chamou o mesmo agente três vezes na semana.',
 inst:{rep:'wshobson/agents',pac:'python-development'},ex:{est:44100,lic:'MIT'},rad:{rep:'wshobson/agents',cam:['plugins','.claude-plugin'],sabe:['sempre']}}
],

// ponto de partida do "Monte o seu kit": para cada projeto, as peças no aplicativo e no Claude Code, na ordem de uso.
// Cada peça tem um papel (pap): uma faz, outra confere, outra guarda o seu jeito. "casa:" é alguém da equipe da casa.
kit:{
 texto:[['doc-coauthoring','casa:primeira-leitura','skill-creator'],['doc-coauthoring','casa:primeira-leitura','skill-creator']],
 numero:[['office','casa:conferente','skill-creator'],['data','casa:conferente','skill-creator']],
 venda:[['small-business','discernment-nudge','skill-creator'],['small-business','assumption-mapping','skill-creator']],
 gestao:[['operations','casa:critico','skill-creator'],['operations','grill-me','skill-creator']],
 estudo:[['casa:pesquisador','discernment-nudge','skill-creator'],['teach','discernment-nudge','skill-creator']],
 visual:[['frontend-design','web-design-guidelines','skill-creator'],['frontend-design','web-design-guidelines','skill-creator']],
 sistema:[['frontend-design','web-design-guidelines','skill-creator'],['feature-dev','code-review','claude-md-management']],
 criar:[['skill-creator','casa:critico'],['skill-creator','casa:critico']]},
// quando a frase da pessoa pede algo mais certeiro, a primeira peça muda
fino:{
 texto:[['internal-comms','comunicado*|boletim|aviso*|informativo|circular|status'],['brand-voice','tom da marca|tom de voz|voz da marca'],['marketing','newsletter|campanha*|anuncio*']],
 numero:[['finance','concilia*|extrato*|fechamento|variac*|divergencia*'],['data','analis*|painel|dashboard|indicador*|banco de dados|grafico*'],['office','planilha*|excel|formula*']],
 venda:[['customer-support','atendimento|chamado*|suporte|responder|resposta*|reclamac*|duvida*'],['marketing','campanha*|lancamento|promoc*|anuncio*|divulgar|divulgacao|e mail*'],['canva','arte|artes|cartaz*|post|posts|instagram|convite*|canva'],['mercadopago','pagamento* no site|checkout|cobrar pelo site|mercado pago']],
 gestao:[['human-resources','contratac*|funcionario*|entrevista*|treinamento*|integracao|ferias|recrutamento|rh'],['meeting-notes-synthesizer','reuni*|ata|atas'],['productivity','minhas tarefas|lista de tarefas|prioridade*|minha semana|minha agenda'],['operations','processo*|fornecedor*|procedimento*|passo a passo']],
 estudo:[['data','dados|planilha*|estatistica'],['playground','simula*|visualizar|brincar']],
 visual:[['canva','canva|post|posts|instagram|cartaz*|convite*|arte|artes|logo*'],['theme-factory','tema|temas|cores dos slides'],['office','slide*|powerpoint|apresentac*']],
 sistema:[['superpowers','do zero|sistema novo|app novo|fazer um sistema|criar um sistema|montar um sistema|fazer um app|criar um app|criar um programa|fazer um programa'],['mercadopago','pagamento*|checkout|assinatura*|mercado pago|cobrar'],['claude-security','seguranca|vulnerabil*|invasao|ataque*'],['webapp-testing','testar|testes|teste'],['code-explorer','entender o codigo|sistema antigo|codigo antigo|herdei'],['code-simplifier','simplificar|refatorar|limpar o codigo']],
 criar:[]},

// como escolhemos: aparece na página, em ordem de peso
criterios:[
 ['Resolve uma tarefa do curso','Cada item serve a um dos oito tipos de projeto da lista. Curiosidade fica de fora.'],
 ['Tem autoria e código abertos à leitura','Lemos as instruções de cada skill e de cada agente e a apresentação de cada conjunto.'],
 ['Está viva','Mudou nos últimos seis meses e responde a problemas.'],
 ['Pede o menor acesso para o que entrega','Entre duas que fazem o mesmo, fica a que alcança menos.'],
 ['A licença está clara','Quando não está, a ficha avisa.'],
 ['Popularidade só desempata','Muita instalação mostra que é conhecida. Não prova que é boa.']],
limite:'Ler não é auditar. Não rodamos todas em todo tipo de trabalho: a prova com o seu caso é sua, e é o passo que mais ensina.',
// ficaram de fora: ajuda a entender a régua
fora:[
 ['Context7, Playwright e GitHub','Estão entre os mais instalados, só que são conectores, e não skills. Veja a aula “Conectores e pesquisa”.','#aula-conectores'],
 ['Financial Services, da Anthropic','Dez agentes com ótimas travas: quem lê não escreve, outro confere e uma pessoa assina. Pedem base de dados paga ou o sistema da empresa. Vale ler como modelo.','https://github.com/anthropics/financial-services'],
 ['Claude for Legal, da Anthropic','Segue leis dos Estados Unidos. Para contrato no Brasil, compare versões no Word e leve a dúvida a quem pode responder.','#aula-office-textos'],
 ['Educator Toolkit, de Gareth Manning','Mais de 150 skills para quem dá aula, com licença aberta. Ainda não está no catálogo oficial. Segue na fila.','https://github.com/GarethManning/education-agent-skills'],
 ['Content Quality Editor, da VoltAgent','Manda instalar um programa de terceiros e promete texto que não pareça feito com IA. Riscamos pelos dois motivos.',''],
 ['Listas “awesome”','São índices para procurar, e não algo para instalar inteiro.','']],
// histórico: a revisão mais nova primeiro
hist:[
 {em:'26/12/2026',t:'Entram os projetos do GitHub',entrou:[],saiu:[],mudou:[],nota:`A lista ganhou ${P.itens.length} projetos abertos, para usar pronto, montar com o Claude ou estudar. Skills e agentes continuam os mesmos.`},
 {em:'26/12/2026',t:'Primeira edição',entrou:[],saiu:[],mudou:[],nota:'A lista nasceu com 13 skills, 13 conjuntos, 7 agentes e 9 times.'}],
fonte:[
 ['Catálogo oficial de plugins','https://claude.com/plugins'],
 ['Skills de exemplo da Anthropic, no GitHub','https://github.com/anthropics/skills'],
 ['Pacotes de escritório da Anthropic, no GitHub','https://github.com/anthropics/knowledge-work-plugins'],
 ['Usar plugins, na central de ajuda','https://support.claude.com/pt/articles/13837440-use-plugins-in-claude-cowork'],
 ['Segurança dos plugins, na documentação','https://code.claude.com/docs/en/plugins/security']]
};

V.itens.push(...P.itens);

/* ================= contas e regras, sem tela ================= */
const acha=id=>V.itens.find(x=>x.id===id);
// as três partes da lista: skills, agentes e projetos
const parte=x=>PARTE[x.t],doTipo=k=>V.itens.filter(x=>parte(x)===k);
// cada parte tem a sua régua: critérios, limite, o que ficou de fora, fontes e o pedido de revisão
const regua=k=>k==='projetos'?P:V;
const licenca=x=>P.LIC[x.lc];
const alcance=x=>(x.alc.length?x.alc:['orienta']).map(k=>({k,n:ALC[k][0],d:ALC[k][1],p:ALC[k][2]}));
const peso=x=>Math.max(...alcance(x).map(a=>a.p));
const mil=n=>n>=1e6?`${(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})} ${n>=2e6?'milhões':'milhão'}`:n>=1e4?`${Math.round(n/1e3)} mil`:n.toLocaleString('pt-BR');
const numeros=x=>{const e=x.ex||{};return[e.ins&&`${mil(e.ins)}${e.ins>=1e6?' de':''} instalações no catálogo oficial`,e.est&&`${mil(e.est)} estrelas no GitHub`,e.v&&`versão ${e.v}`,e.lic&&x.t!=='projeto'&&(/^(Apache|MIT)/.test(e.lic)?`licença ${e.lic}`:e.lic)].filter(Boolean)};
const repo=r=>`https://github.com/${r}`;
const codigo=x=>x.t==='projeto'?repo(x.rad.rep):x.rad?`${repo(x.rad.rep)}/${/\.\w+$/.test(x.rad.cam[0])?'blob':'tree'}/HEAD/${x.rad.cam.length>1&&!/^skills\/(docx|productivity)/.test(x.rad.cam[0])?'':x.rad.cam[0]}`.replace(/\/tree\/HEAD\/$/,''):null;
// como instalar: passos no aplicativo e comandos no Claude Code
const PACOTE={'example-skills':'Este pacote traz 12 skills de uma vez. Para tirar, desliga-se o pacote inteiro.','document-skills':''};
const instala=x=>{const i=x.inst,o={vem:i.vem||'',casa:!!i.casa,app:[],cod:[],obs:i.obs||PACOTE[i.pac]||'',ver:i.cat?`https://claude.com/plugins/${i.cat}`:i.ver||i.arq||codigo(x),verT:i.cat?'Ver no catálogo oficial':i.vem&&!i.rep?'Ler na documentação':'Ler antes de instalar'};
  const app=x.onde.includes('app'),code=x.onde.includes('code');
  if(app&&!i.vem){if(i.cat)o.app=[`Em Plugins, aba Descobrir, procure por “${x.n}”.`,'Leia quem fez, o que instala e que contas liga.','Toque em Adicionar.'];
    else if(i.zip)o.app=['Baixe o arquivo .zip.','Em Plugins, toque em Adicionar e em “Fazer upload do plugin”.'];
    else if(i.rep)o.app=[`Em Plugins, toque em Adicionar, “Adicionar marketplace” e “Adicionar de um repositório”.`,`Escreva ${i.rep} e confirme.`,`Adicione o pacote ${i.pac}.`]}
  if(code){if(i.rep)o.cod=[`/plugin marketplace add ${i.rep}`,`/plugin install ${i.pac}@${LOJA[i.rep]}`];else if(i.cat&&!i.vem)o.cod=[`/plugin install ${i.cat}@claude-plugins-official`];
    if(i.zip)o.ped=`Leia a skill em ${i.ver} e me diga, em cinco linhas, o que ela faz e o que ela pede. Se eu aprovar, guarde em ~/.claude/skills/${x.id}/.`;
    if(i.arq)o.ped=`Leia o agente em ${i.arq} e me diga o que ele faz e que ferramentas pede. Se eu aprovar, guarde em ~/.claude/agents/${x.id}.md.`}
  if(i.zip)o.zip=i.zip;return o};
// dias desde uma data dd/mm/aaaa
const idade=(d,hoje=new Date())=>{const[a,b,c]=d.split('/').map(Number);return Math.floor((hoje-new Date(c,b-1,a))/864e5)};
const vencida=hoje=>idade(V.visto,hoje)>V.validade;
const filtra=(k,{proj,onde}={})=>doTipo(k).filter(x=>(!proj||x.proj.includes(proj))&&(!onde||x.onde.includes(onde))).sort((a,b)=>proj?a.proj.indexOf(proj)-b.proj.indexOf(proj):0);
// revisão do próprio kit, para a pessoa repetir todo mês
const REVER='Quero rever as skills e os agentes que eu uso. A minha lista: [escreva os nomes].\nPara cada um, me faça duas perguntas, uma por vez: quando usei pela última vez, e se corrijo menos por causa dele.\nNo fim, monte uma tabela com três destinos: fica, ajusto ou tiro. Diga o motivo em uma frase.\nNão instale, não apague e não mude nada.';

const VITRINE=Object.assign(V,{ALC,PROJ,TIPO,SELO,PAPEL,LOJA,REVER,P,acha,parte,doTipo,regua,licenca,alcance,peso,mil,numeros,codigo,instala,idade,vencida,filtra});
raiz.VITRINE=VITRINE;if(typeof module==='object')module.exports=VITRINE;
})(typeof window==='object'?window:globalThis);
