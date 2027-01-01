// FICHA: o que o aplicativo faz, como instalar e o que acontece com os dados. Estes textos moram só aqui.
// O aplicativo lê daqui a primeira tela, Instalar e Dados e privacidade. O curso lê daqui a linha do aviso
// no assunto "Claude em casa", o cartaz e a faixa das aulas dele, a página #aplicativo e a de privacidade.
// Regra do curso: onde o aplicativo aparece, o aviso aparece junto (dados não monitorados e LGPD).
// kit/ficha.teste.js confere o aviso, se cada tela tem o seu recurso e se a promessa continua verdadeira no código.
(raiz=>{
'use strict';
const FICHA={
nome:'Orçamento da Família',
endereco:'https://rodolfolmia.github.io/IA-do-Zero-ao-Especialista/orcamento/',
frase:'O aplicativo que vem com o curso. É grátis, sem loja e sem propaganda.',
onde:[['celular','No celular','Android e iPhone'],['computador','No computador','Windows e Mac']],
aviso:['Os seus dados não são monitorados.','Eles ficam no seu aparelho, sem cadastro, e as regras da LGPD são respeitadas.'],
visto:'26/12/2026', // dia em que os passos de instalar e as frases da lei foram conferidos nas páginas de "fontes"

/* ---------- o que ele faz ---------- */
// [desenho, chamada, recurso que explica]
destaques:[
['voz','Fale ou fotografe o gasto','anotar'],['pdf','Traga o PDF do banco','anotar'],
['banco','Confira com o banco','conferir'],['inicio','Veja quanto dá por dia','gastar'],['regua','Divida o mês em três','regua'],['agenda','Receba avisos na agenda','contas'],
['recibo','Leia o contracheque','contracheque'],['dividas','Saia das dívidas com plano','dividas'],['gente','Junte os aparelhos da casa','familia'],
['balao','Peça ajuda ao Claude','claude'],['cadeado','Guarde cópia com senha','dados'],['semrede','Use sem internet','dados']],
// telas: os endereços do aplicativo que o recurso cobre. ver: [o que o link diz, tela que ele abre no exemplo]
recursos:[
{id:'anotar',ic:'voz',t:'Anotar sem digitar',telas:['lancar','falar','receber'],ver:['Ver a tela Lançar','lancar'],l:[
'Fale ou escreva do seu jeito: “gastei 45 e 90 na padaria, no débito”.',
'Fotografe a nota, o boleto ou a conta de luz.',
'Traga o extrato e a fatura em PDF, mesmo com senha. Arquivo OFX ou CSV do banco também serve.',
'Cole o aviso do banco, a linha do boleto ou o Pix copia e cola.',
'No Android, mande o arquivo de outro aplicativo pelo botão Compartilhar.',
'Com ele instalado, segure o ícone no Android, ou clique com o botão direito no Windows, e vá direto para “Falar um gasto”.']},
{id:'conferir',ic:'certo',t:'Conferir, inclusive com o banco',telas:['conferir','extratos','extrato'],ver:['Treinar com um extrato pronto','extratos'],l:[
'Nada entra no orçamento sem o seu OK. A foto da nota fica ao lado do que foi lido.',
'O extrato e a fatura são comparados, linha por linha, com o que vocês anotaram.',
'O que combina sai da frente. O que falta vira pergunta, uma de cada vez.',
'Ele prova a soma, do saldo do começo ao do fim, e carimba até que dia está conferido.',
'Mostra o que foi anotado e não apareceu no banco. E não conta a mesma compra duas vezes.',
'Você corrige a categoria de uma loja uma vez, e ele aprende.',
'Apagou sem querer? O botão Desfazer traz de volta.']},
{id:'contracheque',ic:'recibo',t:'Ler o contracheque',telas:['contracheques','contracheque'],ver:['Treinar com um contracheque','contracheques'],l:[
'Traga o PDF ou a foto do contracheque, do adiantamento, do 13º, das férias ou do extrato do INSS.',
'Ele prova a conta: o que entrou menos o que saiu precisa dar o que chegou.',
'Só o líquido entra no orçamento da casa. O que saiu antes fica com quem trouxe o papel.',
'Mostra o que mudou desde o mês anterior: desconto novo, menos dinheiro ou hora extra.',
'Empréstimo descontado vira pergunta: foi você que pediu? Se não foi, ele diz por onde começar.',
'A parcela que já sai do salário não conta duas vezes no mês.',
'Renda que varia? Ele sugere planejar pelo menor mês.']},
{id:'gastar',ic:'inicio',t:'Saber quanto ainda dá para gastar',telas:['inicio','envelope','limites','mes','lancamentos','lanc'],ver:['Ver a tela Início','inicio'],l:[
'O que sobra no mês, já sem as contas, as dívidas e o que vai guardar. E quanto isso é por dia.',
'Um envelope para cada tipo de gasto, com o limite que vocês combinarem.',
'A compra em 10 vezes é anotada uma vez. As parcelas entram sozinhas nos outros meses.',
'Pergunte falando: “quanto ainda posso gastar no mercado?”.',
'Compare com o mês passado e procure qualquer lançamento.']},
{id:'regua',ic:'regua',t:'Dividir o mês em três partes',telas:['regua'],ver:['Ver como o mês se divide','regua'],l:[
'Necessidades, desejos e futuro, com o valor de cada parte e o que ainda está sem dono.',
'A régua 50/30/20 já vem pronta. Não coube? Troque por 60/20/20, por 70/20/10 ou pelos três números de vocês.',
'Tem dúvida em um gasto? Um toque leva o envelope, ou só aquela conta, para outra parte.',
'Um passo por mês, o de maior efeito, sem bronca.',
'O dinheiro sem dono ganha destino ali mesmo: dívida, Guardar ou um envelope.',
'Renda que muda todo mês? A conta pode partir do menor dos últimos seis.',
'A última dívida acabou? Ele pergunta se a parcela passa para Guardar.']},
{id:'contas',ic:'contas',t:'Não esquecer nenhuma conta',telas:['contas','conta','agenda'],ver:['Ver a tela Contas','contas'],l:[
'Contas fixas, faturas e contas de uma vez só, com a data de cada uma.',
'Avisos no calendário do aparelho ou no Google Agenda, que tocam com o aplicativo fechado.',
'Um toque marca como paga. Se o pagamento vier no extrato, ele reconhece a conta.',
'No computador, quando você abre o aplicativo instalado, o ícone passa a mostrar quantas contas estão vencidas ou vencem até amanhã.']},
{id:'dividas',ic:'dividas',t:'Sair das dívidas',telas:['dividas','divida','trocar','juros','negociar'],ver:['Ver a tela Dívidas','dividas'],l:[
'Três jeitos de pagar, lado a lado: maior juro, menor dívida ou alívio no mês. Com o mês em que tudo acaba.',
'Confira se vale trocar a dívida pela proposta do banco.',
'Descubra o juro escondido de um parcelamento e se o cartão passou do limite da lei.',
'Leve um roteiro pronto para negociar, já com os seus números.']},
{id:'familia',ic:'gente',t:'Cuidar do dinheiro em família',telas:['familia','google','resumo'],ver:['Ver a tela Família','familia'],l:[
'As rendas, os cartões e quem fez cada compra.',
'Dois ou mais aparelhos no mesmo orçamento, por uma planilha Google de vocês. É opcional.',
'Com essa mesma ligação, ele acha no Gmail as contas que vão vencer.',
'Resumo do mês por e-mail ou por mensagem.']},
{id:'claude',ic:'balao',t:'Pedir ajuda ao Claude',telas:['claude'],ver:['Ver os pedidos prontos','claude'],l:[
'Pedidos prontos para ler um documento difícil, achar contas no e-mail, pensar no mês e ensaiar a negociação.',
'Você copia, cola na conversa e traz a resposta de volta para conferir.',
'Sem o Claude, o aplicativo continua funcionando.']},
{id:'dados',ic:'cadeado',t:'Guardar, levar e apagar',telas:['copia','sobre','instalar'],ver:['Ver a tela Cópia de segurança','copia'],l:[
'Abre sem internet. Para ler foto e PDF assim, baixe o leitor uma vez, em Mais, Instalar o aplicativo.',
'Cópia de segurança com senha, que também leva tudo para outro aparelho.',
'Planilha com todos os lançamentos, para o Excel ou o Google Planilhas.',
'Um botão apaga tudo do aparelho.']}],
mais:'Também tem tela clara e escura, letra desenhada para facilitar a leitura e uma família inventada, para você treinar sem medo.',

/* ---------- como instalar ---------- */
// *assim* vira negrito. botao: o navegador deste aparelho pode oferecer o botão Instalar agora, dentro do aplicativo
instalar:[
{id:'android',nome:'Celular Android',botao:1,modos:[{t:'Pelo Chrome',p:[
'Abra o endereço do aplicativo no *Chrome*.',
'Toque nos três pontos, ao lado do endereço.',
'Toque em *Adicionar à tela inicial* e depois em *Instalar*. Em versões novas, o primeiro botão se chama *Instalar e criar atalho*.']}],
depois:'O envelope aparece junto dos outros aplicativos. Para mandar um PDF ou uma foto para ele, toque em Compartilhar e escolha Orçamento.'},
{id:'iphone',nome:'iPhone ou iPad',modos:[{t:'Pelo Safari',p:[
'Abra o endereço do aplicativo no *Safari*.',
'Toque em *Compartilhar*, o quadrado com a seta para cima. Se ele não aparecer, abra antes o menu ao lado do endereço.',
'Escolha *Adicionar à Tela de Início*, deixe ligada a opção de abrir como app e toque em *Adicionar*.']}],
depois:'Aqui o aplicativo instalado começa vazio. Já anotou algo no Safari? Faça antes uma cópia de segurança e traga para ele.'},
{id:'windows',nome:'Computador com Windows',botao:1,modos:[{t:'Pelo Edge',p:[
'Abra o endereço do aplicativo no *Edge*.',
'Clique no ícone *Aplicativo disponível*, na barra de endereços.',
'Clique em *Instalar*.']},{t:'Pelo Chrome',p:[
'Abra o endereço do aplicativo no *Chrome*.',
'Clique em *Instalar*, à direita na barra de endereço.',
'O botão não apareceu? Abra os três pontos, *Transmitir, salvar e compartilhar* e *Instalar esta página como um app*.']}],
depois:'Ele abre em janela própria e aparece no menu Iniciar. Dá para fixar na barra de tarefas.'},
{id:'mac',nome:'Mac',botao:1,modos:[{t:'Pelo Safari, do macOS 14 em diante',p:[
'Abra o endereço do aplicativo no *Safari*.',
'No menu *Arquivo*, escolha *Adicionar ao Dock*.',
'Clique em *Adicionar*.']},{t:'Pelo Chrome',p:[
'Abra o endereço do aplicativo no *Chrome*.',
'Clique em *Instalar*, à direita na barra de endereço.']}],
depois:'Pelo Safari, ele começa vazio. Já anotou algo no navegador? Faça antes uma cópia de segurança e traga para ele.'}],
curto:'No Chrome e no Edge há um caminho mais curto: dentro do aplicativo, abra Mais, Instalar o aplicativo. Se aparecer o botão Instalar agora, é só tocar.',
dois:['Vai usar no celular e no computador?','Cada aparelho guarda os próprios dados. Para passar de um para o outro, use Mais, Cópia de segurança. Para os dois ficarem sempre iguais, ligue cada um à planilha de vocês, em Mais, Ligar ao Google da família.'],

/* ---------- o que acontece com os dados ---------- */
// [o quê, onde fica, quando sai do aparelho]
dados:[
['Gastos, rendas, contas e dívidas','No próprio aparelho','Só se você mandar uma cópia, um resumo ou um aviso'],
['Foto do cupom, PDF do banco, boleto e Pix','São lidos dentro do aparelho','Só se você levar o arquivo para o Claude'],
['Linhas do extrato e da fatura','No próprio aparelho, sem CPF. Da conta, só os quatro últimos números. O arquivo do banco não fica guardado','Só na sua cópia ou na planilha do Google da família, se você ligar'],
['Contracheque','Só neste aparelho, sem CPF, matrícula nem nome da empresa. O PDF não fica guardado','Só o líquido segue com as outras entradas. Os descontos vão apenas na sua cópia, se você marcar. Nem a planilha da família recebe'],
['O que você fala','Vira texto. O aplicativo não guarda o som','O navegador manda o som para o serviço de voz dele, do Google, da Apple ou da Microsoft'],
['A ligação com o Google da família, se você ligar','Em uma planilha da sua conta Google','Vai para a sua conta, e não para o curso'],
['A visita à página do aplicativo','No GitHub, que hospeda a página','Como toda hospedagem, ele registra o endereço de internet de quem abre, por segurança. O que você anota não vai para lá']],
// [o que a lei pede, como o aplicativo faz, onde está na lei]
lgpd:[
['Usar só o necessário','Não há cadastro. O aplicativo não pede CPF, senha de banco nem número de cartão. Do extrato, ele guarda as linhas sem CPF. Do contracheque, também sem matrícula nem empresa.','Art. 6º, III'],
['Contar o que acontece com os dados','Esta página diz o que fica no aparelho e o que pode sair dele. O código é aberto para quem quiser conferir.','Art. 6º, VI'],
['Proteger','O navegador só deixa o aplicativo falar com a própria página e, se você ligar, com o Google da família. A cópia de segurança pode ter senha.','Art. 6º, VII'],
['Deixar ver e corrigir','Cada lançamento abre com um toque, e você muda na hora.','Art. 18, II e III'],
['Deixar levar','A cópia de segurança e a planilha levam tudo para onde você quiser.','Art. 18, V'],
['Deixar apagar','Mais, Cópia de segurança, Apagar tudo deste aparelho. O curso não tem cópia para apagar.','Art. 18, VI'],
['Deixar escolher','A voz, o Google da família e o Claude só entram quando você quer. Dá para parar a qualquer hora.','Art. 18, IX']],
lei:['A LGPD, Lei 13.709 de 2018, cuida de quem coleta e usa dados de outras pessoas. No aplicativo, ninguém coleta o que você anota: quem fez o programa e quem administra o curso não recebem nada.',
'Cuidar do dinheiro da própria casa é uso particular, que a lei deixa de fora (art. 4º, I). Mesmo assim, o aplicativo segue os princípios dela.',
'Vai usar no trabalho, com dados de clientes? Aí quem precisa cumprir a lei é você.'],
nota:'Este texto explica como o aplicativo foi feito. Não é um parecer jurídico.',
fontes:{
instalar:[['Chrome no Android','https://support.google.com/chrome/answer/9658361?hl=pt-BR&co=GENIE.Platform%3DAndroid'],['Chrome no computador','https://support.google.com/chrome/answer/9658361?hl=pt-BR&co=GENIE.Platform%3DDesktop'],['Edge no Windows','https://learn.microsoft.com/pt-br/microsoft-edge/progressive-web-apps/ux'],['Safari no iPhone','https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios'],['Safari no Mac','https://support.apple.com/pt-br/104996']],
dados:[['LGPD, Lei 13.709 de 2018','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'],['O que o GitHub registra das visitas','https://docs.github.com/pt/pages/getting-started-with-github-pages/what-is-github-pages#data-collection'],['Voz no Edge','https://learn.microsoft.com/pt-br/legal/microsoft-edge/privacy#speech-recognition'],['Voz nos navegadores (MDN)','https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API']]}};

// QR do endereço, para abrir no celular quem está no computador. kit/ficha.teste.js lê o desenho e confere se dá o mesmo endereço
FICHA.qr={n:37,d:'M0 0h7v1H0zM8 0h1v1H8zM10 0h2v1H10zM14 0h3v1H14zM19 0h2v1H19zM24 0h1v1H24zM27 0h2v1H27zM30 0h7v1H30zM0 1h1v1H0zM6 1h1v1H6zM9 1h1v1H9zM14 1h3v1H14zM19 1h1v1H19zM22 1h1v1H22zM25 1h1v1H25zM28 1h1v1H28zM30 1h1v1H30zM36 1h1v1H36zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM9 2h2v1H9zM12 2h1v1H12zM14 2h1v1H14zM16 2h2v1H16zM21 2h1v1H21zM24 2h1v1H24zM30 2h1v1H30zM32 2h3v1H32zM36 2h1v1H36zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h1v1H8zM11 3h2v1H11zM14 3h2v1H14zM18 3h1v1H18zM24 3h3v1H24zM28 3h1v1H28zM30 3h1v1H30zM32 3h3v1H32zM36 3h1v1H36zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM8 4h2v1H8zM11 4h1v1H11zM13 4h1v1H13zM15 4h4v1H15zM23 4h1v1H23zM25 4h4v1H25zM30 4h1v1H30zM32 4h3v1H32zM36 4h1v1H36zM0 5h1v1H0zM6 5h1v1H6zM8 5h3v1H8zM14 5h4v1H14zM19 5h1v1H19zM24 5h1v1H24zM26 5h1v1H26zM28 5h1v1H28zM30 5h1v1H30zM36 5h1v1H36zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h1v1H22zM24 6h1v1H24zM26 6h1v1H26zM28 6h1v1H28zM30 6h7v1H30zM8 7h1v1H8zM10 7h2v1H10zM13 7h1v1H13zM16 7h1v1H16zM20 7h4v1H20zM0 8h1v1H0zM4 8h1v1H4zM6 8h5v1H6zM13 8h1v1H13zM15 8h2v1H15zM20 8h1v1H20zM23 8h2v1H23zM27 8h1v1H27zM29 8h5v1H29zM36 8h1v1H36zM2 9h1v1H2zM4 9h2v1H4zM7 9h1v1H7zM9 9h1v1H9zM11 9h1v1H11zM13 9h2v1H13zM17 9h3v1H17zM23 9h2v1H23zM26 9h3v1H26zM32 9h2v1H32zM35 9h1v1H35zM2 10h1v1H2zM4 10h1v1H4zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM12 10h4v1H12zM18 10h2v1H18zM22 10h3v1H22zM26 10h2v1H26zM29 10h1v1H29zM31 10h1v1H31zM34 10h1v1H34zM0 11h1v1H0zM7 11h1v1H7zM11 11h1v1H11zM15 11h8v1H15zM24 11h1v1H24zM26 11h1v1H26zM29 11h2v1H29zM34 11h2v1H34zM0 12h1v1H0zM3 12h5v1H3zM9 12h1v1H9zM12 12h2v1H12zM17 12h2v1H17zM20 12h2v1H20zM23 12h2v1H23zM27 12h1v1H27zM29 12h2v1H29zM33 12h4v1H33zM1 13h1v1H1zM4 13h2v1H4zM7 13h1v1H7zM9 13h4v1H9zM14 13h3v1H14zM18 13h1v1H18zM20 13h2v1H20zM23 13h1v1H23zM25 13h4v1H25zM32 13h2v1H32zM36 13h1v1H36zM0 14h1v1H0zM6 14h1v1H6zM10 14h2v1H10zM15 14h1v1H15zM17 14h1v1H17zM20 14h1v1H20zM23 14h1v1H23zM25 14h1v1H25zM27 14h2v1H27zM30 14h5v1H30zM1 15h1v1H1zM11 15h1v1H11zM14 15h2v1H14zM17 15h2v1H17zM22 15h3v1H22zM26 15h1v1H26zM29 15h1v1H29zM31 15h2v1H31zM34 15h1v1H34zM1 16h1v1H1zM4 16h1v1H4zM6 16h4v1H6zM11 16h2v1H11zM14 16h2v1H14zM18 16h2v1H18zM22 16h1v1H22zM24 16h1v1H24zM29 16h3v1H29zM33 16h3v1H33zM0 17h1v1H0zM2 17h1v1H2zM4 17h2v1H4zM7 17h1v1H7zM11 17h1v1H11zM13 17h2v1H13zM16 17h2v1H16zM19 17h3v1H19zM23 17h1v1H23zM26 17h2v1H26zM32 17h1v1H32zM35 17h1v1H35zM3 18h1v1H3zM5 18h3v1H5zM12 18h1v1H12zM14 18h1v1H14zM16 18h3v1H16zM20 18h1v1H20zM23 18h1v1H23zM27 18h1v1H27zM30 18h2v1H30zM1 19h2v1H1zM5 19h1v1H5zM7 19h1v1H7zM9 19h4v1H9zM14 19h1v1H14zM17 19h2v1H17zM21 19h4v1H21zM26 19h3v1H26zM30 19h1v1H30zM32 19h1v1H32zM34 19h2v1H34zM0 20h1v1H0zM2 20h2v1H2zM6 20h2v1H6zM11 20h1v1H11zM14 20h2v1H14zM19 20h4v1H19zM29 20h3v1H29zM33 20h2v1H33zM0 21h3v1H0zM4 21h2v1H4zM7 21h2v1H7zM11 21h1v1H11zM13 21h3v1H13zM17 21h1v1H17zM19 21h1v1H19zM23 21h1v1H23zM25 21h4v1H25zM31 21h2v1H31zM0 22h1v1H0zM2 22h1v1H2zM6 22h3v1H6zM10 22h1v1H10zM12 22h4v1H12zM18 22h1v1H18zM20 22h5v1H20zM27 22h9v1H27zM0 23h1v1H0zM3 23h2v1H3zM7 23h1v1H7zM9 23h1v1H9zM11 23h1v1H11zM14 23h1v1H14zM21 23h1v1H21zM23 23h1v1H23zM26 23h2v1H26zM31 23h2v1H31zM34 23h1v1H34zM36 23h1v1H36zM1 24h1v1H1zM3 24h5v1H3zM9 24h1v1H9zM12 24h1v1H12zM14 24h3v1H14zM20 24h1v1H20zM23 24h1v1H23zM27 24h1v1H27zM29 24h3v1H29zM33 24h3v1H33zM0 25h1v1H0zM2 25h1v1H2zM4 25h1v1H4zM7 25h2v1H7zM17 25h3v1H17zM21 25h3v1H21zM25 25h5v1H25zM32 25h1v1H32zM2 26h1v1H2zM4 26h3v1H4zM8 26h2v1H8zM11 26h2v1H11zM14 26h2v1H14zM19 26h1v1H19zM21 26h3v1H21zM27 26h2v1H27zM31 26h4v1H31zM2 27h4v1H2zM7 27h3v1H7zM11 27h2v1H11zM15 27h3v1H15zM19 27h3v1H19zM24 27h1v1H24zM26 27h2v1H26zM29 27h1v1H29zM34 27h1v1H34zM36 27h1v1H36zM0 28h2v1H0zM4 28h1v1H4zM6 28h2v1H6zM9 28h6v1H9zM17 28h1v1H17zM20 28h5v1H20zM26 28h1v1H26zM28 28h5v1H28zM34 28h1v1H34zM36 28h1v1H36zM8 29h1v1H8zM11 29h2v1H11zM14 29h3v1H14zM18 29h2v1H18zM21 29h1v1H21zM23 29h1v1H23zM26 29h1v1H26zM28 29h1v1H28zM32 29h1v1H32zM0 30h7v1H0zM8 30h1v1H8zM10 30h2v1H10zM13 30h5v1H13zM20 30h1v1H20zM23 30h2v1H23zM26 30h1v1H26zM28 30h1v1H28zM30 30h1v1H30zM32 30h1v1H32zM0 31h1v1H0zM6 31h1v1H6zM9 31h1v1H9zM14 31h1v1H14zM16 31h5v1H16zM22 31h1v1H22zM24 31h1v1H24zM26 31h1v1H26zM28 31h1v1H28zM32 31h3v1H32zM0 32h1v1H0zM2 32h3v1H2zM6 32h1v1H6zM8 32h1v1H8zM11 32h4v1H11zM18 32h1v1H18zM22 32h1v1H22zM24 32h1v1H24zM28 32h7v1H28zM36 32h1v1H36zM0 33h1v1H0zM2 33h3v1H2zM6 33h1v1H6zM11 33h2v1H11zM14 33h1v1H14zM16 33h1v1H16zM19 33h3v1H19zM23 33h1v1H23zM26 33h6v1H26zM33 33h1v1H33zM36 33h1v1H36zM0 34h1v1H0zM2 34h3v1H2zM6 34h1v1H6zM9 34h1v1H9zM13 34h2v1H13zM16 34h3v1H16zM20 34h1v1H20zM23 34h4v1H23zM29 34h2v1H29zM34 34h1v1H34zM0 35h1v1H0zM6 35h1v1H6zM9 35h1v1H9zM12 35h1v1H12zM14 35h1v1H14zM17 35h2v1H17zM21 35h1v1H21zM23 35h2v1H23zM29 35h1v1H29zM32 35h1v1H32zM34 35h2v1H34zM0 36h7v1H0zM8 36h1v1H8zM10 36h1v1H10zM12 36h1v1H12zM14 36h4v1H14zM19 36h3v1H19zM24 36h1v1H24zM27 36h1v1H27zM29 36h1v1H29zM31 36h1v1H31zM34 36h3v1H34z'};

/* ---------- desenhos usados aqui e nas telas (24 x 24, só linha) ---------- */
FICHA.desenhos={
  inicio:'M3 11 12 4l9 7v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 11l9 6 9-6',contas:'M4 4h16v16H4zM9 4v16M12.500 9h4.500M12.500 13h4.500',dividas:'M4 6h5v4h5v4h5v4',
  foto:'M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',pdf:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',voz:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21',
  regua:'M3 15.500L15.500 3 21 8.500 8.500 21zM6.500 12l2 2M9.500 9l3 3M12.500 6l2 2',certo:'M5 12.500l4.500 4.500L19 7',agenda:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M12 13v3l2 1',gente:'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-4 2.500-6 6-6s6 2 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M17 14.500c2.500.500 4 2.500 4 5.500',
  cadeado:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',balao:'M4 5h16v11H11l-5 4v-4H4z',banco:'M4 9l8-5 8 5zM6 12v5M10 12v5M14 12v5M18 12v5M4 20h16',recibo:'M5 3h14v18l-2.3-1.5-2.4 1.5-2.3-1.5L9.7 21l-2.4-1.5L5 21zM9 8h6M9 12h6M9 16h3',juros:'M6 18L18 6M8 9a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM16 18a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z',
  celular:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',computador:'M5 5h14v10H5zM2 19h20',semrede:'M3 9a13 13 0 0 1 18 0M6.500 13a8 8 0 0 1 11 0M12 18h.01M4 4l16 16'};
// em que aparelho a página está aberta: escolhe que passos mostrar primeiro
FICHA.aparelho=(n=raiz.navigator)=>{const u=n?.userAgent||'';return/android/i.test(u)?'android':/iPad|iPhone|iPod/.test(u)||n?.platform==='MacIntel'&&n.maxTouchPoints>1?'iphone':/Macintosh/.test(u)?'mac':'windows'};
raiz.FICHA=FICHA;if(typeof module==='object')module.exports=FICHA;
})(typeof window==='object'?window:globalThis);
