// AULA "AGENTES" e as 2 fichas da lista do mês (C.docsExtras): ficha com e sem, da aula de Skills, e ficha da equipe de agentes.
// Conferido em 26/12/2026 em code.claude.com, claude.com/docs, support.claude.com e anthropic.com/engineering.
// A lista de agentes fica em vitrine.js, a equipe pronta e a fábrica em equipe.js, e a tela do laboratório "mesas" em labs.js.
// Nome de agente do mês, preço, limite e gasto não entram aqui: moram em vitrine.js e em fatos.js. Empresas, pessoas e números são inventados.
// Carregue antes de bonus.js. Mantenha o "id" da aula e a primeira opção de cada pergunta como a correta.
{const C=window.CURSO;
C.aulas.push(
{id:"agentes",icone:"avental",nome:"Agentes",min:18,
resumo:"Outros olhos para o seu trabalho: quando chamar um ajudante, que chaves entregar e como testar.",
objetivos:["Decidir quando um ajudante separado vale a pena","Escrever a missão, as chaves e a entrega de um agente","Testar com erro plantado antes de confiar"],
pontos:[
["Outra pessoa, na bancada ao lado","O agente recebe uma missão, trabalha em um espaço só dele e devolve a resposta. O que ele leu fica lá, e a sua conversa continua limpa."],
["Ele não viu a sua conversa","O agente começa do zero. Diga o que procurar, onde está o material e como quer a resposta. O que você não escreveu, ele não sabe."],
["Quem fez não confere","Quem montou a tabela lê o que quis escrever. Um agente que só recebe a tabela e a fonte lê o que está lá."],
["Menos chaves, menos risco","Cada agente leva só o que a missão pede. Quem confere, lê e não muda. Quem abre páginas da internet não mexe nos seus arquivos."],
["Vários ao mesmo tempo, só com partes soltas","Três propostas, três agentes: uma leitura não depende da outra. Se a parte 2 precisa da 1, faça em ordem, na mesma conversa."],
["Só volta a resposta final","Ele leu duzentas páginas, e você recebe uma. Peça a prova junto: o arquivo e a página, ou o link."],
["Cada ajudante gasta","Ele lê, pensa e escreve por conta própria, e tudo sai do seu limite de uso. Comece com um. O segundo precisa se pagar."],
["Agente não assina","Ele não decide pagar, contratar nem publicar. Traz o achado e a prova. A decisão continua sendo sua."],
["Uma conversa nova é um agente de graça","Abra outra conversa, anexe o resultado e a fonte e peça só os erros. Ela também não viu nada. Funciona em qualquer plano."]],
quadro:{t:"Conversa, skill ou agente?",cab:["O que acontece","O que usar","Por quê"],lin:[
["Você explica as mesmas regras toda semana","Skill","É o seu jeito de fazer. Quem trabalha continua sendo a sua conversa, agora com a receita na mão."],
["A pesquisa enche a conversa de páginas que você não vai reler","Um agente","Ele lê na mesa dele e traz só a conclusão, com a prova."],
["Ficou pronto, e um erro custa caro","Um agente","Ele não viu como foi feito. Compara o resultado com a fonte."],
["São cinco levantamentos iguais, um sem depender do outro","Vários agentes","Cada um cuida de um, ao mesmo tempo, com a mesma lista de itens."],
["A conferência tem regras da sua empresa","Os dois","A skill diz a regra, e o agente confere por ela."],
["Cada passo usa o resultado do anterior","A mesma conversa","De mão em mão, a informação se perde."],
["É um ajuste pequeno ou uma pergunta rápida","A mesma conversa","Explicar a missão demora mais que a tarefa."]],
nota:"Em dúvida, fique na conversa. Chame um agente quando faltar espaço ou quando faltarem outros olhos."},
quadro2:{t:"O arquivo de um agente, por dentro",cab:["Parte","O que diz","Se você esquecer"],lin:[
["name","O nome para chamar, em minúsculas e com hifens: conferente","O Claude não vê o arquivo como agente"],
["description","O que ele faz e quando deve entrar","O arquivo é pulado. Se ficar vaga, ele só entra quando você diz o nome"],
["tools","As chaves: ler, procurar na web, criar, mudar, rodar programas","Ele recebe todas as chaves da conversa"],
["O texto","A missão, o que recebe, os passos, as regras e o formato da entrega","Ele trabalha e volta com o que achou melhor"]],
nota:"Dois agentes bem escritos valem mais que vinte baixados. Na Fábrica de agente, mais abaixo, você monta o seu."},
blocos:{s1:["lista-agentes"],s2:["equipe"]},
etapas:{t:"Os cinco passos da bancada, com um agente",lin:[
["Riscar","Escreva a missão em uma frase. Apareceu “e depois”? São dois agentes.","A missão"],
["Separar","Junte o material e tire as chaves que a missão não pede.","Material e chaves"],
["Provar","Em uma cópia, plante dois erros: um fácil e um escondido. Chame o agente sem contar nada.","A cópia com erros"],
["Medir","Conte quantos ele achou, quantos deixou passar e quantos inventou.","O placar"],
["Assinar","Fica, ajusta ou sai. Anote a data de rever. Quem responde pelo resultado é você.","A decisão, com data"]]},
erro:["Chamar cinco agentes para uma tarefa de dez minutos","Cada um lê tudo de novo, gasta o seu limite e volta com um relatório. Cinco relatórios dão mais trabalho que a tarefa. Comece com um: o que confere."],
caso:{s:"Um condomínio de 48 apartamentos recebeu três propostas de limpeza, em PDF, com 38, 52 e 41 páginas. A assembleia é na quinta, e você precisa levar uma comparação de uma página. No aplicativo, peça como tarefa. Só usa o chat? Abra uma conversa nova para cada agente.",p:[
["Um leitor para cada proposta","As três propostas de limpeza do condomínio estão nesta pasta.\n\nUse três agentes ao mesmo tempo, um para cada proposta. Cada um lê o documento inteiro e devolve uma tabela com estes oito itens, sempre com o número da página:\n1. preço por mês\n2. o que está incluído\n3. o que é cobrado à parte\n4. quantas pessoas e em que horário\n5. quem paga o material de limpeza\n6. reajuste\n7. multa para sair antes\n8. até quando vale a proposta\n\nO que não estiver escrito, marque “não consta”.","Uma leitura não depende da outra, e a lista de itens é a mesma. É aqui que vários ajudantes valem a pena."],
["Junte na sua mesa","Agora junte as três tabelas em uma página. Comece pelas diferenças que mudam a decisão.\n\nCalcule o custo de 12 meses de cada uma, com o que é cobrado à parte, e mostre a conta.\n\nNão recomende nenhuma ainda.","Este passo precisa das três respostas. Por isso, fica na sua conversa."],
["Chame quem não viu nada","Use um agente novo para conferir a tabela com os três PDFs. Não conte a ele como ela foi feita.\n\nEle refaz cada conta, procura a página de cada item e aponta diferença, falta e valor errado. Ele só aponta: não corrige nada.","A conversa que montou a tabela não estranha o próprio erro. O agente novo estranha."],
["Prove o conferente","Faça uma cópia da tabela. Nela, troque um preço e apague uma multa, sem me dizer onde.\n\nPeça a um agente novo que confira a cópia, sem avisar que há erro. No fim, mostre lado a lado: o que você mudou e o que ele achou.","Achou os dois? Dá para usar. Passou um? Ajuste a missão e repita com outro erro."]]},
lab:{tipo:"mesas",titulo:"Duas mesas",intro:"O trabalho do condomínio tem oito pedaços. Para cada um, decida: você faz na sua conversa ou entrega a um agente? Olhe o papel se empilhar enquanto decide.",cheia:120,
// a = páginas que ficam na sua conversa; l = páginas que o agente lê; v = páginas que ele devolve; c = 1 quando o agente é a melhor escolha; re = pedaços que precisam ser relidos
itens:[
{t:"Escrever o que a assembleia pediu",n:"pedido",a:1,l:1,v:1,c:0,ok:"Só você estava lá. E isso vai na missão de todos os outros.",no:"Ele não foi à assembleia nem viu a sua conversa. Vai completar com o que imagina."},
{t:"Ler a proposta A, de 38 páginas",n:"A",a:38,l:38,v:1,c:1,ok:"Leu 38 e devolveu uma: a tabela com os oito itens.",no:"As 38 páginas ficam na sua conversa até o fim do trabalho."},
{t:"Ler a proposta B, de 52 páginas",n:"B",a:52,l:52,v:1,c:1,ok:"Mesma lista de itens, em outra mesa, ao mesmo tempo que a A.",no:"São 52 páginas na sua mesa para aproveitar oito linhas."},
{t:"Ler a proposta C, de 41 páginas",n:"C",a:41,l:41,v:1,c:1,ok:"As três leituras não dependem uma da outra. Por isso dá para fazer juntas.",no:"Mais 41 páginas. O que importa vai ficando no meio do resto."},
{t:"Procurar na web o que falam das três empresas",n:"web",a:60,l:60,v:2,c:1,ok:"Abriu sessenta páginas e trouxe duas, com os links.",no:"Página da internet é o que mais enche a conversa, e quase nada se aproveita."},
{t:"Juntar as três tabelas e calcular 12 meses",n:"conta",a:1,l:4,v:1,c:0,ok:"As três respostas já estão na sua mesa. É só juntar.",no:"Ele não viu nenhuma das tabelas. Você manda tudo, explica de novo e espera, para receber uma soma."},
{t:"Conferir a tabela com as três propostas",n:"confere",a:0,l:132,v:1,c:1,re:[1,2,3],ok:"Não viu como a tabela foi feita. Refaz a conta e procura cada página.",no:"Quem montou a tabela lê o que quis escrever. O preço trocado passa."},
{t:"Trocar a data no aviso da assembleia",n:"aviso",a:1,l:1,v:1,c:0,ok:"Dez segundos. Chamar alguém demora mais.",no:"Explicar a missão, esperar e conferir. Tudo isso para trocar uma data."}],
fim:"Agente compra duas coisas: espaço na sua mesa e olhos que não viram nada. Quem paga é o seu limite de uso. Por isso, só vale quando você precisa de uma das duas."},
lab2:{tipo:"classifica",titulo:"Que chave este agente leva?",cats:["Só ler arquivos","Só procurar na web","São dois agentes"],itens:[
["Comparar cada nota fiscal com o pedido de compra",0,"Tudo está nos arquivos. Ele aponta a diferença, e quem corrige é você."],
["Levantar as regras para vender comida em feira na sua cidade",1,"A resposta está nos sites dos órgãos. Ele não precisa abrir nada seu."],
["Ler os sites dos fornecedores e atualizar a sua planilha de preços",2,"Página de desconhecido e chave de mudar arquivo não andam juntas. Um pesquisa, você lê, outro grava."],
["Dizer onde um novato se perde no manual",0,"Basta o manual. Com outros arquivos abertos, ele deixa de ser novato."],
["Ver se os links do seu guia ainda abrem",1,"Entregue a lista de links. Ele abre um por um e diz o que encontrou."],
["Achar os erros da planilha e já corrigir todos",2,"Se ele acha e conserta, você nunca fica sabendo o que estava errado. Primeiro o relatório, depois a correção."],
["Apontar em quais contratos falta a cláusula de multa",0,"É leitura do começo ao fim. A resposta traz o nome de cada arquivo."],
["Comparar as avaliações de três hotéis",1,"Está tudo na internet. Peça o link e a data de cada avaliação citada."],
["Pesquisar golpes novos e publicar um aviso para a equipe",2,"Quem lê páginas de fora não publica nada. Entre os dois, alguém da equipe lê."]]},
quiz:[
["Por que entregar a conferência a um agente, e não à mesma conversa?",["Ele não viu como o trabalho foi feito","Ele sempre usa um modelo mais inteligente","Ele não erra quando a tarefa é conferir"],"Quem fez lê o que quis dizer. O agente recebe só o resultado e a fonte."],
["O agente voltou com uma resposta bem diferente do que você queria. O que olhar primeiro?",["O que você escreveu na missão","O modelo que ele estava usando","Quantos agentes você chamou"],"Ele não viu a sua conversa. Se faltou leitor, material ou formato, ele completou por conta própria."],
["Qual destes trabalhos serve para três agentes ao mesmo tempo?",["Ler três propostas, com a mesma lista de itens","Escrever o começo, o meio e o fim de um texto","Fazer a conta, conferir a conta e usar o resultado"],"Uma proposta não depende da outra. Nos outros dois, cada parte precisa da anterior."],
["Um agente vai comparar notas fiscais com pedidos. Que chaves ele leva?",["Só a de ler arquivos","A de ler e a de corrigir, para ganhar tempo","Todas, porque você confere no fim"],"Quem confere aponta. Se ele corrige sozinho, você não fica sabendo o que estava errado."],
["Como descobrir se o seu conferente é bom?",["Plantar erros em uma cópia e contar os achados","Perguntar a ele se tem certeza da resposta","Ver se o relatório saiu longo e bem escrito"],"Erro plantado dá um número. Certeza e texto bonito não provam nada."]],
pratica:"Pegue um trabalho que você já entregou e plante dois erros em uma cópia. Abra uma conversa nova, cole a versão para o chat do conferente, anexe a cópia e a fonte e veja se ele acha os dois.",
docs:["equipe-de-agentes"],
ex:{t:"Contrate o conferente",s:"Uma escola de idiomas fecha as mensalidades toda sexta. A planilha é feita à mão, a partir de 90 comprovantes. No mês passado, três famílias foram cobradas duas vezes. A direção pediu: “arrume um agente que resolva isso”.",
tarefa:["Escreva a missão do agente em uma frase.","Diga o que ele recebe, que chave leva e o que é proibido.","Descreva a prova: que erros você planta e que resultado aceita."],
criterios:["A missão é uma só e cabe em uma frase","O agente aponta, e não corrige nem escreve para as famílias","Ele recebe a planilha e os comprovantes e só tem a chave de ler","Cada diferença volta com o número do comprovante","A prova repete o erro do mês passado e tem pelo menos mais um"],
gabarito:"Missão: comparar cada linha da planilha de mensalidades com os comprovantes da semana e apontar o que não bate.\nRecebe: a planilha da semana e a pasta com os 90 comprovantes. Cada aluno aparece por um código, sem nome.\nChave: ler arquivos, e só.\nProibido: corrigir a planilha, escrever para as famílias e concluir que alguém está devendo.\nEntrega: uma tabela com o código, o que a planilha diz, o que o comprovante diz e o número dele. No fim, quantos conferiu e quantos não achou.\nProva: em uma cópia, repetir uma cobrança, trocar R$ 320 por R$ 230 e tirar um comprovante da pasta. Aceito quando ele achar os três, em duas rodadas seguidas, sem inventar diferença.\nQuem decide: a secretaria olha cada linha apontada e corrige. O agente não resolve a cobrança dupla. Ele mostra onde ela está, antes de a carta sair."},
fonte:[["Agentes no Claude Code: arquivo, chaves e como chamar","https://code.claude.com/docs/en/sub-agents"],["Skill, agente, plugin ou conexão: quando usar cada um","https://code.claude.com/docs/en/features-overview"],["Construir agentes: comece pelo mais simples","https://www.anthropic.com/engineering/building-effective-agents"],["Vários agentes em pesquisa: o que funcionou e quanto custou","https://www.anthropic.com/engineering/multi-agent-research-system"],["Plugins: o que funciona em cada lugar","https://claude.com/docs/plugins/platform-support"],["Curso oficial sobre agentes ajudantes","https://academy.claude.com/courses/introduction-to-subagents"]]}
);

// ---------- documentos
C.docsExtras=Object.assign(C.docsExtras||{},{
"equipe-de-agentes":{t:"Ficha da equipe de agentes",tipo:"documento",arq:"equipe-de-agentes.docx",aula:"agentes",r:"A missão e as chaves de cada um, a prova com erro plantado e a data de rever.",b:[
["p","Exemplo preenchido com um condomínio fictício, de 48 apartamentos. Troque pelo seu trabalho."],
["h","1. Preciso mesmo de um agente?"],
["c",["A leitura é grande, e eu só quero a conclusão, ou quero alguém que não viu como foi feito","A parte não depende de outra que ainda não terminou","A missão cabe em uma frase","Eu sei conferir a resposta"]],
["p","Faltou marcar algum? Faça na conversa."],
["h","2. A equipe"],
["t",["Agente","Missão","Chave","Entra quando"],[["Leitor de contratos","Separar preço, prazo, multa e o que não consta em cada proposta","Ler arquivos","Chega uma proposta nova"],["Pesquisador","Trazer o que se publicou sobre as três empresas, com link e data","Procurar na web","Antes da visita"],["Conferente","Comparar a tabela final com as propostas e apontar diferenças","Ler arquivos","Antes de mandar para a assembleia"]]],
["p","Nenhum deles muda arquivo, escreve para fornecedor ou escolhe a empresa. Quem escolhe é a assembleia."],
["h","3. O recado da missão"],
["p","O agente não viu a sua conversa. Preencha os cinco itens antes de chamar."],
["t",["Item","Resposta"],[["Missão","Comparar a tabela de custos com as três propostas"],["Material","tabela-limpeza.xlsx e as três propostas, em PDF"],["Regra","Citar a página. O que não estiver escrito, marcar “não consta”"],["Proibido","Corrigir a tabela ou recomendar uma empresa"],["Entrega","Tabela com o item, o que a tabela diz, o que a proposta diz e a página"]]],
["m","O recado, para copiar","Use um agente novo para [missão, em uma frase].\n\nEle recebe: [arquivos].\nRegra: citar [arquivo e página, ou link] em cada linha. O que não achar, escrever “não consta”.\nProibido: [o que ele não pode fazer].\nEntrega: [tabela, lista curta ou sim e não, com o motivo].\n\nNão conte a ele como o trabalho foi feito nem o que eu espero encontrar."],
["h","4. A prova com erro plantado"],
["t",["Erro que plantei na cópia","Onde","Rodada 1","Rodada 2"],[["R$ 5.400 virou R$ 4.500","Proposta B, linha 1","Achou","Achou"],["Multa apagada","Proposta C, linha 7","Achou","Achou"],["Conta de 12 meses feita com 11","Proposta A, linha 9","Passou","Achou"]]],
["t",["Medida","Rodada 1","Rodada 2"],[["Erros plantados que achou","2 de 3","3 de 3"],["Diferenças que não existiam","1","0"],["Minutos para eu ler o relatório","6","4"]]],
["p","O que mudei entre as rodadas: a missão passou a dizer “refaça cada conta”."],
["h","5. A decisão"],
["t",["O que a prova mostrou","O que fazer"],[["Achou tudo em duas rodadas seguidas","Fica. Marque a data de rever"],["Deixou passar um erro","Ajusta a missão e repete, com outro erro"],["Inventou diferença","Ajusta: peça a prova em cada linha"],["Ler o relatório demora mais que fazer","Sai"]]],
["t",["Assinatura","Resposta"],[["Conferente","Fica"],["Testado em","12 de janeiro"],["Rever em","31 de março"],["Quem responde pelo resultado","Quem administra o condomínio"]]],
["h","6. Regras da casa"],
["l",["Quem lê páginas da internet não muda arquivo.","Quem confere não corrige.","Dado de morador entra por código, sem nome nem telefone.","Agente novo começa com a chave de ler, e só.","Mudou a missão, o material ou o modelo? A prova se repete."]]]},
"ficha-com-e-sem":{t:"Ficha com e sem: teste uma skill em uma semana",tipo:"documento",arq:"ficha-com-e-sem.docx",aula:"skills",r:"O que olhar antes de instalar, o teste de cinco casos e a decisão: fica, ajusta ou sai.",b:[
["p","Exemplo preenchido com uma loja fictícia de bicicletas, que testou um conjunto de atendimento. Troque pelos seus casos."],
["h","1. Antes de instalar"],
["c",["A tarefa volta toda semana ou todo mês","Sei quem fez e abri a página dela","Li o que ela alcança: só orienta, lê, procura na web, muda arquivo, roda programa ou liga uma conta","Ela traz programa? Pedi ao Claude que explicasse o que ele faz","Vou testar com uma cópia, sem nome nem documento de ninguém","Sei onde desligar"]],
["h","2. O que contar"],
["t",["Medida","Como contar"],[["Correções","Cada vez que você pede para mudar algo"],["Minutos","Do primeiro pedido até você usar o resultado"],["Erro que passou","O que você só viu depois de enviar"]]],
["h","3. Com e sem"],
["p","O mesmo pedido e o mesmo material, cada um em uma conversa nova. Para o “sem”, desligue a skill."],
["t",["Caso","Sem: correções","Sem: minutos","Com: correções","Com: minutos"],[["Troca de capacete","4","11","1","5"],["Promoção que acabou ontem","3","9","2","8"],["Freio com defeito","5","14","2","9"],["Prazo de entrega","1","4","1","5"],["Pedido fora da política","4","12","4","13"],["Total","17","50","10","40"]]],
["p","O que a tabela mostra: ajuda em troca e reclamação. Não ajuda em pergunta simples nem no que foge da política."],
["h","4. A decisão"],
["t",["O que a ficha mostra","Decisão"],[["Menos correções em três casos ou mais, sem erro novo","Fica"],["Ajuda em uns casos e atrapalha em outros","Ajusta: diga no pedido quando usar"],["Empatou","Sai. Skill que não ajuda só ocupa espaço"],["Um erro passou por causa dela","Sai hoje"]]],
["h","5. O meu kit"],
["t",["Peça","Papel","Desde","Rever em"],[["Conjunto de atendimento","Faz o trabalho","5 de janeiro","5 de fevereiro"],["Conferente","Confere","12 de janeiro","5 de fevereiro"],["Tom da loja, feita por mim","Guarda o jeito da casa","19 de janeiro","5 de fevereiro"]]],
["h","6. Uma vez por mês"],
["c",["Tirei o que não usei neste mês","Vi se a página de cada peça mudou: quem faz, o que alcança e a licença","Repeti um caso da tabela, para ver se continua bom","Troquei a data de rever"]]]}
});
}
