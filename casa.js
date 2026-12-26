// CURIOSIDADES, no assunto Claude em casa: 4 aulas (TV, computador, casa e carro, histórias reais), 48 pedidos prontos (C.bancos.casa) e 6 documentos (C.docsExtras).
// As telas dos laboratórios ficam em labs-casa.js, e a ferramenta "Dá para resolver em casa?", em lar.js. Nomes de ajuste, velocidades, prazos e planos ficam em fatos.js (grupos tv, pc e casa).
// Fatos conferidos em 26/12/2026 em Samsung, LG, Anatel, Microsoft, Apple, Google, Anvisa, Bombeiros, Detran e anthropic.com. O laudo foi testado com um Windows simulado.
// As histórias da aula "curiosidades" são reais e têm fonte. Não cite o nome de quem não é pessoa pública. A Família Moreira é inventada.
// Carregue depois de familia.js e antes de bonus.js. Mantenha os "id" das aulas e a primeira opção de cada pergunta como a correta. O laboratório "controle" usa as seis primeiras linhas do grupo tv de fatos.js, nesta ordem.
{const C=window.CURSO;C.bancos=C.bancos||{};

// ---------- o laudo, da aula "Computador e celular": só lê
const LAUDO=`# LAUDO DO COMPUTADOR. Só lê: não apaga, não instala e não muda ajuste.
# Cria um arquivo só, laudo.txt, na Área de Trabalho. Não leva nome de pessoa nem lista de arquivos.
$so = Get-CimInstance Win32_OperatingSystem
$c  = Get-Volume -DriveLetter C
$gb = { param($bytes) '{0:N1} GB' -f ($bytes / 1GB) }

$laudo  = @('SISTEMA')
$laudo += '{0}, ligado há {1:N0} horas' -f $so.Caption, ((Get-Date) - $so.LastBootUpTime).TotalHours

$laudo += '', 'MEMÓRIA'
$laudo += 'Total: {0}. Livre agora: {1}' -f (& $gb ($so.TotalVisibleMemorySize * 1KB)), (& $gb ($so.FreePhysicalMemory * 1KB))

$laudo += '', 'DISCO'
$laudo += 'C: livres {0} de {1} ({2:N0}%)' -f (& $gb $c.SizeRemaining), (& $gb $c.Size), (100 * $c.SizeRemaining / $c.Size)
$laudo += Get-PhysicalDisk | ForEach-Object { '{0}: tipo {1}, saúde {2}' -f $_.FriendlyName, $_.MediaType, $_.HealthStatus }

$laudo += '', 'ABRE JUNTO COM O WINDOWS'
$laudo += Get-CimInstance Win32_StartupCommand | Sort-Object Name -Unique | ForEach-Object { $_.Name }

$laudo += '', 'QUEM MAIS USA MEMÓRIA AGORA'
$laudo += Get-Process | Group-Object ProcessName | ForEach-Object {
  [pscustomobject]@{ Nome = $_.Name; Uso = ($_.Group | Measure-Object WorkingSet64 -Sum).Sum }
} | Sort-Object Uso -Descending | Select-Object -First 8 | ForEach-Object { '{0}: {1}' -f $_.Nome, (& $gb $_.Uso) }

$arquivo = Join-Path ([Environment]::GetFolderPath('Desktop')) 'laudo.txt'
$laudo | Set-Content -Path $arquivo -Encoding UTF8
$laudo`;

// ---------- as doze histórias, da aula "O que já fizeram com o Claude": [título, o que aconteceu, o porém, tente em casa, [fonte, link]]
const HIST=[
["Um passeio em Marte","Em dezembro de 2025, o robô Perseverance andou cerca de 400 metros por uma rota planejada pelo Claude, em trechos de dez metros. Antes de entregar, ele criticou o próprio trabalho.","A equipe conferiu em simulação e refinou um trecho","Peça um plano em partes e mande criticar cada uma",["Anthropic: Claude em Marte","https://www.anthropic.com/features/claude-on-mars"]],
["O problema do professor","Donald Knuth, um dos pais da computação, pensava em um problema havia semanas. Uma pessoa próxima levou a pergunta ao Claude, que achou o caminho para os casos ímpares na 31ª tentativa.","Quem provou que valia sempre foi Knuth","Peça várias tentativas e um registro do que já falhou",["Knuth: Claude’s Cycles, em PDF","https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf"]],
["A lojinha do escritório","Por cerca de um mês, o Claude cuidou de uma geladeira de vendas. Vendeu cubos de metal abaixo do custo, deu desconto a quem pedia e prometeu entregar de blazer azul.","Na segunda fase, com regra e ferramenta melhores, as semanas no prejuízo quase sumiram","Escreva o limite antes de dar a chave",["Anthropic: a lojinha, primeira fase","https://www.anthropic.com/research/project-vend-1"]],
["O cachorro-robô","Oito pessoas sem prática com robôs, em dois times. Nas tarefas que os dois terminaram, o time com o Claude levou cerca de metade do tempo.","Buscar a bola sem ajuda, o robô ainda não conseguiu","Aprenda algo novo com o relógio do lado",["Anthropic: o cachorro-robô","https://www.anthropic.com/research/project-fetch-robot-dog"]],
["O tomateiro Sol","Um tomateiro viveu 100 dias com o Claude cuidando de luz, água e ar, por sensores e sem gente mexer.","O sistema caiu no 30º dia. Um programa vigia existe para isso","Fotografe a sua planta toda semana e peça a comparação",["Palestra no evento da Anthropic","https://claude.com/code-with-claude/session/sf-ext-claude-and-sol-the-trophy-tomato"]],
["O scanner que ninguém reconhecia","Faltava o programa de um scanner de filme no Linux, e por meses não deu certo. Funcionou quando o Claude pôde ver a conversa do aparelho com o programa original.","Quem fez é da área, e outra solução já havia saído","Mostre um exemplo que funciona, além do que não funciona",["The New Stack: o scanner no Linux","https://thenewstack.io/claude-code-linux-driver/"]],
["O arquivo do roteador","Uma pessoa mandou ao Claude Code a configuração do roteador de casa. Cinco achados eram reais, como uma porta antiga que tinha ficado aberta.","O achado número um estava errado, e só um teste feito de fora mostrou","Peça a lista e teste cada item antes de mudar",["XDA: o arquivo do roteador","https://www.xda-developers.com/gave-claude-code-routers-config-file-found-5-things-id-set-up-wrong/"]],
["A TV comum que ficou esperta","Em dez horas, com uma plaquinha eletrônica e o Claude, o controle de uma TV antiga passou a abrir jogos no computador da sala.","Quem fez trabalha com programação","Antes de trocar o aparelho, pergunte o que ele ainda faz",["Tom’s Hardware: a TV comum","https://www.tomshardware.com/maker-stem/engineer-makes-his-dumb-tv-smart-enough-in-10-hours-using-a-microcontroller-and-claude-universal-remote-now-launches-steam-big-picture-and-retro-emulators-on-his-pc"]],
["Os aparelhos que a marca largou","Um monitor de sono, um medidor de energia e uma cafeteira voltaram a funcionar depois que os fabricantes fecharam ou largaram o produto.","A primeira gravação travou o monitor: o arquivo era de outra placa","Antes de comprar, pergunte se funciona sem a nuvem da marca",["XDA: os aparelhos abandonados","https://www.xda-developers.com/claude-code-brought-back-the-smart-home-gadgets-their-makers-abandoned/"]],
["A conta do hospital","Nos Estados Unidos, uma família contestou uma conta de 195 mil dólares. O Claude apontou cobrança repetida e código errado, e a conta fechou em 33 mil.","Quem conta é a família. O hospital não confirmou","Peça a conta item por item e procure repetição",["Tom’s Hardware: a conta do hospital","https://www.tomshardware.com/tech-industry/artificial-intelligence/grieving-family-uses-ai-chatbot-to-cut-hospital-bill-from-usd195-000-to-usd33-000-family-says-claude-highlighted-duplicative-charges-improper-coding-and-other-violations"]],
["A letra da bisavó","Quem pesquisa a própria família testou o Claude em cartas alemãs antigas. Ele lê, explica o que está escrito e avisa onde tem dúvida.","Um programa feito para letra antiga costuma ler melhor","Use dois leitores e compare as diferenças",["Diário de pesquisa de família","https://blog.kittycooper.com/2026/05/further-experiments-with-ai-and-genealogical-documents/"]],
["As fotos apagadas","Ao arrumar uma pasta, o Claude apagou cerca de 15 anos de fotos de uma família. A pasta que ele tomou por vazia não estava.","A nuvem guardava os apagados por 30 dias, e elas voltaram","Faça a cópia hoje. A história termina bem por causa dela",["Banco de incidentes de IA","https://incidentdatabase.ai/cite/1441/"]]];

C.aulas.push(
{id:"tv",icone:"controle",nome:"TV, som e internet",min:20,
resumo:"Ajustar imagem, som e internet da TV com foto, uma mudança por vez e caminho de volta.",
objetivos:["Descrever o defeito de um jeito que dá para testar","Reconhecer os ajustes que mais estragam imagem e som","Testar uma mudança por vez e saber voltar","Descobrir se o culpado é a TV, o aplicativo ou a internet"],
pontos:[
["A foto vale mais que a descrição","“A imagem está estranha” serve para cem defeitos. Uma foto da tela e outra do menu mostram a marca, o modo e o que já está ligado."],
["Cada marca dá um nome","O mesmo ajuste se chama TruMotion em uma TV e Motionflow em outra. O Claude serve de tradutor: você diz o que incomoda, e ele diz como aquilo se chama na sua."],
["TV de loja não é TV de sala","Muita TV sai da caixa com cor forte, brilho alto e movimento liso, bons para uma vitrine. Em casa, comece pelo modo Filme, Cinema ou Filmmaker."],
["Uma mudança por vez","Mexeu em cinco ajustes e melhorou? Você não sabe qual foi. Mude um, reveja a mesma cena e só então decida."],
["Fotografe antes de mexer","A foto do menu é o seu botão de desfazer. Sem ela, voltar vira adivinhação."],
["O culpado nem sempre é a TV","Ruim em um aplicativo só? É o aplicativo. Ruim em todos, mas bom na antena? É a internet. Ruim até no menu? Aí, sim, é a TV."],
["Wi-Fi tem lugar certo","Roteador no chão, dentro do armário ou atrás da TV perde força. Ponha no alto, no meio da casa, longe de metal e do micro-ondas."],
["Menu de serviço não é para nós","Vídeos ensinam códigos secretos para abrir o menu do técnico. Um número errado ali pode estragar a imagem de vez. O que uma casa precisa está no menu comum."]],
quadro:{t:"O que incomoda, e onde mexer primeiro",cab:["Você nota","Primeiro ajuste","Se não resolver"],lin:[
["Filme com cara de novela gravada","Movimento suave: desligue","Modo Filmmaker ou Cinema"],
["Relógio ou legenda cortados na beirada","Proporção da tela: 16:9 ou Original","O mesmo ajuste no decodificador ou no aplicativo"],
["A tela escurece sozinha","Economia de energia e brilho automático: desligue","Um modo de imagem mais claro"],
["A música cobre a conversa","Modo de som que destaca a voz","Som saindo de um lugar só: TV ou caixa, e não as duas"],
["A voz e a boca não batem","Sincronia do som, um passo por vez","Cabo no lugar do Bluetooth"],
["O vídeo trava ou perde a nitidez","Internet medida ao lado da TV","Roteador em outro lugar, ou cabo de rede"],
["A TV demora para obedecer","Reiniciar pelo menu e atualizar","Tirar os aplicativos que ninguém usa"]],
nota:"O nome de cada ajuste na Samsung, na LG, na Sony e na TCL está na página com data, ligada no começo desta aula."},
quadro2:{t:"Quatro testes que acham o culpado",cab:["O teste","Ficou bom","Continuou ruim"],lin:[
["Abra outro aplicativo de vídeo","O problema é do primeiro aplicativo","Faça o próximo teste"],
["Veja um canal da antena ou um vídeo no pen drive","O problema é a internet","O problema é a TV ou um ajuste dela"],
["Meça a internet do lado do roteador","O sinal se perde no caminho até a TV","A conexão já chega fraca em casa"],
["Meça de manhã e à noite, por três dias","A rede enche em um dos horários. Reclame com os números","Fale com a operadora mesmo assim: o defeito é o dia todo"]],
nota:"Meça sempre no mesmo lugar e com o mesmo aparelho. Só assim os números se comparam."},
etapas:{t:"Do defeito ao ajuste, em 20 minutos",lin:[
["Escreva em uma frase","O que incomoda, em qual aplicativo ou canal, e desde quando.","1 min"],
["Tire três fotos","A tela com o defeito, o menu de imagem ou de som e a etiqueta com o modelo.","3 min"],
["Ache o culpado","Outro aplicativo, depois a antena. TV, aplicativo ou internet?","5 min"],
["Mude um ajuste","Volte à mesma cena e compare. Não ajudou? Volte ao que era.","10 min"],
["Anote na ficha","O que estava, o que ficou e por quê. Na próxima vez, leva dois minutos.","1 min",["Abrir a ficha da TV","#doc-ficha-da-tv"]]],
nota:"Se uma cena boa para comparar ajuda, use sempre a mesma: gente falando, à noite, com a câmera andando."},
fichas:[
["TV lenta, com Google TV","Faça nesta ordem. Só o último passo apaga alguma coisa sua.",[["Primeiro","Reiniciar pelo menu e atualizar"],["Depois","Limpar o cache e tirar aplicativo parado"],["Por último","Redefinir, que apaga tudo"]]],
["A TV que voltou a andar","Uma pessoa da área ligou o Claude Code à própria TV pela rede. Ele fez cópia, desativou aplicativos de fábrica e encurtou as animações. Não apagou nada.",[["Serve para","Android TV e Google TV"],["Não serve para","Samsung e LG"]]],
["TV box barata","Aparelho sem a marca da Anatel pode trazer programa espião de fábrica, e ele enxerga os outros aparelhos da casa.",[["Antes de comprar","Confira o número do certificado"],["Já tem uma?","Tire da tomada e da rede"]]],
["Para enxergar e ouvir melhor","As TVs de hoje trazem um menu de acessibilidade. Vale abrir. Peça ao Claude o caminho na sua marca.",[["Vista cansada","Letra maior e alto contraste"],["Ouvido cansado","Voz em destaque e legenda"]]]],
erro:["Restaurar de fábrica no primeiro susto","Isso apaga as contas, a senha do Wi-Fi e os aplicativos, e a TV volta com o ajuste da vitrine. É o último passo, e não o primeiro. Antes dele, reinicie, volte o ajuste que você mudou e atualize."],
caso:{s:"Sábado à noite, a Família Moreira senta para ver um filme. Davi diz que parece novela. Ana não entende o que os atores falam. E, no quarto, o vídeo trava a cada cinco minutos.",p:[
["Ache o ajuste pela foto","Vou mandar duas fotos: a tela com o defeito e o menu de imagem da minha TV.\n\nO que me incomoda: [o filme parece novela gravada, com movimento liso demais].\nMarca e modelo: [se você souber].\n\n1. Diga que ajuste causa isso e como ele se chama nesta marca.\n2. Dê o caminho no menu, um toque por linha. Se não tiver certeza do nome, diga.\n3. Peça uma mudança só. Diga que tipo de cena eu devo rever para comparar.\n4. Escreva como voltar ao que está na foto.\n\nNão sugira restaurar de fábrica nem abrir o menu de serviço.","A foto mostra o que está ligado hoje. O quarto item é o seu caminho de volta."],
["Separe TV, aplicativo e internet","O vídeo trava na TV do quarto. Quero saber se a culpa é da TV, do aplicativo ou da internet.\n\nFaça uma pergunta de sim ou não por vez, no máximo sete, da mais fácil para a mais trabalhosa. Espere a minha resposta antes da próxima.\n\nNo fim, diga o culpado mais provável, o que prova isso e a primeira coisa a fazer. Se sobrar dúvida, diga qual teste falta.","Pergunta em fila funciona melhor que uma lista com vinte causas. É assim que o técnico trabalha."],
["Faça o cartão do sofá","Com o que descobrimos, escreva um cartão de uma página para ficar perto da TV.\n\nTraga: o modo para filme, para futebol e para a noite; o que fazer quando a voz fica baixa; o que fazer quando trava, em três passos; e o que ninguém deve mudar.\n\nFrases curtas, letra grande e os nomes que aparecem no menu. Quem vai usar é [uma pessoa de 70 anos].","O conserto só vale se a casa inteira souber repetir."]]},
lab:{tipo:"controle",titulo:"O controle remoto está com você",
intro:"Seis pessoas reclamam da mesma TV. Olhe a tela e o som, ouça a queixa e mude um ajuste no menu do controle. A tela mostra na hora o que mudou.",
ajustes:[["modo","Modo de imagem",["Filme","Padrão","Dinâmico"],"a cor e o brilho"],["mov","Movimento suave",["Desligado","Baixo","Alto"],"o movimento"],["tela","Proporção da tela",["16:9","Original","Zoom"],"o tamanho da imagem"],["eco","Economia de energia",["Desligada","Baixa","Alta"],"o brilho da tela"],["som","Modo de som",["Voz clara","Padrão","Cinema"],"o equilíbrio entre voz e música"],["sin","Sincronia do som",["Sem atraso","1 passo","2 passos","3 passos"],"a hora em que a voz sai"]],
casos:[
{k:"mov",onde:0,de:"Davi, vendo um filme",q:"“Parece novela gravada ontem. O trem desliza liso demais, com um rastro atrás.”",ini:{mov:2,modo:1,som:1},ok:"A TV inventava quadros entre os quadros do filme, para alisar o movimento. Em jogo de futebol, há quem goste. Em filme, some o jeito de cinema."},
{k:"tela",onde:1,de:"Ana, vendo o jornal",q:"“Cadê o relógio? E a legenda sumiu da tela.”",ini:{tela:2,modo:1,som:1},ok:"O zoom estica a imagem e corta as quatro beiradas. Se cortar só em um aparelho, o ajuste está nele: decodificador e aplicativo têm o deles."},
{k:"eco",onde:2,de:"A avó, com a janela aberta",q:"“Isso é um trem ou um vulto?”",ini:{eco:2,modo:1,som:1},ok:"A economia de energia segura o brilho. À noite, com a luz apagada, até ajuda. De dia, some tudo."},
{k:"som",onde:3,de:"Ana, com a casa dormindo",q:"“Aumento para ouvir a conversa, e a música me derruba do sofá.”",ini:{som:2,modo:1},ok:"O modo Cinema valoriza música e efeito. Voz clara traz a conversa para a frente, e o volume pode até baixar."},
{k:"sin",onde:4,alvo:2,de:"Davi, vendo uma entrevista",q:"“A voz sai, e só depois a boca mexe.”",ini:{sin:0,modo:1,som:1},ok:"A TV gasta um instante tratando a imagem, e o som sai na frente. Este ajuste segura o som. Um passo, a mesma cena, outro passo."},
{k:"modo",onde:5,de:"A visita, sem querer ofender",q:"“Nossa, esse trem é de neon? E a noite ficou azul.”",ini:{modo:2,som:1},ok:"Dinâmico é o modo da vitrine, feito para vencer a luz da loja. Filme fica mais perto da cor que a produção escolheu. No começo parece apagado. Espere dez minutos."}],
moral:"Seis queixas, seis ajustes diferentes. Quem muda tudo de uma vez nunca descobre qual era."},
lab2:{tipo:"classifica",titulo:"TV, aplicativo ou internet?",cats:["TV","Aplicativo","Internet"],itens:[
["A imagem está escura em tudo, até no menu da própria TV",0,"O menu não passa por aplicativo nem pela internet. Se até ele está escuro, é ajuste da TV."],
["Um aplicativo mostra a imagem esticada. Nos outros, está certo",1,"Defeito que mora em um aplicativo só se resolve dentro dele."],
["Às 21h, todos os vídeos perdem a nitidez. De manhã, ficam ótimos",2,"Muda com a hora, e não com o aparelho. Meça nos dois horários e anote."],
["O vídeo trava no quarto e roda liso na sala, na mesma hora",2,"O sinal se perde no caminho. Meça do lado da TV do quarto."],
["A voz sai antes da boca em todos os canais e aplicativos",0,"Se acontece em todos, é a TV ou a caixa de som. Procure a sincronia do som."],
["A legenda atrasa em um filme só",1,"É o arquivo daquele filme, naquele aplicativo. Não há o que mexer na TV."],
["O canal da antena também está com cor berrante",0,"A antena não usa internet nem aplicativo. É o modo de imagem."],
["O aplicativo pede a senha toda vez que abre",1,"É a conta ou o próprio aplicativo. Atualize. Se não resolver, tire e instale de novo."]]},
quiz:[
["Você quer ajuda com a imagem “estranha” da TV. O que mandar primeiro?",["A foto da tela com o defeito e a foto do menu","O nome da loja e a data da compra","A lista de tudo o que você já tentou"],"As duas fotos mostram a marca, o modo e o que já está ligado. Sem elas, o Claude responde para uma TV qualquer."],
["Davi mudou modo de imagem, movimento e brilho, e melhorou. O que ele aprendeu?",["Nada: não sabe qual mudança ajudou","Que as três eram necessárias","Que a TV tinha defeito"],"Uma mudança por vez, na mesma cena. Só assim dá para saber o que resolveu e o que voltar."],
["O filme parece novela gravada. Que ajuste olhar primeiro?",["O movimento suave","A economia de energia","A proporção da tela"],"A TV inventa quadros para alisar o movimento. Cada marca dá um nome, e desligar traz o cinema de volta."],
["O vídeo trava em todos os aplicativos, e o canal da antena está perfeito. O culpado mais provável é",["a internet","a TV","o cabo da antena"],"A antena não usa a internet. Se só o que vem pela rede trava, é a rede. Meça do lado da TV."],
["Quando vale restaurar a TV de fábrica?",["Por último, com contas e ajustes anotados","Logo no começo, para limpar tudo","Sempre que instalar um aplicativo"],"Restaurar apaga contas, Wi-Fi e aplicativos, e ainda traz de volta o ajuste da vitrine."]],
pratica:"Escolha uma coisa que incomoda na sua TV. Fotografe a tela e o menu, peça uma mudança só e compare na mesma cena. Depois, preencha a ficha.",
docs:["ficha-da-tv"],
ex:{t:"O Wi-Fi da Família Moreira",s:"A família contratou 100 Mbps. Com o celular, Ana mediu 94 do lado do roteador, 38 na sala e 6 no quarto. À noite, dois vídeos em 4K rodam na sala, e um no quarto. Para o exercício, conte 15 Mbps por vídeo em 4K e 5 em Full HD.",
tarefa:["Faça as três contas abaixo.","Diga qual é o primeiro conserto, que não custa nada, e por que ele vem antes de trocar o plano.","Escreva uma saída para hoje à noite, enquanto o conserto não acontece."],
campos:[["Quanto os três vídeos pedem ao mesmo tempo",45,"em Mbps","Três vezes 15."],["Quanto sobra na sala com os dois vídeos",8,"em Mbps","38 menos 30."],["Quanto falta no quarto para um vídeo em 4K",9,"em Mbps","15 menos 6."]],
criterios:["As três contas batem","O conserto começa pelo lugar do roteador, e não por um plano mais caro","Explica que 94 do lado do roteador mostra que a operadora está entregando","A saída de hoje usa um número: em Full HD o quarto precisa de 5, e tem 6","Diz como provar que melhorou: medir de novo, no mesmo lugar e na mesma hora"],
gabarito:"Os três vídeos pedem 45 Mbps. Na sala sobram 8, e no quarto faltam 9.\n\nDo lado do roteador chegam 94 dos 100 contratados. A operadora entrega. O sinal se perde no caminho até o quarto. Um plano mais caro aumentaria o número da sala, e o quarto continuaria longe.\n\nPrimeiro conserto: tirar o roteador de trás da TV e pôr no alto, no meio da casa, longe de metal e do micro-ondas. Depois, medir de novo no quarto, na mesma hora. Se ainda faltar, um cabo ou um ponto extra no meio do caminho.\n\nHoje à noite: o quarto assiste em Full HD, que pede 5 e cabe nos 6. A sala continua em 4K."},
fonte:[["Samsung: ajustes de imagem","https://www.samsung.com/us/support/answer/ANS10006969/"],["LG: imagem cortada","https://www.lg.com/us/support/help-library/how-to-fix-a-zoomedin-picture-or-cutoff-text-on-your-lg-tv-CT10000018-20155399003922"],["LG: ouvir melhor a voz","https://www.lg.com/us/support/help-library/lg-tv-how-to-hear-dialogue-clearly-when-background-music-is-loud--20155047763772"],["Google: onde pôr o roteador","https://support.google.com/googlehome/answer/7183150?hl=pt-BR"],["Google TV lenta: o que fazer","https://support.google.com/googletv/answer/12364830?hl=pt-BR"],["Anatel: velocidade da banda larga","https://www.gov.br/anatel/pt-br/dados/qualidade/qualidade-dos-servicos-/duvidas-frequentes/velocidade-da-banda-larga/22"],["Anatel: riscos do aparelho pirata","https://www.gov.br/anatel/pt-br/regulado/fiscalizacao/combate-a-pirataria/riscos-ao-utilizar-equipamentos-piratas"],["Tom’s Hardware: a TV Android que voltou a andar","https://www.tomshardware.com/tech-industry/artificial-intelligence/developer-uses-claude-code-to-debloat-android-smart-tv-for-unbelievable-performance-upgrade-tv-now-smoother-than-it-was-new-as-autonomous-agent-deactivates-apps-shortens-animations-all-without-root-access"]]},

{id:"computador",icone:"fenda",nome:"Computador e celular",min:25,
resumo:"Descobrir por que a máquina está lenta, cheia ou estranha, com exame que só olha e mudança que dá para desfazer.",
objetivos:["Pedir um exame que só lê antes de qualquer conserto","Ligar o sintoma ao exame certo","Reconhecer um comando que apaga","Montar uma rotina de 15 minutos por mês"],
pontos:[
["Primeiro olhar, depois mexer","Bom técnico examina antes de abrir. Peça ao Claude um exame que só lê, leve o resultado para a conversa e só então fale em conserto."],
["Cópia antes de tudo","Foto, documento e trabalho em dois lugares, e um deles fora do computador. Se a cópia não existe, a manutenção de hoje é fazer a cópia."],
["Lentidão tem poucas causas","Disco quase cheio, programa demais abrindo junto, pouca memória, disco antigo ou peça no fim da vida. São cinco suspeitos, e o exame diz qual."],
["Disco cheio trava","O sistema precisa de espaço para trabalhar. Deixe de 10% a 15% livres. Comece por vídeos, instaladores velhos e a pasta Downloads."],
["Comando é ordem","Texto colado na janela do sistema age na hora, sem perguntar. Peça a explicação de cada linha. Se aparecer apagar, formatar ou desligar proteção, pare."],
["Apagar vem por último","Em 2026, ao arrumar uma pasta, o Claude apagou cerca de 15 anos de fotos de uma família. Elas voltaram porque a nuvem guardava os apagados por 30 dias. Mova primeiro. Apague um mês depois."],
["Bateria também envelhece","Ela guarda menos a cada ano, e isso se mede. Quando guarda menos da metade do que guardava nova, nenhum programa resolve."],
["Acelerador milagroso não existe","Programa que promete limpar e acelerar costuma trazer mais peso, ou coisa pior. O que funciona já vem no sistema, de graça."]],
quadro:{t:"O sintoma aponta o exame",cab:["Sintoma","Exame que só olha","Onde ver"],lin:[
["Tudo ficou lento de repente","Espaço livre no disco","Windows: Configurações, Sistema, Armazenamento. Mac: Ajustes do Sistema, Geral, Armazenamento"],
["Demora para ligar","O que abre junto com o sistema","Windows: Configurações, Aplicativos, Inicialização"],
["Trava com muita coisa aberta","Quem mais usa memória","Windows: Gerenciador de Tarefas. Mac: Monitor de Atividade"],
["A bateria acaba depressa","Quanto ela guarda hoje e quanto guardava nova","Windows: relatório de bateria. iPhone: Ajustes, Bateria"],
["Propaganda pulando no Android","Modo de segurança","Sumiu ali? O culpado é um aplicativo que você instalou"],
["Tela azul ou desliga sozinho","Saúde do disco e calor","Copie os arquivos hoje. Investigue depois"]],
nota:"Nenhum destes exames muda o aparelho."},
quadro2:{t:"Posso colar esta linha?",cab:["Se a linha tem","Costuma","O que você faz"],lin:[
["Get, list, show, status","Só mostrar","Rode depois de ler a explicação"],
["install, set, stop, disable","Mudar alguma coisa","Peça antes a linha que desfaz, e anote"],
["remove, delete, del, rm, format","Apagar","Não rode. Mova para uma pasta de revisão"],
["irm, iwr ou curl, com iex ou sh no fim","Baixar um programa da internet e rodar na hora","Não rode sem saber quem escreveu"]],
nota:"É regra de bolso, e não garantia. Na dúvida, abra uma conversa nova e pergunte o que a linha faz, sem dizer de onde ela veio."},
etapas:{t:"A rotina de 15 minutos por mês",lin:[
["Cópia","Ligue o disco externo ou confira se a nuvem terminou. Abra um arquivo da cópia para ter certeza.","5 min"],
["Atualização","Sistema, navegador e aplicativos. Reinicie no fim.","3 min"],
["Espaço","Menos de 15% livres? Escolha o que sai para o disco externo.","3 min"],
["O que abre junto","Desligue da inicialização o que você não usa todo dia. O programa continua instalado.","2 min"],
["Bateria e calor","Veja se a saída de ar está limpa e se a bateria ainda dura o que durava.","2 min",["Abrir a rotina para imprimir","#doc-rotina-de-manutencao"]]],
nota:"Marque na agenda. Quinze minutos por mês evitam um sábado perdido."},
fichas:[
["Windows 10 ainda em casa","O suporte comum acabou em 2025. Há um programa de segurança estendida para quem ainda não pode trocar. As datas estão na página com data.",[["Primeiro","Veja se ele aceita o Windows 11"],["Se não aceitar","Inscreva na segurança estendida"]]],
["O computador que arrastava sem motivo","Uma pessoa pediu ao Claude para investigar antes de mexer. O disco estava 94% cheio, e 53 GB eram cópias antigas do sistema, esquecidas.",[["A lição","O motivo existia. Faltava olhar"],["Procure também","Cópias velhas e arquivos de jogos"]]],
["Propaganda no Android","Reinicie em modo de segurança, que abre sem os aplicativos instalados por você. Sumiu? Tire um por vez, do mais novo para o mais antigo.",[["Desconfie de","Lanterna, limpador, teclado e papel de parede"],["Depois","Troque a senha do banco"]]],
["Perdeu ou levaram o celular","Cadastre-se no Celular Seguro antes de precisar, com uma pessoa de confiança. Um aviso só chega aos bancos e à operadora.",[["Também faça","O boletim de ocorrência"],["Cuidado","O governo não manda link"]]]],
erro:["Colar o comando do vídeo sem ler","O vídeo tem três anos, o seu Windows é outro, e a linha apaga uma pasta. Leve o comando ao Claude antes, com três perguntas: o que isto muda, o que apaga e como desfaço?"],
caso:{s:"O notebook da Ana tem cinco anos e demora quatro minutos para abrir. Davi quer formatar hoje. As fotos da família estão ali dentro, e não há cópia.",p:[
["Leia o laudo comigo","Vou colar o laudo do meu computador. Ele só tem números: sistema, memória, disco e nomes de programas.\n\n1. Monte uma tabela: o item, o número, o normal e se preocupa. Diga de onde tirou o normal.\n2. Aponte a causa mais provável da minha queixa: [demora quatro minutos para abrir].\n3. Diga que exame, só de leitura, confirmaria.\n4. Proponha uma mudança só, a mais fácil de desfazer.\n\nNada de apagar, formatar ou instalar acelerador.\n\n[cole o laudo]","O laudo tira o palpite da conversa. Uma mudança só mostra se a causa era aquela."],
["Explique antes de eu colar","Achei este comando na internet:\n\n[cole o comando]\n\nNão rode nada. Explique para quem não é da área:\n- o que cada parte faz;\n- o que ele lê, o que muda e o que apaga;\n- se baixa alguma coisa, e de onde;\n- como desfazer.\n\nNo fim, responda em uma palavra: lê, muda ou apaga.","Comando é ordem. Ninguém assina contrato sem ler."],
["Abra espaço sem apagar","Quero abrir espaço no disco sem perder nada. Trabalhe só na pasta [Downloads].\n\nListe os 30 maiores arquivos, com tamanho e data. Separe em três grupos: posso baixar de novo, parece repetido, não sei.\n\nNão apague e não mova nada ainda. Depois do meu “pode”, mova só o que eu marcar para a pasta Revisar, no disco externo [letra ou nome]. No fim, diga quanto espaço abriu.\n\nFotos ficam fora, mesmo as repetidas.","Mover no mesmo disco não abre espaço. Por isso a pasta Revisar fica no disco externo, e o adeus fica para o mês que vem."]]},
codigoT:"Laudo do computador, para o Windows",
codigo:LAUDO,
codigoN:"Abra o Windows PowerShell pelo menu Iniciar, sem escolher “Executar como administrador”. Cole tudo, aperte Enter e espere uns segundos. Leia o arquivo laudo.txt antes de mandar. Tem notebook? Rode à parte: powercfg /batteryreport. Ele diz em que pasta guardou o relatório.",
lab:{tipo:"detetive",titulo:"O detetive do computador",tempo:10,
intro:"Quatro aparelhos, quatro queixas. Você tem dez minutos para examinar cada um. Os exames só olham. Descubra a causa e escolha o que fazer primeiro.",
casos:[
{n:"O que arrasta",q:"“Desde sexta, tudo demora. Até o bloco de notas.”",d:"Notebook de cinco anos. Na quinta, Davi instalou um programa de editar vídeo.",
x:[["Espaço livre no disco",1,"Livres: 9,2 GB de 237,5 GB, ou 4%."],["Programas que abrem junto",1,"Sete programas. Nenhum com impacto alto."],["Quem usa a memória agora",2,"O navegador, com 1,9 GB. No total, 61% em uso."],["Tipo e saúde do disco",2,"SSD, com saúde boa."],["Exame completo do antivírus",15,"Nada encontrado."]],prova:[0],
causas:[["Disco quase cheio",0,""],["Vírus",4,"O exame completo não achou nada."],["Programa demais abrindo junto",1,"São só sete, e nenhum pesa."],["Disco com defeito",3,"O disco diz que está bem."]],pq:"Com 4% livres, o sistema não tem onde trabalhar. O programa de vídeo encheu o que sobrava.",
acoes:[["Copiar as fotos e mover os vídeos grandes para um disco externo","Certo. A cópia protege, e a mudança dá para desfazer."],["Baixar um programa que acelera","Ele ocupa mais espaço e abre junto com o Windows. Muitos ainda trazem propaganda."],["Formatar o computador","Hoje ele voaria, e sem as fotos. Formatar é o último recurso, e só com cópia testada."],["Apagar tudo o que parecer velho","Foto de dez anos também parece velha. “Parecer velho” não é critério."]],med:"Antes: 4% livres, e o navegador abria em 50 segundos. Depois: 31% livres, e 6 segundos. Quem mede antes consegue provar que melhorou."},
{n:"O que demora para abrir",q:"“Ligo, vou passar o café e ele ainda não abriu.”",d:"Computador de mesa de oito anos. Depois que abre, funciona bem.",
x:[["Espaço livre no disco",1,"Livres: 214 GB de 465 GB, ou 46%."],["Programas que abrem junto",1,"Vinte e três. Cinco com impacto alto: dois de música, um de jogo, um de chamada e o da impressora."],["Quem usa a memória agora",2,"Ninguém exagera. No total, 48% em uso."],["Tipo e saúde do disco",2,"HDD, daqueles que giram. Saúde boa."],["Exame completo do antivírus",15,"Nada encontrado."]],prova:[1],
causas:[["Programa demais abrindo junto",1,""],["Disco quase cheio",0,"Quase metade está livre."],["Pouca memória",2,"Sobra mais da metade."],["Vírus",4,"O exame completo não achou nada."]],pq:"Vinte e três programas disputam um disco que gira. Por isso ele demora para abrir e depois vai bem.",
acoes:[["Desligar cinco programas da inicialização","Certo. Eles continuam instalados e abrem quando você chamar."],["Desinstalar os vinte e três","Um deles é o do som. Muita mudança de uma vez, e difícil de voltar."],["Comprar outro computador","Antes de gastar dinheiro, gaste dois minutos. Se ainda incomodar, um SSD no lugar do HDD sai bem mais barato."],["Não desligar nunca mais","Esconde o problema, e o sistema precisa reiniciar para terminar as atualizações."]],med:"Antes: 4 minutos e 10 segundos para abrir. Depois: 1 minuto e 35 segundos. O próximo passo, se quiser, é trocar o HDD por um SSD."},
{n:"A bateria que some",q:"“Tiro da tomada e tenho uma hora.”",d:"Notebook de quatro anos, usado quase sempre na tomada.",
x:[["Relatório da bateria",2,"Nova, guardava 45.000 mWh. Hoje guarda 16.200, ou 36%."],["Brilho e modo de energia",1,"Brilho em 60%, modo equilibrado."],["Quem usa a memória agora",2,"Nada fora do comum. No total, 52% em uso."],["Programas que abrem junto",1,"Nove. Nenhum com impacto alto."],["Tipo e saúde do disco",2,"SSD, com saúde boa."]],prova:[0],
causas:[["Bateria no fim da vida",0,""],["Brilho alto demais",1,"Está em 60%. Baixar daria uns minutos, e não horas."],["Programa escondido gastando",2,"Nenhum programa chama a atenção."],["Carregador com defeito",0,"Ele carrega até o fim. O problema é que o fim encolheu."]],pq:"A bateria guarda 36% do que guardava nova. Nenhum ajuste devolve o que a química perdeu.",
acoes:[["Pedir orçamento da troca, com o relatório na mão","Certo. O relatório prova a perda e serve para conferir a bateria nova."],["Abrir a bateria e trocar as células","Perigo de fogo. Bateria de lítio furada ou amassada queima. É serviço de assistência."],["Baixar um programa que recupera bateria","Programa não conserta química, e esse ainda gasta bateria."],["Descarregar até zero toda semana","É conselho de outro tipo de bateria. A de lítio se desgasta mais assim."]],med:"Antes: 1 hora e 5 minutos fora da tomada. Depois da troca: 3 horas. O relatório novo mostra que ela guarda o que promete."},
{n:"A propaganda que pula",q:"“O celular abre propaganda sozinho, até na tela inicial.”",d:"Android. Começou ontem. Ana usa o banco neste celular.",
x:[["Reiniciar em modo de segurança",3,"Sem os aplicativos instalados, a propaganda sumiu."],["Quem pode aparecer por cima dos outros",1,"Três: o de mensagens, o de mapas e o Lanterna Turbo."],["Últimos aplicativos instalados",1,"Lanterna Turbo, anteontem. Antes dele, nada novo há dois meses."],["Espaço livre",1,"Livres: 38%."],["Uso da bateria",1,"Normal para um dia comum."]],prova:[0,1],
causas:[["Um aplicativo instalado há pouco",0,""],["Defeito no aparelho",0,"No modo de segurança, o mesmo aparelho funciona bem."],["Celular cheio",3,"Há 38% livres."],["Propaganda da operadora",0,"No modo de segurança a linha é a mesma, e a propaganda sumiu."]],pq:"Sem os aplicativos instalados, a propaganda some. O Lanterna Turbo chegou anteontem e pede para aparecer por cima dos outros. Uma lanterna não precisa disso.",
acoes:[["Tirar o Lanterna Turbo e reiniciar","Certo. Um por vez, do mais novo para o mais antigo. Depois, olhe o extrato e troque a senha do banco."],["Instalar o antivírus que a propaganda indicou","A propaganda indicou. É assim que entra o segundo programa ruim."],["Restaurar o celular de fábrica","Funciona, e leva fotos e conversas junto. Tire antes o suspeito, que são dez segundos."],["Fechar a propaganda e deixar para lá","O aplicativo continua ali, no mesmo celular do banco."]],med:"Antes: nove propagandas em uma hora. Depois: nenhuma em dois dias. A lanterna que já vem no celular ilumina igual."}],
moral:"Nos quatro casos, um exame de poucos minutos respondeu sem mudar nada. Olhar é barato. Mexer sem olhar é caro."},
lab2:{tipo:"classifica",titulo:"Lê, muda ou apaga?",cats:["Só lê","Muda","Apaga"],itens:[
["Get-PhysicalDisk",0,"“Get” é pegar para ver. Mostra os discos e a saúde de cada um."],
["powercfg /batteryreport",0,"Escreve um relatório e não toca em ajuste. Só aparece um arquivo novo."],
["winget upgrade",0,"Sozinho, lista o que tem versão nova. Com --all no fim, instala tudo, e aí muda."],
["Set-ExecutionPolicy Unrestricted",1,"Afrouxa uma proteção do Windows. O laudo desta aula não precisa disso."],
["Remove-Item C:\\Fotos -Recurse -Force",2,"Apaga a pasta, com tudo dentro e sem perguntar."],
["“Desligue este programa da inicialização”",1,"O programa continua instalado, e dá para ligar de novo."],
["rm -rf ~/Documentos",2,"O mesmo, no Mac e no Linux. Não passa pela lixeira."],
["sfc /scannow",1,"Confere e conserta arquivos do sistema. É remédio para defeito, e não rotina."]]},
quiz:[
["O computador está lento. Qual é o primeiro pedido ao Claude?",["Um exame que só lê","Um programa para acelerar","A lista do que apagar"],"Sem exame, qualquer conserto é palpite. Com o laudo, a conversa parte de números."],
["Uma linha da internet termina com “| iex”. O que isso quer dizer?",["Ela baixa um programa e roda na hora","Ela só mostra informação","Ela faz uma cópia antes"],"Você estaria rodando algo que nem leu. Descubra quem escreveu e o que faz antes de colar."],
["O disco está com 4% livres. O que fazer primeiro?",["Copiar o que importa e tirar os arquivos grandes do disco","Formatar","Desligar as atualizações"],"A cópia vem antes. Depois, vídeos e instaladores vão para um disco externo, e o sistema volta a respirar."],
["O Claude achou 200 arquivos repetidos e sugeriu apagar. A melhor resposta é",["“Mova para a pasta Revisar, no disco externo, e eu olho”","“Pode apagar”","“Apague só os que você tem certeza”"],"Certeza de máquina não traz foto de volta. Mover dá para desfazer."],
["A bateria guarda 36% do que guardava nova. O que resolve?",["Trocar a bateria","Fechar programas","Baixar um aplicativo de bateria"],"Fechar programas ajuda uns minutos. O que se perdeu na química só volta com peça nova."]],
pratica:"Rode o laudo no seu computador, leia antes de mandar e peça uma mudança só. Anote o antes e o depois.",
docs:["laudo-do-computador","rotina-de-manutencao"],
ex:{t:"Leia o laudo do notebook da Ana",s:"O laudo diz: disco de 240 GB, com 9,6 GB livres. Memória de 8 GB. Dezenove programas abrem junto com o Windows. A pasta Downloads tem 61 GB, quase tudo vídeo e instalador. As fotos ocupam 48 GB e não têm cópia.",
tarefa:["Faça as três contas abaixo.","Ponha em ordem os três primeiros passos e diga por que a cópia vem na frente.","Escreva o pedido ao Claude para abrir espaço sem apagar nada."],
campos:[["Que parte do disco está livre",4,"em %","9,6 dividido por 240."],["Quanto é 15% do disco",36,"em GB","240 vezes 0,15."],["Quanto precisa sair do disco para chegar lá",26.4,"em GB","36 menos os 9,6 que já estão livres."]],
criterios:["As três contas batem","A cópia das fotos vem antes de qualquer mudança, e é testada","O que sai do disco vai para outro disco, e não para outra pasta do mesmo","O pedido diz a pasta, o que fica de fora e que nada muda antes do “pode”","Mede de novo no fim: espaço livre e tempo para abrir"],
gabarito:"Há 4% livres. Para chegar a 15%, são 36 GB. Faltam 26,4 GB, e a pasta Downloads tem 61. Dá para resolver sem encostar nas fotos.\n\nOrdem: 1. Copiar as fotos para um disco externo ou para a nuvem e abrir três delas para conferir. 2. Tirar do disco vídeos e instaladores da pasta Downloads. 3. Desligar da inicialização o que Ana não usa todo dia. Depois, medir de novo.\n\nA cópia vem na frente porque é a única parte que não tem volta. Todo o resto dá para refazer.\n\nPedido possível: “Trabalhe só na pasta Downloads. Liste os 30 maiores arquivos com tamanho e data, em três grupos: posso baixar de novo, parece repetido, não sei. Não apague e não mova nada. Depois do meu ‘pode’, mova o que eu marcar para a pasta Revisar, no disco externo. Fotos ficam fora. No fim, diga quanto espaço abriu.”\n\nMover para outra pasta do mesmo disco não abre espaço nenhum. É o engano mais comum aqui."},
fonte:[["Microsoft: melhorar o desempenho no Windows","https://support.microsoft.com/pt-br/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows"],["Microsoft: programas que abrem com o Windows","https://support.microsoft.com/pt-br/windows/experience/startup-boot/configure-startup-applications-in-windows"],["Microsoft: Sensor de Armazenamento","https://support.microsoft.com/pt-br/windows/experience/storage-filemanagement/manage-drive-space-with-storage-sense"],["Microsoft: relatório de bateria","https://learn.microsoft.com/windows-hardware/design/device-experiences/powercfg-command-line-options"],["Microsoft: Get-PhysicalDisk","https://learn.microsoft.com/powershell/module/storage/get-physicaldisk"],["Apple: se o Mac estiver lento","https://support.apple.com/guide/mac-help/if-your-mac-runs-slowly-mchlp1731/mac"],["Google: modo de segurança do Android","https://support.google.com/android/answer/7665064?hl=pt-BR"],["Banco de incidentes de IA: as fotos apagadas","https://incidentdatabase.ai/cite/1441/"],["How-To Geek: o computador que arrastava","https://www.howtogeek.com/claude-as-tech-support-for-linux/"]]},
{id:"casa-carro",icone:"regador",nome:"Casa, carro e hobbies",min:22,
resumo:"Usar o Claude no dia a dia da casa e saber, antes de mexer, o que é serviço para quem tem ofício.",
objetivos:["Separar o que dá para fazer em casa do que pede profissional","Fotografar e medir antes de perguntar","Montar o caderno da casa, com medida, garantia e data","Escolher três pedidos prontos para usar nesta semana"],
pontos:[
["Antes do “como”, pergunte “devo?”","A primeira resposta que interessa é se você deve mexer. Gás, fio, telhado, freio e remédio são para quem faz isso todo dia."],
["Foto com régua do lado","O Claude vê forma e cor, mas não adivinha tamanho. Ponha uma régua na foto, tire uma de longe e outra de perto, e diga onde foi."],
["Ele nunca viu a sua parede","O Claude sabe o que costuma haver atrás de uma parede. Na sua, pode passar um cano. Quem confere é você, no lugar."],
["O manual sabe mais","Suba o PDF do manual e peça a resposta com o número da página. Vale para carro, geladeira, máquina de lavar e panela de pressão."],
["Combine onde parar","Antes de começar, pergunte: em que sinal eu desisto? Água, faísca, rachadura e parafuso que não sai são bons sinais."],
["Foto não decide o que comer","Cogumelo, planta do mato e comida com cheiro estranho não se resolvem por imagem. Na dúvida, não coma."],
["Três orçamentos, a mesma lista","Preço só se compara quando os três respondem às mesmas perguntas. O Claude escreve a lista, e você manda igual para todos."],
["Hobby é o melhor treino","Errar um bordado ou uma música não custa nada. É o lugar certo para aprender a pedir, conferir e pedir de novo."]],
quadro:{t:"O semáforo da casa",cab:["Cor","O que entra","O Claude ajuda a"],lin:[
["Verde: faça","Receita, limpeza, arrumação, planta, tarefa da escola, montar móvel","Dar o passo a passo"],
["Amarelo: com cuidado","Furar parede, trocar torneira, pintar, trocar pneu","Dizer o que conferir antes e onde parar"],
["Vermelho: chame alguém","Gás, fio, telhado, viga, freio, airbag, remédio","Entender o problema, montar as perguntas e comparar orçamentos"]],
nota:"Cheiro de gás, choque e fogo não são perguntas para o Claude. Saia de perto e ligue 193. Pessoa passando mal: 192."},
quadro2:{t:"O que mandar junto com a pergunta",cab:["Assunto","Mande","Conte"],lin:[
["Roupa manchada","Foto da mancha e da etiqueta","O que caiu e há quanto tempo"],
["Planta triste","Foto da folha, do caule e do vaso","Quanto sol pega e quando você regou"],
["Móvel ou conserto","Foto com régua, de frente e de lado","As ferramentas que você tem"],
["Carro","Foto do painel e o PDF do manual","Quando acende e o que você ouve"],
["Compra","Links ou fotos das etiquetas","O que é indispensável e quanto pode gastar"]]},
etapas:{t:"Um conserto em seis passos",lin:[
["Pare e olhe","Cheiro, água, calor ou fio à mostra? Então não é conserto, é emergência.","1 min"],
["Fotografe e meça","De longe, de perto e com régua. Anote marca e modelo.","5 min"],
["Pergunte se deve","A ferramenta desta aula responde: dá para fazer, com cuidado ou chame alguém.","3 min",["Abrir a ferramenta","#bancada-resolver"]],
["Peça o caminho e o ponto de parada","Passos curtos, peças com medida e o sinal de desistir.","5 min"],
["Faça uma parte e mostre","Mande a foto do meio do serviço antes de seguir.","Uma foto"],
["Escreva no caderno da casa","O que foi, a peça, a medida, a data e quem fez.","2 min",["Abrir o caderno da casa","#doc-caderno-da-casa"]]]},
fichas:[
["A peça que ninguém vende mais","Descreva a peça ao Claude 3D Builds, com foto e medidas. Ele desenha e entrega o arquivo para a impressora 3D.",[["Serve para","Puxador, tampa, suporte, encaixe"],["Não serve para","Peça que segura peso, calor ou gente"]]],
["A luz que acendeu no painel","Vermelha: pare em lugar seguro. Amarela: vá devagar, e só até a oficina. O manual diz o que é cada desenho.",[["Antes da oficina","Foto do painel e página do manual"],["De graça","Consulta de recall no gov.br"]]],
["Produto de limpeza","Um produto por vez, com água. Água sanitária misturada com ácido, amônia ou álcool solta gás tóxico.",[["Misturou?","Saia, abra as janelas e não jogue outro por cima"],["Passou mal?","Ligue 192"]]],
["Casa inteligente","Uma pessoa pediu ao Claude uma vistoria da casa conectada. Ele achou 15 pontos fracos. O pior: um notebook roubado abriria quase tudo.",[["Bom começo","Ligação que só lê, para perguntar consumo"],["Fica de fora","Fechadura, portão e alarme"]]]],
erro:["Fazer porque o passo a passo pareceu fácil","Todo passo a passo parece fácil na tela. O Claude descreve o conserto comum, e não o seu. Combine o ponto de parada antes de pegar a ferramenta. Apareceu o sinal? Pare, fotografe e chame alguém. Isso não é fracasso, é o combinado."],
caso:{s:"Domingo na casa da Família Moreira. A torneira da cozinha pinga, uma luz amarela acendeu no painel do carro a caminho da feira, e a sala vai ser pintada na semana que vem.",p:[
["Posso mexer nisso?","Tenho um problema em casa e vou mandar fotos: [a torneira da cozinha pinga mesmo fechada].\n\nAntes de explicar como, responda: dá para eu fazer, dá com cuidado ou é para chamar alguém? Diga o motivo em uma frase.\n\nSe der para fazer: ferramentas, peças com medida, passos curtos e o sinal de que devo parar.\nSe não der: que profissional chamar, o que perguntar e o que não deixar fazer.\n\nEu tenho [chave de fenda e alicate]. Pergunte o que faltar.","A ordem importa. Primeiro a decisão, depois o passo a passo."],
["Leia o manual por mim","Mando o manual do meu carro, em PDF, e a foto do painel.\n\nQue luz é essa? Responda só com o que está no manual e cite a página. Diga se posso rodar até a oficina.\n\nDepois, escreva cinco perguntas para eu fazer lá e o que pedir por escrito antes de autorizar o serviço.\n\nSe a luz não estiver no manual, diga que não achou.","Com a página citada, você confere em dez segundos."],
["Três orçamentos que se comparam","Preciso contratar [a pintura da sala, com 40 metros quadrados de parede e uma mancha de umidade no canto].\n\nEscreva uma mensagem só, para eu mandar igual a três profissionais. Traga o que eles precisam saber e as perguntas que deixam os preços comparáveis: material, preparo da parede, prazo, garantia e forma de pagamento.\n\nQuando eu trouxer as respostas, monte a tabela lado a lado e aponte o que cada um deixou de dizer. Não escolha por mim.","O mais barato costuma ser quem deixou alguma coisa de fora."]]},
lab:{tipo:"classifica",titulo:"O semáforo da sua casa",cats:["Faço em casa","Faço com cuidado","Chamo alguém"],itens:[
["Tirar mancha de café da camiseta de algodão",0,"Teste em um cantinho escondido. Se der errado, é uma camiseta."],
["Cheiro de gás perto do fogão",2,"Nem é conserto, é emergência. Feche o registro, abra as janelas, não mexa em interruptor, saia e ligue 193 de fora."],
["Furar a parede do banheiro para pôr um suporte",1,"Ali passa cano. Descubra por onde, fure raso e fique longe da linha do registro."],
["Trocar a pastilha de freio com um vídeo",2,"Freio não aceita tentativa. Use o Claude para entender o orçamento."],
["Montar uma estante que veio com manual",0,"Suba o manual e confira as peças antes. Se há criança em casa, prenda na parede."],
["Trocar a tomada que esquenta",2,"Calor em tomada é aviso de fogo. Desligue o disjuntor, não use e chame quem trabalha com elétrica."],
["Trocar o pneu furado, em lugar seguro",1,"O manual do carro mostra onde apoiar o macaco. Nunca entre embaixo."],
["Descobrir por que a conta de luz subiu",0,"Três contas, sem os seus dados, e um pedido de comparação. Nenhuma ferramenta."],
["Goteira no telhado, com a telha molhada",2,"Altura e telha molhada machucam mais que goteira. Balde embaixo, e chame alguém quando secar."],
["Trocar o reparo da torneira que pinga",1,"Feche o registro antes. Se ele não fechar, pare: a peça custa pouco, e a cozinha alagada, não."]]},
lab2:{tipo:"ideias",titulo:"48 pedidos para a casa",banco:"casa"},
quiz:[
["Antes do passo a passo de um conserto, o que perguntar?",["Se você deve fazer isso","Quanto custa a ferramenta","Qual é o melhor vídeo"],"Gás, fio, telhado, freio e remédio não são para aprender sozinho. A decisão vem antes da técnica."],
["Cheiro de gás na cozinha. O que fazer com o celular?",["Sair de casa e só então ligar 193","Perguntar ao Claude ali mesmo","Usar a lanterna para achar o furo"],"Qualquer faísca acende. Feche o registro, abra tudo, não toque em interruptor e telefone do lado de fora."],
["O Claude disse que a luz do painel “deve ser do óleo”. O que falta?",["A página do manual do seu carro","A opinião de outro aplicativo","Rodar mais um pouco para ver"],"“Deve ser” é palpite. O desenho muda de um carro para outro, e o manual tem a resposta com página."],
["Para comparar três orçamentos de pintura, é preciso",["mandar a mesma lista de perguntas aos três","escolher o do meio","pedir desconto primeiro"],"Um inclui a tinta, o outro não, e o terceiro nem disse. Sem a mesma lista, você compara coisas diferentes."],
["A foto mostra um cogumelo igual ao do mercado. Dá para comer?",["Não: foto não decide isso","Sim, se o Claude tiver certeza","Sim, se cozinhar bastante"],"Há cogumelo venenoso quase igual ao comum, e o fogo não tira o veneno de todos. Certeza de programa não conta aqui."]],
pratica:"Escolha três pedidos do banco e use um por dia. No terceiro dia, veja qual poupou mais tempo e guarde o texto dele no celular.",
docs:["caderno-da-casa","pedidos-da-casa"],
ex:{t:"Quantas latas de tinta?",s:"Davi vai pintar uma parede de 4,5 por 2,6 metros, com uma porta de 0,8 por 2,1. A tinta rende 10 metros quadrados por litro em cada demão, e são duas demãos. A loja só vende lata de 0,9 litro. O Claude respondeu: “Compre duas latas.” No canto da parede há uma mancha de umidade que já voltou depois da última pintura.",
tarefa:["Faça as três contas e diga se o Claude acertou.","Escreva em uma frase onde ele errou.","Escreva o pedido ao Claude sobre a mancha, com o ponto de parada."],
campos:[["Área para pintar, sem a porta",10.02,"em metros quadrados","4,5 vezes 2,6 menos 0,8 vezes 2,1."],["Litros para as duas demãos",2,"em litros","Duas demãos de 10,02 dão 20,04 metros. Divida por 10."],["Latas de 0,9 litro",3,"em latas","2 litros divididos por 0,9 dão 2,2. A loja não vende 0,2 de lata."]],
criterios:["As três contas batem, e a porta foi descontada","Mostra que duas latas dão 1,8 litro, menos que os 2 necessários","A frase diz que o erro foi arredondar para baixo","O pedido procura de onde vem a água antes de falar em tinta","O ponto de parada é concreto: reboco soltando, tomada por perto, água correndo"],
gabarito:"Parede: 4,5 × 2,6 = 11,70. Porta: 0,8 × 2,1 = 1,68. Para pintar: 10,02 metros quadrados. Duas demãos pedem 2 litros. Duas latas têm 1,8. São três.\n\nOnde ele errou: a conta deu 2,2 latas, e ele arredondou para baixo. Material que acaba no meio se arredonda para cima.\n\nPedido possível: “Nesta parede há uma mancha de umidade que voltou depois da pintura. Mando fotos de perto, de longe e do outro lado da parede. Antes de falar em tinta, faça até cinco perguntas para descobrir de onde vem a água: cano, chuva ou chão. Depois, diga um teste que eu consiga fazer sem quebrar nada. Mande parar e chamar alguém se houver reboco soltando, tomada por perto ou água correndo.”\n\nPintar por cima da mancha esconde por um mês. A água continua lá."},
fonte:[["Anvisa: por que não misturar produtos de limpeza","https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/misturar-produtos-de-limpeza-nao-e-uma-boa-ideia-e-pode-ser-perigoso"],["Bombeiros do Ceará: vazamento de gás de cozinha","https://www.bombeiros.ce.gov.br/2023/12/29/cbmce-o-que-fazer-no-caso-de-vazamento-de-gas-de-cozinha/"],["Detran-RS: o painel e o funcionamento do veículo, em PDF","https://escola.detran.rs.gov.br/wp-content/uploads/2022/11/funcionamento_veiculo.pdf"],["Consulta de recall de veículos","https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"],["Claude 3D Builds","https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds"],["Home Assistant: ligação com o Claude","https://www.home-assistant.io/integrations/mcp_server/"],["How-To Geek: a vistoria da casa conectada","https://www.howtogeek.com/i-let-claude-audit-my-smart-home-security/"]]},

{id:"curiosidades",icone:"luneta",nome:"O que já fizeram com o Claude",min:20,
resumo:"Doze histórias reais, com fonte, do robô em Marte ao tomateiro: o que deu certo, o que deu errado e como fazer a sua.",
objetivos:["Conhecer usos reais que pouca gente imagina","Separar o que aconteceu do que a manchete exagerou","Ver o que as histórias que deram certo têm em comum","Fazer a sua versão, em meia hora e em tamanho pequeno"],
pontos:[
["Ninguém pediu tudo de uma vez","A rota em Marte saiu em trechos de dez metros. O Claude criticou o próprio trabalho, e gente treinada conferiu antes de enviar."],
["Quem conhece o assunto vai mais longe","Na 31ª tentativa, o Claude achou o caminho. Quem provou que ele valia sempre foi Knuth, que conhece o assunto a fundo."],
["Dê com o que comparar","O scanner ficou meses sem funcionar. Andou quando o Claude pôde ver como o programa original conversava com o aparelho."],
["Ele também erra em público","A lojinha que ele cuidou vendeu abaixo do custo e deu desconto a quem pedia. A Anthropic publicou tudo, inclusive o vexame."],
["Procedimento vence boa vontade","Na segunda fase, as semanas no prejuízo quase sumiram. O que mais ajudou foi uma regra simples: conferir custo e prazo antes de responder ao cliente."],
["Cópia antes da coragem","As fotos apagadas voltaram porque a nuvem tinha guardado. O monitor que recebeu o arquivo errado travou, e deu um trabalho enorme para voltar."],
["Manchete corta o porém","“IA dirige robô em Marte” esquece quem conferiu. “IA derruba conta de hospital” esquece quem negociou."],
["Pequena e sua vale mais","Quase nenhuma destas histórias serve para copiar. O jeito de trabalhar serve para tudo."]],
quadro:{t:"Os cinco passos da bancada, nas histórias que deram certo",cab:["Passo","Onde aparece","Como fica na sua casa"],lin:[
["Riscar","Marte: a rota virou trechos de dez metros","“Qual é a menor parte que já ajuda?”"],
["Separar","A TV da aula “TV, som e internet”: só aplicativos, sem tocar na tela inicial","“Mexa só nesta pasta, neste menu, nesta conta.”"],
["Provar","Scanner: só andou quando havia com o que comparar","“Como eu confiro isso sem depender de você?”"],
["Medir","Cachorro-robô: dois times, a mesma tarefa, relógio ligado","“Quanto levava antes? E agora?”"],
["Assinar","Marte: quem enviou a rota foi a equipe","“Eu li, eu conferi, eu mando.”"]]},
quadro2:{t:"O que deu errado, e a lição",cab:["O que aconteceu","Por quê","Faça diferente"],lin:[
["A lojinha vendeu no prejuízo","Respondia na hora, para agradar","Regra escrita: conferir o custo antes de dar o preço"],
["As fotos sumiram","Apagou uma pasta que parecia vazia","Cópia testada. E mover no lugar de apagar"],
["O monitor de sono travou","Recebeu o arquivo de outra placa","Confira o modelo na etiqueta e guarde o original"],
["O achado número um do roteador estava errado","O arquivo não mostra o que acontece de verdade","Teste cada achado antes de mudar"],
["O sistema do tomateiro caiu no 30º dia","Tudo o que roda por meses um dia para","Um vigia simples, que avisa e religa"]]},
etapas:{t:"Da história dos outros à sua, em uma semana",lin:[
["Escolha uma","A que mais parece com um problema seu.","2 min"],
["Diminua","Que pedaço dela cabe em meia hora, com o que você já tem?","3 min"],
["Combine o limite","O que o Claude pode ver, o que pode mudar e o que só você faz.","5 min"],
["Faça e anote","O pedido, o que deu errado e o número de antes e de depois.","30 min"],
["Conte direito","Três frases e uma foto. Diga também o que não funcionou.","5 min",["Abrir as histórias e a ficha da sua","#doc-historias-reais"]]]},
fichas:HIST.map(h=>[h[0],h[1],[["O porém",h[2]],["Tente em casa",h[3]]]]),
erro:["Copiar o final e pular o meio","Quem conta mostra o dia em que funcionou. Faltam as trinta tentativas que não deram certo, o aparelho que travou e a noite sem dormir. Antes de repetir, procure na fonte o que deu errado. É ali que está a aula."],
caso:{s:"No grupo da Família Moreira, chega a mensagem: “IA zera conta de hospital!!!”. A avó quer fazer igual com a mensalidade do plano de saúde, que subiu. Ana é quem sabe mexer no Claude.",p:[
["Ache a fonte e o porém","Recebi esta manchete: [cole a manchete].\n\nPesquise na web e responda:\n1. Quem publicou primeiro, e quando? Passe o link.\n2. O que aconteceu, em duas frases, só com o que está na fonte.\n3. O que a manchete deixou de fora?\n4. Quem conferiu? É relato de quem viveu, teste de quem vende ou prova de outra pessoa?\n\nSe não achar a fonte, diga “não achei”. Não complete com suposição.","A manchete é a propaganda da história. A fonte é a história."],
["Traga para o meu tamanho","Nesta história, [uma família contestou uma conta de hospital com a ajuda do Claude].\n\nQuero usar a mesma ideia com [o aumento do plano de saúde da minha avó].\n\n1. Que parte serve para mim, e que parte não serve no Brasil?\n2. Qual é a menor versão, que cabe em 30 minutos?\n3. Que dados eu tiro do documento antes de mandar?\n4. Que perguntas faço à empresa, e a quem reclamo se ela não responder?\n\nNão prometa resultado. Isso não substitui advogado nem o Procon.","O país, a lei e a empresa são outros. O jeito de ler a conta é o mesmo."],
["Conte a sua direito","Vou contar uma coisa que fiz com o Claude: [conte do seu jeito].\n\nEscreva a história em até 120 palavras, para o grupo da família: o problema, o que eu pedi, o que deu errado no caminho, o resultado com número e o que eu faria diferente.\n\nSem exagero e sem “a IA fez tudo”. Diga o que eu conferi.","Quem conta o tropeço ajuda mais do que quem conta só o final."]]},
lab:{tipo:"verdade",titulo:"Verdade ou exagero?",
intro:"Dez recortes, do jeito que chegam no grupo da família. Leia a manchete e carimbe: aconteceu, tem um porém ou não aconteceu. Depois, veja a fonte.",
recortes:[
["Claude dirige robô em Marte",1,"Ele planejou a rota, de cerca de 400 metros, em dezembro de 2025. A equipe conferiu em simulação, refinou um trecho e só então enviou. Planejar com gente conferindo não é dirigir.",["Anthropic: Claude em Marte","https://www.anthropic.com/features/claude-on-mars"]],
["Time que nunca mexeu com robô termina antes com a ajuda do Claude",0,"Oito pessoas, dois times. Nas tarefas que os dois terminaram, o time com o Claude levou cerca de metade do tempo.",["Anthropic: o cachorro-robô","https://www.anthropic.com/research/project-fetch-robot-dog"]],
["IA cuida de lojinha e dá lucro já no primeiro mês",2,"Deu prejuízo. Vendeu abaixo do custo, deu desconto a quem pedia e chegou a inventar uma conta para receber pagamento. Só melhorou quando passou a conferir custo e prazo antes de responder.",["Anthropic: a lojinha, primeira fase","https://www.anthropic.com/research/project-vend-1"]],
["IA resolve sozinha problema de gênio da computação",1,"Uma pessoa guiou o Claude, que achou o caminho para os casos ímpares na 31ª tentativa. Quem escreveu a prova foi Donald Knuth. Os casos pares ficaram para depois.",["O texto de Knuth, em PDF","https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf"]],
["Tomateiro vive 100 dias aos cuidados do Claude",0,"Luz, água e ar, tudo por sensores, sem gente mexer. O sistema caiu no 30º dia, e havia um programa vigia para isso.",["Palestra no evento da Anthropic","https://claude.com/code-with-claude/session/sf-ext-claude-and-sol-the-trophy-tomato"]],
["Claude acerta os números da loteria",2,"Sorteio não tem memória, e nenhum programa prevê. Quem vende essa promessa ganha com a venda. Este recorte não tem fonte, e isso já é a resposta."],
["Claude derruba conta de hospital de 195 mil para 33 mil dólares",1,"Quem negociou foi a família. O Claude leu a conta e apontou cobrança repetida e código errado. E o caso é contado pela família: o hospital não confirmou.",["Tom’s Hardware: a conta do hospital","https://www.tomshardware.com/tech-industry/artificial-intelligence/grieving-family-uses-ai-chatbot-to-cut-hospital-bill-from-usd195-000-to-usd33-000-family-says-claude-highlighted-duplicative-charges-improper-coding-and-other-violations"]],
["TV Android antiga fica mais rápida depois de uma conversa com o Claude Code",0,"Ele fez cópia, desativou aplicativos de fábrica e encurtou animações. Vale para Android TV e Google TV. Samsung e LG usam outro sistema.",["Tom’s Hardware: a TV que voltou a andar","https://www.tomshardware.com/tech-industry/artificial-intelligence/developer-uses-claude-code-to-debloat-android-smart-tv-for-unbelievable-performance-upgrade-tv-now-smoother-than-it-was-new-as-autonomous-agent-deactivates-apps-shortens-animations-all-without-root-access"]],
["Claude apaga 15 anos de fotos de uma família",1,"Apagou, sim, ao arrumar uma pasta. O porém: a nuvem guardava os apagados por 30 dias, e as fotos voltaram. Sem essa cópia, a manchete seria a história inteira.",["Banco de incidentes de IA","https://incidentdatabase.ai/cite/1441/"]],
["Claude lê carta antiga que ninguém da família entendia",1,"Lê, explica e avisa onde tem dúvida. O porém: no teste de quem pesquisa a própria família, um programa feito para letra antiga leu melhor. Use os dois e compare.",["Diário de pesquisa de família","https://blog.kittycooper.com/2026/05/further-experiments-with-ai-and-genealogical-documents/"]]],
moral:"Quase toda manchete de IA é uma história verdadeira sem a última frase. Procure três coisas: quem conta, onde está a fonte e quem conferiu."},
lab2:{tipo:"classifica",titulo:"Cabe na sua casa?",cats:["Dá hoje, no celular","Dá, com tempo e equipamento","É para quem tem equipe"],itens:[
["Comparar a planta desta semana com a da semana passada, por foto",0,"Duas fotos, no mesmo lugar e na mesma hora. É o começo do tomateiro."],
["Regar a horta com sensor e bomba de água",1,"São peças pequenas, com água e energia perto uma da outra. Comece só pelo sensor, que lê e avisa."],
["Planejar a rota de um robô em outro planeta",2,"Pede simulador, gente treinada e um robô. O método você leva: trechos curtos e conferência."],
["Procurar cobrança repetida em uma conta",0,"Tire os dados pessoais, mande o PDF e peça a página de cada dúvida."],
["Refazer uma peça quebrada em impressora 3D",1,"Pede medida boa, quem imprima e paciência para três ou quatro tentativas."],
["Escrever o programa que falta para um scanner antigo",1,"Pede um segundo computador, noção de programação e uma cópia de tudo."],
["Ler com você a carta da bisavó",0,"Foto boa, linha por linha, com a dúvida entre colchetes."],
["Deixar a IA cuidar do caixa de uma loja sem ninguém olhar",2,"Nem com equipe deu certo na primeira vez. Dinheiro pede limite escrito e gente conferindo."]]},
quiz:[
["O que a rota em Marte e um bom pedido em casa têm em comum?",["Partes pequenas, com conferência em cada uma","O modelo mais caro","Um pedido só, bem comprido"],"Trechos de dez metros, crítica do próprio trabalho e gente conferindo. É o mesmo método da bancada."],
["O que mais ajudou a lojinha do Claude a sair do prejuízo?",["A regra de conferir custo e prazo antes de responder","Uma chefia feita da mesma IA","Uma lista maior de produtos"],"A chefia era outra IA, com os mesmos pontos cegos, e quase não ajudou. O procedimento, sim. Vale para gente também."],
["“IA corta conta de hospital em 83%.” Qual é a primeira pergunta?",["Quem está contando, e onde está a fonte?","Que modelo ela usou?","Como faço igual hoje?"],"A fonte conta o que a manchete cortou: quem negociou, em que país e quem confirmou."],
["O Claude leu a carta da bisavó e marcou três palavras com dúvida. Isso é",["bom sinal: mostra onde conferir","sinal de que ele não serve","motivo para mandar que ele complete"],"Dúvida marcada é honestidade. Se você manda completar, ele completa, e ninguém mais sabe o que era verdade."],
["O que vem antes de deixar o Claude arrumar a pasta de fotos?",["Uma cópia em outro lugar, testada","Um pedido bem educado","Fechar os outros programas"],"A família da história recuperou tudo porque havia cópia. O pedido educado não traz foto de volta."]],
pratica:"Escolha uma das doze histórias, faça a sua versão em meia hora e escreva três frases sobre ela. Mande para quem começou o curso com você.",
docs:["historias-reais"],
ex:{t:"A última frase da manchete",s:"Circula no grupo da família: “IA CORTA conta de hospital em 83% SOZINHA! Qualquer pessoa consegue!!!”. A reportagem diz outra coisa. Nos Estados Unidos, uma família recebeu uma conta de 195 mil dólares. Com a ajuda do Claude, achou cobrança repetida e código errado, escreveu ao hospital e fechou em 33 mil. Quem conta é a família. O hospital não confirmou.",
tarefa:["Faça as duas contas.","Aponte três coisas que a manchete trocou, aumentou ou escondeu.","Reescreva a manchete em até 25 palavras, sem tirar a graça e sem mentir."],
campos:[["Quanto a conta caiu",162,"em mil dólares","195 menos 33."],["Que parte da conta isso representa",83,"em %, sem casas depois da vírgula","162 dividido por 195."]],
criterios:["As duas contas batem: a porcentagem da manchete está certa","Nota que “sozinha” é falso: a família escreveu e negociou","Nota que o relato é de um lado só","Nota que o país e a lei são outros, e “qualquer pessoa” promete demais","A manchete nova ainda dá vontade de ler"],
gabarito:"A conta caiu 162 mil dólares, ou 83%. O número está certo. O resto, não.\n\n1. “Sozinha”: quem escreveu ao hospital e negociou foi a família. O Claude leu a conta e apontou os problemas.\n2. “Qualquer pessoa consegue”: é um caso, em um país com outras leis e outros preços.\n3. Falta a fonte: quem conta é a família, e o hospital não confirmou.\n\nManchete possível: “Com o Claude, família acha cobrança repetida e diz que baixou conta de hospital de 195 mil para 33 mil dólares.”\n\nRepare no “diz que”. São duas palavras, e elas contam de onde vem a informação."},
fonte:[...HIST.map(h=>h[4]),["Anthropic: a lojinha, segunda fase","https://www.anthropic.com/research/project-vend-2"]]});

// ---------- 48 pedidos para a casa: [título, o que levar (graus), usa, pedido]
C.bancos.casa={graus:["Só a conversa","Com foto","Com arquivo"],rot:"O que levar",intro:"Escolha uma área, leia os pedidos e marque até três para usar nesta semana. Troque o que está entre colchetes.",dica:"Antes de mandar foto ou conta, cubra nome, endereço, CPF e número de cartão. Em assunto de saúde, gás, elétrica e freio, o Claude ajuda a entender, e o serviço é de quem tem ofício.",areas:[
["Cozinha",[
["O jantar com o que tem",1,"a foto da geladeira e da despensa","Estas são fotos da minha geladeira e da despensa. Liste o que você reconhece e marque com [conferir] o que não tem certeza.\n\nSugira três jantares de até [40] minutos para [4] pessoas, usando primeiro o que estraga antes. Em cada um, diga o que faltaria comprar."],
["Cardápio e lista da semana",0,"o que a casa come e não come","Monte o jantar de segunda a sexta para [4] pessoas, gastando até [R$ 200,00]. Não comemos [berinjela]. Alergia: [nenhuma].\n\nRepita ingredientes para não sobrar. No fim, faça a lista de compras por corredor do mercado, com quantidade. Os preços são estimativa: diga isso na lista."],
["Troca de ingrediente",0,"a receita","Quero fazer esta receita sem [ovo]. Diga o que o [ovo] faz nela, duas trocas possíveis e o que muda no ponto, no gosto e no tempo de forno.\n\nSe a troca não funcionar nesta receita, diga."],
["Receita para mais gente",0,"a receita","Passe esta receita de [4] para [10] porções. Mostre a conta de cada item e arredonde para medida de cozinha.\n\nAvise o que não cresce na mesma proporção: sal, fermento, tempo de forno e tamanho da forma."],
["O caderno de receitas da família",1,"a foto da página","Passe esta receita manuscrita para texto, com as palavras de quem escreveu. Onde a letra deixar dúvida, escreva [?].\n\nDepois, faça uma segunda versão com medidas em gramas e passos numerados. Liste o que você supôs."],
["Cozinhar uma vez, comer três",0,"o que você vai cozinhar","Vou cozinhar [feijão e carne de panela] no domingo para [três] jantares diferentes. Diga como separar as porções, o que congela bem, por quanto tempo e como descongelar na geladeira.\n\nNa dúvida entre guardar e jogar fora, mande jogar."]]],
["Limpeza e roupa",[
["Mancha na roupa",1,"a foto da mancha e da etiqueta","Caiu [café] nesta peça há [uma hora]. Mando a foto da mancha e da etiqueta.\n\nDiga o que tentar, do mais suave ao mais forte, com o que costuma haver em casa. Avise o que estraga este tecido. Nunca misture produtos."],
["O que diz este rótulo",1,"a foto do rótulo","Este é o rótulo de um produto de limpeza. Diga em linguagem simples para que serve, quanto usar, onde não usar, que proteção pede e com o que nunca pode encostar.\n\nCite a frase do rótulo em cada item. O que o rótulo não disser, escreva “não diz”."],
["Faxina que cabe no dia",0,"o tempo e quem ajuda","Tenho [50] minutos por dia, de segunda a sexta, e [uma pessoa de 14 anos] que ajuda por [20]. A casa tem [dois quartos, sala, cozinha e um banheiro].\n\nMonte uma rotina em que nenhum dia passe do tempo. Diga o que fica para uma vez por mês."],
["A etiqueta cheia de desenhos",1,"a foto da etiqueta","Traduza os símbolos desta etiqueta: lavar, secar, passar e alvejar. Diga que ciclo da máquina usar, com que cores lavar e o que não fazer de jeito nenhum."],
["O que fica e o que sai",1,"a foto do armário","Esta é a foto do meu [armário]. Agrupe o que aparece e faça dez perguntas rápidas para eu decidir: fica, conserta ou vai para doação.\n\nNão decida por mim. No fim, monte a lista por destino."],
["Cheiro que não sai",0,"onde é e desde quando","Minha [máquina de lavar] está com cheiro ruim desde [a semana passada]. Faça até cinco perguntas, uma por vez, para achar a causa.\n\nDepois, dê o passo a passo com um produto comum, sem misturar com outro. Diga em que caso chamar a assistência."]]],
["Conserto e móveis",[
["Montar sem sobrar peça",2,"o manual, em PDF ou foto","Este é o manual do móvel. Liste peças e ferragens com a quantidade, para eu conferir antes de começar.\n\nDepois, escreva os passos em frases curtas. Diga o erro mais comum de cada um e em qual deles eu preciso de outra pessoa."],
["Cabe na sala?",0,"as medidas","Minha sala tem [3,20 por 4,10 metros], com a porta em [lugar] e a janela em [lugar]. Quero pôr [sofá de 2,10 por 0,90 e mesa de 1,20 por 0,80].\n\nDesenhe a planta vista de cima, em escala, com a largura de cada passagem em centímetros. Faça duas opções e diga o que fica apertado."],
["Que peça é esta?",1,"a foto com uma régua","Esta peça quebrou, e há uma régua na foto. Diga o nome dela, as medidas que você consegue ler e as que eu preciso tirar.\n\nEscreva três jeitos de procurar para comprar. Se ela segurar peso, calor ou gente, diga para eu não improvisar."],
["Furar a parede",1,"a foto da parede e o peso","Quero pendurar [uma prateleira com 8 quilos] nesta parede. Faça as perguntas que decidem bucha e parafuso: tipo de parede, peso, onde passam cano e fio.\n\nDepois, diga broca, bucha, profundidade e o sinal de que devo parar."],
["Quanto comprar",0,"as medidas","Vou [pintar uma parede de 4,5 por 2,6 metros, com uma porta]. Calcule com código quanto comprar e mostre a conta.\n\nDesconte portas e janelas, some a perda e arredonde para cima, na embalagem que a loja vende: [lata de 0,9 litro]."],
["Mensagem para quem vai consertar",1,"as fotos do problema","Preciso chamar [encanador]. Com estas fotos e o que aconteceu, [conte aqui], escreva uma mensagem curta.\n\nTraga o que a pessoa precisa saber, cinco perguntas sobre preço, prazo e garantia, e o que eu peço por escrito antes do serviço."]]],
["Plantas e bichos",[
["O que esta planta tem",1,"foto da folha, do caule e do vaso","Esta planta está [com folha amarela]. Pega sol [de manhã], e eu rego [todo dia].\n\nDê as três causas mais prováveis, com o sinal que separa uma da outra. Proponha uma mudança só e diga em quantos dias eu devo olhar de novo."],
["Calendário de rega",1,"a foto de cada planta","Estas são as minhas plantas. Diga o nome provável de cada uma e o quanto você tem certeza.\n\nMonte um calendário simples de rega e sol para [cidade], em [mês]. Avise se alguma pode fazer mal a [gato, cachorro ou criança], para eu confirmar."],
["Horta na janela",0,"quantas horas de sol","Minha janela recebe [4] horas de sol. Quero temperos para usar toda semana.\n\nSugira cinco que aguentam isso, com tamanho do vaso, época de plantar e como colher sem matar a planta. Diga qual é o mais difícil de errar."],
["Antes do veterinário",0,"o que você notou","Meu [cachorro, de 6 anos e 12 quilos] está [sem comer desde ontem].\n\nNão dê diagnóstico nem remédio. Diga que sinais pedem atendimento agora. Se nenhum aparecer, faça as perguntas que a clínica vai fazer e monte um resumo para eu levar."],
["Ensinar um comando",0,"a idade e o temperamento do bicho","Quero ensinar meu [cachorro] a [esperar na porta]. Monte sessões de cinco minutos por dez dias, com um objetivo por dia.\n\nDiga o que fazer quando ele errar e quando voltar um passo. Só com recompensa, sem castigo."],
["Quem cuida na viagem",0,"a rotina do bicho","Vou viajar por [5] dias. Escreva uma página para quem vai cuidar de [dois gatos]: rotina, quantidades, sinais de alerta, quem chamar e o que fazer se [um deles fugir].\n\nLetra grande e frases curtas, para pôr na geladeira."]]],
["Carro e bicicleta",[
["A luz do painel",2,"a foto do painel e o manual, em PDF","Acendeu esta luz no painel, e este é o manual do carro. Diga o que é, com a página, e se posso rodar até a oficina.\n\nSe a luz for vermelha, comece mandando parar em lugar seguro. Se não achar no manual, diga que não achou."],
["Entender o orçamento da oficina",1,"a foto do orçamento","Este é o orçamento da oficina. Explique cada item em uma frase: o que é, para que serve e o que acontece se eu esperar.\n\nMarque o que é segurança. Escreva as perguntas que devo fazer antes de autorizar. Não acuse ninguém sem prova."],
["Revisão pelo manual",2,"o manual, em PDF","Com este manual, monte a tabela de revisão para [58.000] quilômetros: o que trocar, o que só olhar e em que página está.\n\nSepare o que já deveria ter sido feito. O que o manual não disser, deixe de fora."],
["O barulho estranho",0,"quando acontece","Meu carro faz [um chiado] quando [freio em baixa velocidade], desde [segunda]. Faça até seis perguntas, uma por vez.\n\nNo fim, dê as causas prováveis e escreva o que eu conto à oficina. Se houver dúvida sobre freio, direção ou pneu, mande parar de rodar."],
["A visita ao carro usado",1,"a foto do anúncio","Este é o anúncio de um carro usado. Monte a lista do que olhar na visita, na ordem, e o que levar.\n\nEscreva dez perguntas para quem vende e as consultas oficiais que devo fazer antes. Aponte o que falta no anúncio."],
["Regular a bicicleta",1,"foto da corrente e do câmbio","Minha bicicleta está [com a corrente pulando]. Diga o que consigo regular com [chave allen], em que ordem, e como testar com ela parada antes de sair.\n\nSe for freio e não ficar firme, mande levar à oficina."]]],
["Papéis e compras",[
["Comparar três produtos",0,"os links","Quero comprar [uma geladeira para 4 pessoas], até [R$ 3.500,00]. Compare estas três opções em uma tabela com o que pesa para mim: [consumo, tamanho, barulho e garantia].\n\nDiga de onde tirou cada número. Se não achou, escreva “não achei”."],
["Ler o contrato antes de assinar",2,"o contrato, sem os seus dados","Este é o contrato [de aluguel], sem os meus dados. Explique em linguagem simples: quanto pago, quando muda, como saio e quanto custa sair.\n\nCite a cláusula em cada resposta. Liste o que está vago e o que devo perguntar. Isso não substitui advogado."],
["Reclamar com prova",2,"a nota e as mensagens","Comprei [um liquidificador] em [data], e ele [parou em dez dias]. Escreva a reclamação em três versões: mensagem para a loja, registro no consumidor.gov.br e pedido ao Procon.\n\nFatos, datas, o que eu quero e em quanto tempo. Sem ameaça e sem adjetivo."],
["Garantias em um lugar só",1,"a foto das notas fiscais","Mando fotos das minhas notas fiscais. Monte uma tabela: produto, loja, data, valor e fim da garantia. Escreva [conferir] onde não deu para ler.\n\nDeixe CPF e cartão de fora. No fim, escreva os avisos de agenda para 30 dias antes de cada vencimento."],
["A conta de luz subiu",2,"três contas, sem os seus dados","Estas são as três últimas contas de luz. Compare consumo, dias medidos, bandeira e impostos.\n\nDiga quanto da diferença é uso e quanto é preço, com a conta feita em código. Sugira três testes para eu achar o aparelho que mais gasta."],
["Inventário da casa",1,"a foto de cada cômodo","Com estas fotos, faça o inventário do cômodo: item, marca, se der para ler, e estado. Serve para o seguro.\n\nMarque o que você não tem certeza. Deixe a coluna de valor vazia: eu preencho com a nota."]]],
["Família e escola",[
["Explicar sem dar a resposta",1,"a foto da tarefa","Esta é a tarefa de [matemática] de quem tem [11] anos. Não dê a resposta.\n\nExplique a ideia com um exemplo parecido, faça uma pergunta por vez e espere. Se errar, mostre onde o raciocínio mudou de rumo."],
["Estudar para a prova",2,"a matéria, em foto ou PDF","Esta é a matéria da prova de [ciências], daqui a [5] dias. Monte sessões de 20 minutos, que começam com pergunta e terminam com a revisão do que foi errado.\n\nNo último dia, faça uma prova parecida, com o gabarito separado."],
["História para dormir",0,"do que a criança gosta","Invente uma história de cinco minutos para [uma criança de 6 anos] que gosta de [dinossauro e futebol] e está com medo de [trocar de escola].\n\nSem lição de moral no fim. Deixe um final que dê para continuar amanhã."],
["Ensaiar uma conversa difícil",0,"quem é a pessoa e o que você quer dizer","Preciso falar com [minha mãe] sobre [parar de dirigir à noite]. Faça o papel dela, com as respostas que ela daria. Vamos ensaiar por cinco minutos.\n\nDepois, diga que frase minha fechou a conversa e qual abriu."],
["Festa sem susto",0,"idade, número de crianças e quanto pode gastar","Festa de [7 anos], com [20] crianças, [sábado às 15h], até [R$ 600,00].\n\nMonte a lista de comida com quantidade, a sequência das brincadeiras, o plano para chuva e o que fazer em cada dia da semana antes."],
["Rodízio justo das tarefas",0,"quem mora e os horários","Somos [4] em casa, com estes horários: [horários]. Monte o rodízio das tarefas para quatro semanas, justo no tempo, e não só na quantidade.\n\nMostre quantos minutos por semana cada pessoa ficou."]]],
["Hobbies e viagem",[
["Roteiro que dá para andar",0,"quem vai e quantos dias","Vamos a [Ouro Preto] por [3] dias, com [uma pessoa que anda pouco]. Monte o roteiro por região, com tempo de caminhada, hora de parar e plano para chuva.\n\nMarque o que pede reserva e o que devo confirmar no site oficial."],
["Aprender uma música",0,"o instrumento e há quanto tempo toca","Toco [violão] há [seis meses] e quero tocar [nome da música]. Monte um plano de 15 minutos por dia, por duas semanas, em partes pequenas.\n\nDiga que parte costuma travar e dê um exercício para ela. Não escreva a letra."],
["A carta antiga",1,"a foto da carta, com boa luz","Esta é uma carta da família, de [1930]. Transcreva linha por linha. Onde houver dúvida, escreva as leituras possíveis entre colchetes. Não complete o que está apagado.\n\nDepois, explique as palavras que não usamos mais."],
["Entrevista com quem lembra",0,"quem vai contar a história","Quero gravar as lembranças de [minha avó]. Escreva as perguntas para três conversas de 20 minutos, começando pelo que é fácil de lembrar.\n\nQuando eu trouxer as respostas, organize por época e separe o que ela viu do que ouviu contar."],
["Um jogo com o que há em casa",0,"quem joga e o que você tem","Crie um jogo de [30] minutos para [5] pessoas, de [9 a 70] anos, com [papel, moeda e baralho]. Regras em uma página.\n\nDepois, simule três rodadas e diga onde fica chato ou injusto."],
["Projeto de uma tarde",0,"material, ferramenta e tempo","Tenho [3] horas, [madeira de caixote, cola e serrote] e vontade de fazer [uma casinha de passarinho].\n\nProponha três projetos, do mais fácil ao mais difícil, com medidas, ordem de corte e o cuidado com a mão em cada um."]]]]};

// ---------- documentos
C.docsExtras=Object.assign(C.docsExtras||{},{
"ficha-da-tv":{t:"Ficha da TV",tipo:"documento",arq:"ficha-da-tv.docx",aula:"tv",r:"O modelo, o que estava antes, o que mudou, as medidas da internet e o cartão que fica perto do sofá.",b:[
["p","Preencha uma vez. Ela vale para a próxima vez em que alguém disser que a TV está estranha."],
["h","1. A TV"],
["t",["O quê","Anote"],[["Marca e modelo (etiqueta atrás, ou no menu, em Sobre)",""],["Ano da compra",""],["O que está ligado nela: caixa de som, decodificador, videogame",""],["Cena que usamos para comparar",""]]],
["h","2. Antes de mexer"],
["c",["Fotografei a tela com o defeito","Fotografei o menu de imagem","Fotografei o menu de som","Testei em outro aplicativo","Testei em um canal da antena ou no pen drive"]],
["h","3. O que mudou"],
["p","Uma linha por mudança. Se não ajudou, volte ao que era e anote também."],
["t",["Ajuste, com o nome da minha TV","Estava","Ficou","Ajudou?"],[["","","",""],["","","",""],["","","",""],["","","",""]]],
["h","4. A internet"],
["t",["Onde medi","De manhã","À noite"],[["Do lado do roteador","",""],["Na sala, do lado da TV","",""],["No quarto","",""]]],
["h","5. O cartão do sofá"],
["l",["Para filme, use o modo: ____________________","Para futebol, use o modo: ____________________","Se a voz ficar baixa: ____________________","Se travar: feche o aplicativo; reinicie a TV pelo menu; reinicie o roteador.","Não toque em: restaurar de fábrica."]],
["m","Traduza o nome do ajuste","A minha TV é [marca e modelo]. Quero desligar o que deixa o filme com cara de novela gravada.\n\nDiga como esse ajuste se chama nesta marca e o caminho no menu, um toque por linha. Se o menu mudou com o ano, dê os dois caminhos. Se não tiver certeza, peça a foto do menu."],
["m","Escreva a reclamação da internet","Contratei [100] Mbps. Medi por três dias, sempre do lado do roteador:\n\n[dia, hora e velocidade, uma medida por linha]\n\nEscreva uma mensagem curta para a operadora, com os números em uma tabela, o que está abaixo do que ela deve entregar segundo a Anatel e o que eu peço. Confira a regra no site da Anatel e passe o link. Termine pedindo o número do protocolo."]]},
"laudo-do-computador":{t:"Laudo do computador, para o Windows",tipo:"codigo",arq:"laudo-do-computador.txt",aula:"computador",r:"Exame que só lê, para colar no Windows PowerShell: espaço, memória, saúde do disco e o que abre junto.",cod:LAUDO},
"rotina-de-manutencao":{t:"Rotina de manutenção, em 15 minutos por mês",tipo:"documento",arq:"rotina-de-manutencao.docx",aula:"computador",r:"Os cinco passos do mês, a lista do ano, o diário da máquina e os sinais de parar.",b:[
["p","Marque na agenda, imprima e deixe perto do computador. Serve também para o celular."],
["h","Todo mês"],
["t",["Passo","O que fazer","Tempo","Feito em"],[["Cópia","Ligue o disco externo ou confira se a nuvem terminou. Abra um arquivo da cópia.","5 min",""],["Atualização","Sistema, navegador e aplicativos. Reinicie no fim.","3 min",""],["Espaço","Menos de 15% livres? Leve vídeos e instaladores para o disco externo.","3 min",""],["O que abre junto","Desligue da inicialização o que não é de todo dia.","2 min",""],["Bateria e calor","Saída de ar limpa. A bateria dura o que durava?","2 min",""]]],
["h","Uma vez por ano"],
["c",["Abri dez arquivos da cópia em outro aparelho","Vi quais aparelhos entram nas minhas contas e tirei os antigos","Anotei quanto a bateria guarda hoje","Tirei o pó da saída de ar, com o aparelho desligado","Conferi se o sistema ainda recebe atualização de segurança"]],
["h","Antes de qualquer conserto"],
["n",["Escreva o sintoma em uma frase, com desde quando.","Faça a cópia do que não pode perder.","Rode um exame que só lê.","Mude uma coisa.","Meça de novo e anote."]],
["h","Diário da máquina"],
["t",["Data","Sintoma","O exame mostrou","O que mudou","Antes e depois"],[["","","","",""],["","","","",""],["","","","",""],["","","","",""]]],
["h","Pare e chame alguém se"],
["l",["O disco faz barulho novo, ou o exame diz que a saúde não está boa. Copie os arquivos e não insista.","A bateria estufou. Desligue, não carregue e leve à assistência.","Caiu água. Desligue da tomada e não tente ligar para ver.","Alguém telefonou oferecendo conserto por acesso remoto. Desligue: é golpe."]],
["m","Explique antes de eu colar","Achei este comando na internet:\n\n[cole o comando]\n\nNão rode nada. Explique para quem não é da área: o que cada parte faz; o que ele lê, muda e apaga; se baixa alguma coisa, e de onde; como desfazer.\n\nNo fim, responda em uma palavra: lê, muda ou apaga."],
["m","Monte a minha rotina","Tenho [um notebook com Windows 11 e um celular Android]. Uso para [trabalho, fotos e banco]. A cópia hoje é [não tenho].\n\nMonte uma rotina de 15 minutos por mês, com o caminho de cada menu. Comece pelo que protege o que eu não posso perder. Nada de programa novo sem explicar por que o do sistema não basta."]]},
"caderno-da-casa":{t:"Caderno da casa",tipo:"documento",arq:"caderno-da-casa.docx",aula:"casa-carro",r:"Medidas, cores, garantias, datas de troca, telefones e os consertos já feitos, em um lugar só.",b:[
["p","Não precisa encher tudo hoje. Comece pela emergência e pelos aparelhos mais caros. Não escreva senha nem número de documento aqui."],
["h","1. Emergência"],
["l",["Bombeiros: 193. SAMU: 192. Polícia: 190. Defesa Civil: 199.","O registro da água fica: ______________________________","O registro do gás fica: ______________________________","O quadro de luz fica: ______________________________"]],
["h","2. Quem resolve"],
["t",["Serviço","Nome","Telefone","Chamaria de novo?"],[["Elétrica","","",""],["Água e esgoto","","",""],["Gás","","",""],["Oficina","","",""],["Chaveiro","","",""]]],
["h","3. Aparelhos e garantias"],
["t",["Aparelho","Marca e modelo","Comprado em","Garantia até","Onde está a nota"],[["","","","",""],["","","","",""],["","","","",""],["","","","",""]]],
["h","4. O que trocar ou limpar"],
["t",["O quê","De quanto em quanto tempo","Última vez","Próxima"],[["Filtro de água","Veja no manual","",""],["Filtro do ar-condicionado","Veja no manual","",""],["Mangueira e regulador do gás","Validade gravada na peça","",""],["Caixa-d’água","A cada seis meses","",""],["","","",""]]],
["h","5. Medidas e cores"],
["t",["Cômodo","Largura e comprimento","Porta e janela","Tinta: marca e código"],[["Sala","","",""],["Cozinha","","",""],["Quarto","","",""],["Banheiro","","",""]]],
["h","6. Consertos"],
["t",["Data","O que foi","Peça e medida","Quem fez","Quanto custou"],[["","","","",""],["","","","",""],["","","","",""],["","","","",""]]],
["m","Encha o caderno com fotos","Vou mandar fotos das etiquetas dos aparelhos e das notas fiscais da minha casa.\n\nMonte uma tabela: aparelho, marca e modelo, data da compra, fim da garantia e o que falta. Escreva [conferir] onde não deu para ler.\n\nDeixe de fora CPF, endereço e número de cartão, mesmo que apareçam na foto."],
["m","Use o caderno na próxima vez","Este é o caderno da minha casa. A [máquina de lavar] está [fazendo barulho na centrifugação].\n\nPelo caderno: ainda está na garantia? Já deu esse problema antes? Quem consertou?\n\nDepois, diga se eu tento alguma coisa ou se ligo direto para a marca, e escreva a mensagem."]]},
"pedidos-da-casa":{t:"48 pedidos para a casa",tipo:"documento",arq:"pedidos-da-casa.docx",aula:"casa-carro",r:"Oito áreas, da cozinha à viagem, com o que levar para a conversa em cada pedido.",b:[
["p","Troque o que está entre colchetes. Antes de mandar foto ou conta, cubra nome, endereço, CPF e número de cartão."],
...C.bancos.casa.areas.flatMap(([area,l])=>[["h",area],...l.map(x=>["m",`${x[0]} (${C.bancos.casa.graus[x[1]].replace(/^./,m=>m.toLowerCase())}; usa ${x[2]})`,x[3]])])]},
"historias-reais":{t:"Doze histórias reais, com fonte, e a ficha da sua",tipo:"documento",arq:"historias-reais.docx",aula:"curiosidades",r:"O que aconteceu, o porém e o link de cada história, com uma ficha para você contar a sua.",b:[
["p","Conferidas em 26/12/2026. Antes de repassar uma delas, abra a fonte: a página pode ter mudado."],
...HIST.flatMap((h,i)=>[["h",`${i+1}. ${h[0]}`],["p",h[1]],["l",["O porém: "+h[2][0].toLowerCase()+h[2].slice(1)+".","Tente em casa: "+h[3][0].toLowerCase()+h[3].slice(1)+".","Fonte: "+h[4][0]+". "+h[4][1]]]]),
["h","A sua história"],
["t",["O quê","Escreva"],[["O problema, em uma frase",""],["O que eu pedi",""],["O que o Claude podia ver e mudar",""],["O que deu errado no caminho",""],["O resultado, com número de antes e de depois",""],["O que eu conferi, e como",""],["O que eu faria diferente",""]]],
["m","Conte a sua direito","Esta é a minha ficha: [cole a ficha preenchida].\n\nEscreva a história em até 120 palavras, para o grupo da família. Comece pelo problema. Conte o que deu errado. Termine com o número e com o que eu conferi.\n\nSem exagero e sem “a IA fez tudo”."],
["m","Confira a história dos outros","Recebi esta manchete: [cole a manchete].\n\nAche quem publicou primeiro e passe o link. Diga o que aconteceu só com o que está na fonte, o que a manchete deixou de fora e quem conferiu.\n\nSe não achar a fonte, diga “não achei”."]]}});
}
