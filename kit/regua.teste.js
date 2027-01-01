// TESTES DA RÉGUA DO MÊS (orcamento/regua.js): os números da família inventada, as somas iguais às de "A conta do mês" e as frases. Rode: node kit/regua.teste.js
const fs=require('fs'),path=require('path'),RZ=path.join(__dirname,'..'),C=require('../orcamento/contas.js'),G=require('../orcamento/regua.js');
let ok=0;const er=[],ig=(a,b,m)=>JSON.stringify(a)===JSON.stringify(b)?ok++:er.push(`${m}: veio ${JSON.stringify(a)}, esperado ${JSON.stringify(b)}`),c=(x,m)=>x?ok++:er.push(m);
const le=f=>fs.readFileSync(path.join(RZ,f),'utf8'),g=(cat,v)=>({cat,valor:Math.round(v*100)});
// palavras que esta conta nunca usa: a régua se ajusta à casa, e ninguém leva bronca nem tem o papel suposto
const FEIO=/marido|espos|culpa|errad|exager|fracass|gastador|irrespons|desperd|descontrol|undefined|NaN|\[object|[—–]/i;
// sorteio que se repete igual, para um erro poder ser refeito
let s=7;const al=n=>(s=(s*48271)%2147483647)%n,um=l=>l[al(l.length)];

/* ---------- a conta ---------- */
// Família Moreira, com os números das aulas
const M=G.divide({renda:655000,contas:[{nome:'Contas da casa',valor:216620}],gastos:[g('mercado',1100),g('transporte',450),g('saude',180),g('bichos',120),g('comer',350),g('lazer',200),g('pessoal',150)],parcelas:98303,extra:15000,guardar:20000});
ig([M.nec,M.des,M.fut,M.sem],[401620,70000,133303,50077],'Moreira, partes');ig(M.nec+M.des+M.fut+M.sem,655000,'Moreira, soma');ig([M.pct.nec,M.pct.des,M.pct.fut,M.pct.sem],[61.3,10.7,20.4,7.6],'Moreira, por cento');
ig(M.alvo,{nec:327500,des:196500,fut:131000},'Moreira, 50/30/20');ig(M.regua,[60,20,20],'Moreira, régua que combina');ig(M.nec-M.alvo.nec,74120,'Moreira, passa');ig(M.nec-M.alvoRegua.nec,8620,'Moreira, falta ajustar');ig(M.livreDepois,113303,'Moreira, depois das dívidas');ig(M.comecaPor,'regua','Moreira, começa');c(M.avisos.includes('futuro em dia'),'Moreira, futuro em dia');
// Caio e Rui, do exercício da aula
const CR=G.divide({renda:455140,contas:[{nome:'c',valor:215550}],gastos:[g('comer',270)],guardar:20990});
ig([CR.nec,CR.des,CR.fut,CR.sem],[215550,27000,20990,191600],'Caio e Rui, partes');ig([CR.pct.nec,CR.pct.des,CR.pct.fut,CR.pct.sem],[47.4,5.9,4.6,42.1],'Caio e Rui, por cento');ig(CR.alvo,{nec:227570,des:136542,fut:91028},'Caio e Rui, régua em reais');ig(CR.comecaPor,'anotar','Caio e Rui, começa por anotar');
// qual régua combina, nos limites
for(const[p,q]of[[0,[50,30,20]],[55,[50,30,20]],[55.01,[60,20,20]],[65,[60,20,20]],[65.01,[70,20,10]],[75,[70,20,10]],[75.01,null]])ig(G.qual(p),q,'régua em '+p);
for(const[q,v]of[[[50,30,20],true],[[100,0,0],true],[[50,30,19],false],[[50,30,21],false],[[50.5,29.5,20],false],[[-10,90,20],false],[[50,50],false],[null,false],['50/30/20',false],[['50','30','20'],false]])ig(G.vale(q),v,'vale '+JSON.stringify(q));
ig(G.divide({renda:1000,q:[50,30,19]}).q,[50,30,20],'régua que não soma 100 é trocada pela de nascença');
// nunca perde centavo
ig(G.reparte(100001,[50,30,20]),[50001,30000,20000],'R$ 1.000,01');for(let i=0;i<4000;i++){const v=al(3e6)+1,q=[[50,30,20],[60,20,20],[70,20,10],[1,1,1]][i%4];ig(G.reparte(v,q).reduce((a,b)=>a+b,0),v,'reparte '+v)}
// o que a pessoa pode e não pode mudar
const base={renda:100000,gastos:[g('lazer',100),g('juros',30),g('fora',500),g('outros',50)]};let r=G.divide(base);ig([r.nec,r.des,r.fut,r.escolher,r.sem,r.juros],[0,10000,3000,5000,82000,3000],'partes de nascença');
r=G.divide({...base,partes:{lazer:'nec',juros:'des',outros:'des',fora:'nec'}});ig([r.nec,r.des,r.fut,r.escolher],[10000,5000,3000,0],'juros e “não conta” não mudam');ig(G.divide({renda:100000,contas:[{valor:5000,parte:'des'}]}).des,5000,'uma conta pode ser desejo');
r=G.divide({renda:50000,gastos:[g('mercado',600)]});ig([r.sem,r.passou],[0,10000],'gastou mais do que entrou');ig(G.divide({renda:0}).comecaPor,'renda','sem renda, pergunta');ig(G.rendaSegura([1,900,800,0,700,950,990,1000]),700,'menor dos últimos seis meses');
for(const x of C.CATS)c(['nec','des','fut','x','escolher'].includes(G.parteDe(x.id,{})),'categoria sem parte: '+x.id);

/* ---------- o mês do aplicativo ---------- */
const MA=le('orcamento/mais.js'),i0=MA.indexOf('function exemplo(){'),i1=MA.indexOf('let meus=null;'),junta=l=>({cfg:l.find(x=>x.id==='cfg'),lanc:l.filter(x=>x.t==='lanc'),contas:l.filter(x=>x.t==='conta'),dividas:l.filter(x=>x.t==='divida')});
c(i0>0&&i1>i0,'mais.js: não achei a família inventada');const familia=dia=>junta(new Function('H','C',MA.slice(i0,i1)+';return exemplo()')(()=>dia,C));
// as somas daqui têm de ser as de contas.js, em qualquer modo
function confere(d,mes,dia,nome){const r=C.resumo(d,mes,dia),m=G.doMes(d,mes,dia),tot=m.nec+m.des+m.fut+m.escolher,cart=r.fixas+r.parcelas+r.extra+r.guardar;
  ig(tot,m.modo==='combinado'?cart+r.somaLimites+(r.cats.juros||0):cart+r.gasto,`${nome}, ${m.modo}: soma das partes`);ig(m.renda+m.passou,tot+m.sem,`${nome}: renda dividida sem sobrar nem faltar`);c(!(m.sem&&m.passou),`${nome}: sobra e falta ao mesmo tempo`);
  if(!m.usaMenor)ig(m.sem-m.passou,m.modo==='combinado'?r.semEnvelope-(r.cats.juros||0):r.livre,`${nome}, ${m.modo}: o sem dono é o mesmo de contas.js`);
  for(const k of['nec','des','fut','escolher'])ig(m.itens.filter(x=>x.parte===k).reduce((a,x)=>a+x.valor,0),m[k],`${nome}: as linhas de ${k} somam a parte`);
  const t=JSON.stringify([G.passo(m),G.linha(m),m.itens.map(x=>x.nome)]);c(!FEIO.test(t),`${nome}: texto ${t.slice(0,160)}`);c(m.itens.every(x=>x.presa?x.parte==='fut':true),`${nome}: linha presa fora do futuro`);const b=G.passo(m).b;c(!b||['familia','parte','limites','usaRegua','destino'].includes(b[1]),`${nome}: o botão faz algo que a tela não conhece`);return m}
for(const dia of['2027-01-02','2027-01-14','2027-01-31','2027-02-15','2026-11-28','2028-02-29']){const d=familia(dia),mes=dia.slice(0,7),m=confere(d,mes,dia,'Moreira em '+dia);
  ig([m.modo,m.renda,m.nec,m.des,m.fut,m.sem,m.escolher],['combinado',655000,401620,70000,133303,50077,0],'Moreira no aplicativo em '+dia);ig(m.semLimite,[{id:'casa',nome:'Casa',valor:18990}],'a geladeira está em Casa, sem limite, em '+dia);
  const p=G.passo(m);ig([p.id,p.b[2]],['trocar','60/20/20'],'o passo em '+dia);c(/passam R\$.741,20 da régua 50\/30\/20\. A maior conta é Aluguel, R\$.1\.450,00\./.test(p.t),'o texto do passo: '+p.t);ig(G.linha(m),'Como o mês se divide, na régua 50/30/20: necessidades 61%, desejos 11%, futuro 20%, sem dono 8%','a linha do resumo');
  for(const n of[-1,-2,-5])ig(confere(d,C.maisMes(mes,n),dia,`Moreira, ${n} em ${dia}`).modo,'foi','mês que passou');ig(confere(d,C.maisMes(mes,1),dia,'Moreira, mês que vem, em '+dia).modo,'combinado','mês que vem');
  // com 60/20/20, ainda faltam R$ 86,20, como na aula
  const m6=G.doMes({...d,cfg:{...d.cfg,regua:{q:[60,20,20],base:'mes'}}},mes,dia);ig(m6.nec-m6.alvo.nec,8620,'com 60/20/20, faltam R$ 86,20');ig([G.passo(m6).id,G.passo(m6).b[1]],['sem','destino'],'com 60/20/20, o passo passa a ser o dinheiro sem dono')}
const dia='2027-01-14',mes='2027-01',F=familia(dia),com=x=>({...F,...x,cfg:{...F.cfg,...(x.cfg||{})}}),F0=G.doMes(F,mes,dia);
// um envelope muda de parte: o combinado e o que já saiu vão juntos
let m=G.doMes(com({cfg:{partes:{lazer:'nec'}}}),mes,dia);ig([m.nec-F0.nec,F0.des-m.des],[20000,20000],'lazer vira necessidade');ig([m.saiu.nec-F0.saiu.nec,F0.saiu.des-m.saiu.des],[7390,7390],'e leva junto o que já saiu');
m=G.doMes(com({cfg:{partes:{juros:'des',guardar:'nec',fora:'nec',inventada:'des'}}}),mes,dia);ig([m.nec,m.des,m.fut],[F0.nec,F0.des,F0.fut],'juros, Guardar e “não conta” ficam onde estão');
// só uma conta muda de parte, e a conta segue o envelope dela quando ninguém disse nada
const conta=(x,cfg)=>G.doMes({cfg:{entradas:[{id:'a',nome:'A',valor:500000,dia:5}],...cfg},lanc:[],contas:[{id:'k',nome:'Conta',valor:10000,dia:10,repete:'mensal',pagos:{},...x}],dividas:[]},mes,dia).itens.find(y=>y.id==='k')?.parte;
ig([conta({}),conta({cat:'lazer'}),conta({cat:'moradia'}),conta({cat:'lazer',parte:'nec'}),conta({parte:'des'}),conta({cat:'lazer'},{partes:{lazer:'nec'}}),conta({cat:'lazer',parte:'des'},{partes:{lazer:'nec'}}),conta({parte:'inventada'})],['nec','des','nec','nec','des','nec','des','nec'],'a parte de uma conta');
// a fatura: com as compras anotadas, não soma de novo. Sem elas, espera a família escolher
const fat=(x,detalha=false)=>G.doMes({cfg:{entradas:[{id:'a',nome:'A',valor:500000,dia:5}],formas:[{id:'v',nome:'Cartão V',tipo:'credito',fecha:1,vence:10,detalha}]},lanc:[],contas:[{id:'f',nome:'Fatura do Cartão V',valor:90000,dia:10,repete:'mensal',pagos:{},tipo:'fatura',forma:'v',...x}],dividas:[]},mes,dia);
m=fat({});ig([m.escolher,m.itens[0]?.fatura,G.passo(m).id,G.passo(m).b],[90000,true,'escolher',['Escolher agora','parte','conta:f']],'fatura sem as compras espera a escolha');c(/junta um pouco de tudo/.test(G.passo(m).t),'e explica por quê');ig(fat({parte:'des'}).des,90000,'a fatura vai para a parte escolhida');ig(fat({},true).itens,[],'com as compras anotadas, a fatura não conta duas vezes');
// sem limite nenhum, vale o que já saiu. Sem nada anotado, está vazio. Sem renda, pergunta
m=G.doMes(com({cfg:{limites:{}}}),mes,dia);ig([m.modo,m.semLimite],['gasto',[]],'sem limites');ig(G.doMes({cfg:{},lanc:[],contas:[],dividas:[]},mes,dia).vazio,true,'nada anotado');m=G.doMes(com({cfg:{entradas:[]},lanc:[]}),mes,dia);ig([m.pct,G.passo(m).id,G.passo(m).b[1]],[null,'renda','familia'],'sem renda');
ig(G.doMes(com({cfg:{limites:{}}}),mes,dia,'combinado').modo,'combinado','a tela dos envelopes força o combinado');
// quem ganha diferente a cada mês: a base pode ser o menor dos últimos seis
m=G.doMes(com({cfg:{regua:{q:[50,30,20],base:'menor'}}}),mes,dia);c(m.usaMenor&&m.menor>0&&m.renda===m.menor&&m.rendaMes===655000,'base no menor mês');ig(G.doMes(com({cfg:{regua:{q:[50,30,20],base:'menor'}}}),'2026-12',dia).usaMenor,false,'mês que passou usa o que entrou nele');ig(G.doMes({cfg:{entradas:[{id:'a',nome:'A',valor:300000,dia:5}],regua:{q:[50,30,20],base:'menor'}},lanc:[],contas:[],dividas:[]},mes,dia).renda,300000,'sem meses anteriores, vale o mês');
// a parcela da última dívida passa para Guardar só no mês combinado
const vem={guardarVem:{desde:'2027-02',valor:29900}},livre=F.dividas.map(d=>({...d,quitada:'2027-01'}));ig(['2027-01','2027-02','2027-07'].map(x=>C.resumo(com({cfg:vem,dividas:livre}),x,dia).guardar),[20000,49900,49900],'guardar a partir de fevereiro');ig(C.resumo(com({cfg:vem}),'2027-02',dia).guardar,20000,'ainda há dívida: o combinado espera');
// a última parcela leva o juro do mês, e a dívida acaba de verdade
{const u={id:'u',t:'divida',nome:'U',saldo:1000,juros:11.5,parcela:46000,dia:10,pagos:{}},v=C.contasDoMes({cfg:{},contas:[],dividas:[u]},mes)[0].valor;ig(v,1115,'última parcela com juro');ig(C.carimba(u,mes,{data:dia,valor:v}).quitada,mes,'e a dívida acaba')}

/* ---------- famílias sorteadas: as somas batem sempre ---------- */
const IDS=C.CATS.map(x=>x.id),vistos=new Set,TRES=['nec','des','fut'];
for(let n=0;n<700;n++){const pl=[F.dividas,[],F.dividas.slice(0,1)][n%3],cfg={entradas:al(9)?[{id:'a',nome:'Renda',valor:al(900000)+1000,dia:al(28)+1}]:[],guardar:al(3)?al(60000):0,extra:al(3)&&pl.length?al(40000):0,limites:{},partes:{},formas:[{id:'v',nome:'V',tipo:'credito',detalha:false},{id:'w',nome:'W',tipo:'credito'}],regua:al(2)?{q:um([[50,30,20],[60,20,20],[70,20,10],[40,40,20],[50,30,19]]),base:um(['mes','menor'])}:undefined};
  if(al(4))for(let i=al(7);i--;)cfg.limites[um(IDS.filter(x=>!['juros','guardar','fora'].includes(x)))]=al(150000);for(let i=al(4);i--;)cfg.partes[um(IDS)]=um([...TRES,'x','lixo']);
  const lanc=[...Array(al(25))].map((_,i)=>({id:'l'+i,t:'lanc',data:`2027-0${1+al(2)}-${String(1+al(28)).padStart(2,'0')}`.replace('2027-02',um(['2026-12','2027-02'])),valor:al(60000)+1,cat:um(IDS),tipo:um(['gasto','gasto','gasto','gasto','entrada']),desc:'x'})),contas=[...Array(al(7))].map((_,i)=>({id:'c'+i,nome:'Conta '+i,valor:al(150000)+1,dia:1+al(28),repete:um(['mensal','mensal','unica']),...al(6)?{}:{tipo:'fatura',forma:um(['v','w'])},data:`2027-01-${String(1+al(28)).padStart(2,'0')}`,pagos:al(2)?{}:{'2027-01':{data:'2027-01-03',valor:al(150000)+1}},cat:um([undefined,...IDS]),parte:um([undefined,undefined,...TRES])})),d={cfg,lanc,contas,dividas:pl};
  for(const mm of[mes,'2026-12','2027-02']){const x=confere(d,mm,dia,`família sorteada ${n}, ${mm}`);vistos.add(G.passo(x).id);for(const t of G.fala(x))c(!FEIO.test(t),'fala: '+t)}}
// cada passo precisa aparecer pelo menos uma vez, senão é texto que ninguém leu
const prova=(id,limites,guardar,q)=>{const x=confere({cfg:{entradas:[{id:'a',nome:'A',valor:200000,dia:1}],limites,guardar,...q?{regua:{q,base:'mes'}}:{}},lanc:[],contas:[],dividas:[]},mes,dia,'família de prova');ig(G.passo(x).id,id,'o passo da família de prova');vistos.add(G.passo(x).id)};
prova('certo',{mercado:100000,lazer:60000},40000);prova('futuro',{mercado:100000,lazer:60000},39500);prova('desejos',{mercado:90000,lazer:70000},40000);prova('acima',{mercado:125000,lazer:35000},40000,[60,20,20]);prova('trocar',{mercado:125000,lazer:35000},40000);prova('sem',{mercado:90000,lazer:50000},40000);prova('contas',{mercado:170000},30000);prova('anotar',{mercado:90000},20000);prova('passou',{mercado:120000,lazer:60000},40000);
for(const x of['renda','escolher','passou','anotar','contas','trocar','sem','acima','desejos','futuro','certo'])c(vistos.has(x),`o passo “${x}” não apareceu em nenhuma família`);

/* ---------- as palavras das telas ---------- */
for(const f of['orcamento/divisao.js','orcamento/regua.js']){const t=le(f).replace(/^\s*\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'');for(const x of t.match(/`[^`]*`|'[^'\n]*'/g)||[])c(!/marido|espos|culpa|errad|exager|fracass|[—–]/i.test(x),`${f}: palavra que a tela não usa em ${x.slice(0,90)}`)}
const fl=[M,CR,r,G.divide({renda:100000,contas:[{valor:80000}]}),G.divide({renda:0})].flatMap(x=>G.fala(x));c(fl.length>9&&!fl.some(x=>FEIO.test(x)),'a fala da ferramenta');
if(require.main===module){console.log(er.length?`FALHOU ${er.length}\n${er.slice(0,12).join('\n')}`:`Régua: ${ok} provas certas.`);process.exit(er.length?1:0)}
module.exports={ok:()=>ok,ruim:er};
