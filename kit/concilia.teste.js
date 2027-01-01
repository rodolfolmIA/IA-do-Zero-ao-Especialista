// Testes da conciliação do aplicativo Orçamento da Família (orcamento/concilia.js).
// A Família Moreira é inventada. Os números da aula "Orçamento da família" e do botão de treino saem daqui: mudou um, mude os dois.
// Rode com: node kit/concilia.teste.js
const K=require('../orcamento/concilia.js'),L=require('../orcamento/leitor.js'),C=require('../orcamento/contas.js'),c=v=>Math.round(v*100);let ok=0;const ruim=[];
const ig=(a,b,m)=>JSON.stringify(a)===JSON.stringify(b)?ok++:ruim.push(`${m}: veio ${JSON.stringify(a)}, esperado ${JSON.stringify(b)}`),certo=(x,m)=>ig(!!x,true,m);
// o aplicativo de mentira: guarda os registros como guarda.js e devolve os dados como app.js
let relogio=1;
class Casa{constructor(l){this.i=new Map();this.poe(l)}
  poe(l){for(const x of l)this.i.set(x.id,JSON.parse(JSON.stringify({...x,mudado:relogio++})));return this}
  get d(){const v=[...this.i.values()].filter(x=>!x.apagado),de=t=>v.filter(x=>x.t===t);return{cfg:this.i.get('cfg')||{},lanc:de('lanc'),contas:de('conta'),dividas:de('divida'),extratos:de('extrato'),movs:de('mov')}}
  // recebe um arquivo lido e guarda, como o botão "Guardar"
  traz(lido,x={}){const g=arq(lido,x),r=K.chega(this.d,g);this.poe(K.grava(this.d,r).lista);return r}
  get q(){return K.quadro(this.d)}
  linha(desc,n=0){return this.q.movs.filter(m=>m.desc.includes(desc)).sort((a,b)=>a.data<b.data?-1:1)[n]}
  resp(desc,r,n){const x=K.responde(this.d,this.linha(desc,n),r);this.poe(x.lista);return x}
  folha(n=0){return K.folha(this.d,this.d.extratos[n])}
  foto(){return Object.fromEntries([...this.i.entries()].filter(([,x])=>!x.apagado&&x.t!=='mov'&&x.t!=='extrato').map(([k,x])=>{const{mudado,...y}=x;return[k,y]}))}}
const arq=(r,x)=>({itens:r.itens,saldoIni:r.saldoIni,saldoFim:r.saldoFim,total:r.total,vence:r.vence,tipo:r.doc==='fatura'?'cartao':'banco',nome:'Banco Jequitibá',...(r.doc==='fatura'?{conta:'ipe',nome:'Cartão Ipê'}:{}),...x});
const T=K.treino('2027-01'),EXT=L.extrato(T.linhas,{hoje:'2027-01-21'}),FAT=L.extrato(T.fatura,{hoje:'2027-01-21'});
const conta=(id,nome,valor,dia,x)=>({id,t:'conta',nome,valor:c(valor),dia,repete:'mensal',desde:'2026-08',cat:'casa',pagos:{},...x});
const moreira=(lanc=T.anotado)=>new Casa([{id:'cfg',t:'cfg',entradas:[{id:'e1',nome:'Salário da Ana',valor:420000,dia:5},{id:'e2',nome:'Trabalho do Davi',valor:235000,dia:10}],formas:[{id:'ipe',nome:'Cartão Ipê',tipo:'cartao'},{id:'debito',nome:'Débito',tipo:'debito'},{id:'pix',nome:'Pix',tipo:'pix'},{id:'dinheiro',nome:'Dinheiro',tipo:'dinheiro'}],regras:{'sol nascente':'comer'}},
  conta('aluguel','Aluguel',1450,5),conta('escola','Transporte da escola',260,8,{cat:'escola'}),conta('internet','Internet',99.9,10),conta('agua','Água',94.1,15),conta('luz','Luz',182.4,20),conta('fatura','Fatura do Cartão Ipê',1123.7,12,{tipo:'fatura',forma:'ipe'}),
  {id:'d2',t:'divida',nome:'Empréstimo do banco',saldo:c(5200),juros:3,parcela:37403,dia:7,pagos:{}},...lanc]);

/* ---------- o caso da aula ---------- */
ig([EXT.itens.length,EXT.saldoIni,EXT.saldoFim,EXT.bate],[16,84210,332477,true],'o leitor lê o extrato de treino');
const a=moreira(),r=K.chega(a.d,arq(EXT));
ig([r.combinadas,r.perguntas,r.novas,r.internas,r.ja],[8,4,2,2,0],'8 combinam, 4 perguntas, 2 novas e 2 só trocaram de lugar');
ig(r.movs.filter(x=>x.estado==='combinado').map(x=>x.liga[0]),['renda:e1@2027-01','d2@2027-01','escola@2027-01','treino1','renda:e2@2027-01','fatura@2027-01','treino2','agua@2027-01'],'quem combinou com quem');
ig(r.movs.filter(x=>x.estado==='pergunta').map(x=>[x.motivo,x.opcoes]),[['este',['aluguel@2027-01']],['valor',['internet@2027-01']],['valor',['treino3']],['estorno',['treino1']]],'as quatro perguntas');
ig(r.movs.filter(x=>x.motivo==='valor').map(x=>x.dif),[500,-360],'quanto o valor mudou');
ig(r.movs.filter(x=>x.estado==='nova').map(x=>[x.desc,x.cat]),[['PIX PADARIA SOL NASCENTE','comer'],['TARIFA PACOTE SERVICOS','juros']],'as duas novas, com a categoria sugerida');
ig(r.movs.filter(x=>x.estado==='interna').map(x=>x.motivo),['guardar','saque'],'poupança e saque');
ig([r.x.entra,r.x.sai,r.x.bate,r.x.ini,r.x.fim,r.x.n],[657150,408883,true,'2027-01-05','2027-01-20',16],'entradas, saídas e período');
ig([a.d.movs.length,a.d.extratos.length],[0,0],'olhar o arquivo não guarda nada');
const antesDeTudo=a.foto();a.traz(EXT);
{const d=a.d,p=(id,i='contas')=>d[i].find(x=>x.id===id).pagos['2027-01'],R=C.resumo(d,'2027-01','2027-01-21');
  ig([p('agua'),p('escola')?.valor,p('fatura')?.valor,p('internet'),p('aluguel'),p('d2','dividas')?.valor],[{data:'2027-01-15',valor:9410},26000,112370,undefined,undefined,37403],'o que combinou é carimbado; o que tem dúvida, não');
  ig(d.dividas[0].saldo,c(5200)-(37403-15600),'a parcela baixa o saldo da dívida, já sem os juros');
  ig(d.lanc.filter(l=>l.tipo==='entrada').map(l=>[l.desc,l.valor,l.cat]),[['Salário da Ana',420000,'salario'],['Trabalho do Davi',235000,'salario']],'a renda que chegou vira entrada, com categoria');
  ig([R.recebido,R.entra,R.guardado,R.receitas],[655000,655000,20000,{salario:655000}],'o mês: 6.550,00 de renda e 200,00 guardados');
  const f=a.folha();ig([f.combinadas,f.perguntas,f.novas,f.internas,f.pendentes,f.bate,f.fechado],[8,4,2,2,6,true,false],'depois de guardar: seis linhas esperam, e o período não fecha');
  ig(K.naoApareceu(d,d.extratos[0]).map(l=>l.desc),['Feira da praça'],'a feira não apareceu no banco')}
// as quatro respostas
a.resp('IMOBILIARIA',{liga:'aluguel@2027-01'});ig([a.d.contas.find(x=>x.id==='aluguel').pagos['2027-01'].valor,a.d.cfg.liga],[145000,{'imobiliaria cedro':'aluguel'}],'é o aluguel: carimba e aprende o nome da imobiliária');
a.resp('INTERNET',{liga:'internet@2027-01'});ig(a.d.contas.find(x=>x.id==='internet').pagos['2027-01'],{data:'2027-01-10',valor:10490},'internet: a pessoa escolheu o valor do banco');
ig(a.d.contas.find(x=>x.id==='internet').valor,9990,'o valor que a conta costuma ter não muda');
a.resp('FARMACIA',{liga:'treino3'});ig(a.d.lanc.find(x=>x.id==='treino3').valor,6480,'farmácia: 68,40 digitado trocado vira 64,80');certo(K.trocou(6480,6840)&&!K.trocou(6480,6490)&&!K.trocou(5,5),'reconhece algarismos trocados');
a.resp('ESTORNO',{compra:'treino1'});{const e=a.d.lanc.find(x=>x.estorno);ig([e.valor,e.cat,e.tipo,C.resumo(a.d,'2027-01','2027-01-21').cats.mercado],[-2150,'mercado','gasto',c(187.4+62-21.5)],'o estorno desconta do envelope do mercado')}
// as duas novas
a.resp('SOL NASCENTE',{cat:'comer'},1);a.resp('TARIFA',{cat:'juros'});
ig([a.linha('TARIFA').estado,a.d.lanc.find(l=>l.cat==='juros').desc,a.d.lanc.filter(l=>l.cat==='comer').map(l=>[l.data,l.valor,l.forma])],['combinado','Tarifa Pacote Servicos',[['2027-01-13',2350,'pix'],['2027-01-14',2350,'pix']]],'as novas entram como gasto, com a forma de pagamento');
{const f=a.folha(),s=K.situacao(a.d)[0],R=C.resumo(a.d,'2027-01','2027-01-21');ig([f.pendentes,f.fechado,s.ate,s.pendentes,s.nome],[0,true,'2027-01-20',0,'Banco Jequitibá'],'tudo respondido e a soma bate: conferido até 20/01');
  ig([R.gasto,R.cats],[c(187.4+62-21.5+23.5+23.5+64.8+32.9),{mercado:22790,comer:4700,saude:6480,juros:3290}],'gastos do mês depois de conferir');
  // o que saiu do banco, em partes
  const S=g=>f.linhas.filter(g).reduce((t,m)=>t+m.valor,0);ig([S(m=>['conta','divida'].includes(m.motivo)),S(m=>m.motivo==='fatura'),S(m=>m.estado==='interna'),S(m=>m.sentido==='saida'&&['lanc','nova'].includes(m.motivo))],[c(2283.03),c(1123.7),c(350),c(332.1)],'contas e dívida 2.283,03, fatura 1.123,70, trocou de lugar 350,00, gastos 332,10')}
ig(K.prova({...a.d.extratos[0],saldoFim:332478}),false,'um centavo de diferença não fecha');
{const s={...a.d.extratos[0]},b=new Casa([...a.i.values()]);delete s.saldoFim;b.poe([s]);ig([K.prova(b.d.extratos[0]),b.folha().fechado],[null,false],'sem o saldo final, não fecha');b.poe([{...s,saldoFim:332477}]);ig(b.folha().fechado,true,'a pessoa escreve o saldo que falta, e fecha')}

/* ---------- desfazer e reabrir ---------- */
{const b=new Casa([...a.i.values()]),d0=b.foto();
  for(const m of b.q.movs.slice())b.poe(K.solta(b.d,b.q.porId.get(m.id)).lista);
  const f=b.foto();delete f.cfg;const z={...antesDeTudo};delete z.cfg;ig(f,z,'soltar todas as linhas devolve tudo como estava antes do extrato');
  ig(b.folha().pendentes,16,'e as 16 linhas voltam a esperar resposta');certo(JSON.stringify(d0)!==JSON.stringify(f),'soltar mudou alguma coisa')}
{const b=new Casa([...a.i.values()]);b.poe([{...b.i.get('treino1'),apagado:true}]);ig([b.folha().pendentes,b.linha('COMPRA DEBITO MERCADO').estado,b.folha().fechado],[1,'nova',false],'apagou o mercado: só aquela linha reabre');
  b.poe([a.i.get('treino1')]);ig(b.folha().fechado,true,'trouxe de volta: fecha de novo');
  b.poe([{...b.i.get('treino1'),valor:c(190)}]);ig([b.linha('COMPRA DEBITO MERCADO').motivo,b.linha('COMPRA DEBITO MERCADO').dif,b.folha().pendentes],['valor',-260,1],'mudou o valor de um conferido: pergunta qual vale');
  b.resp('COMPRA DEBITO MERCADO',{liga:'treino1',meu:true});ig([b.d.lanc.find(x=>x.id==='treino1').valor,b.folha().fechado,b.linha('COMPRA DEBITO MERCADO').aceito],[19000,true,19000],'fica o meu: o valor anotado continua, e a linha está respondida');
  b.poe([C.descarimba(b.i.get('agua'),'2027-01')]);ig([b.linha('AGUA').motivo,b.linha('AGUA').opcoes],['este',['agua@2027-01']],'tirou o carimbo da água: a linha pergunta de novo');
  const e=b.d.lanc.find(l=>l.cat==='juros');b.poe([{...e,apagado:true}]);ig(b.linha('TARIFA').estado,'nova','apagou o lançamento que a linha criou: volta a ser linha nova');b.resp('TARIFA',{cat:'outros'});ig(b.d.lanc.filter(l=>l.id===e.id).map(l=>l.cat),['outros'],'e pode ser guardada de novo, sem dobrar');
  b.poe([{...b.d.lanc.find(l=>l.cat==='comer'&&l.data.endsWith('14')),desc:'Pão',cat:'mercado'}]);ig(b.linha('SOL NASCENTE',1).estado,'combinado','trocar nome e categoria não reabre')}

/* ---------- o mesmo arquivo, outro aparelho e períodos que se cruzam ---------- */
const ids=r.movs.map(x=>x.id);ig(new Set(ids).size,16,'16 códigos diferentes');ig(K.chega(moreira([]).d,arq(L.extrato(T.linhas,{hoje:'2027-02-10'}))).movs.map(x=>x.id),ids,'outro aparelho, em outro dia, gera os mesmos códigos');
{const z=K.chega(a.d,arq(EXT));ig([z.ja,z.novas,z.combinadas,z.perguntas,z.mesmo],[16,0,0,0,true],'o mesmo arquivo de novo não traz nada');const n=a.i.size;const b=new Casa([...a.i.values()]),x0=JSON.stringify(b.foto());b.traz(EXT);ig([b.i.size,JSON.stringify(b.foto())===x0,b.folha().fechado],[n,true,true],'guardar de novo não dobra nem reabre')}
const mais=(itens,ini,fim)=>({...EXT,itens,saldoIni:ini,saldoFim:fim}),dia=(x,d)=>({tipo:'gasto',data:'2027-01-'+d,valor:1000,desc:x});
{const b=moreira();b.traz(mais(EXT.itens.filter(x=>x.data<='2027-01-15'),84210,null));const l2=[...EXT.itens.filter(x=>x.data>='2027-01-10'),dia('PIX FEIRA LIVRE','31')],s=b.traz(mais(l2,null,null));
  ig([s.ja,s.repetidas,b.d.movs.length,b.d.extratos.length,s.dentro.length],[7,0,17,2,0],'de 1 a 15 e de 10 a 31: as linhas do meio não dobram');
  const u=b.traz(mais([...EXT.itens,dia('PIX FEIRA LIVRE','31')],84210,331477));ig([u.ja,u.dentro.length,b.d.extratos.length,b.d.movs.length,K.linhas(b.d,b.d.extratos[0]).length],[17,2,1,17,17],'o mês inteiro engloba os dois pedaços')}
// o mesmo período em outro formato: nomes e códigos diferentes, mesmo dia, valor e sentido
{const o=EXT.itens.map((x,i)=>({...x,desc:x.desc.slice(0,14),ref:'ofx:012345:'+i})),z=K.chega(a.d,arq({...EXT,itens:o}));ig([z.ja,z.repetidas,z.movs.length],[0,16,0],'PDF e depois OFX: as 16 linhas são repetidas e ficam de fora');
  ig(K.chega(a.d,arq({...EXT,itens:o},{repete:true})).movs.length,16,'a pessoa pode trazer mesmo assim');ig(K.chega(a.d,arq({...EXT,itens:o},{nome:'Conta da Ana'})).repetidas,16,'mesmo com outro nome de conta, avisa');
  ig(K.chega(a.d,arq({...EXT,itens:o.slice(0,3).map(x=>({...x,valor:x.valor+1}))})).repetidas,0,'valores diferentes não são repetidos');
  const meio=[...o.slice(8),{...dia('PIX FEIRA LIVRE','31'),ref:'ofx:012345:99'}],w=K.chega(a.d,arq({...EXT,itens:meio}));ig([w.repetidas,w.movs.length],[8,1],'só um pedaço repetido: o resto entra')}
// banco que recomeça a contagem dos códigos em cada arquivo
{const b=new Casa([{id:'cfg',t:'cfg'}]),f=(d,v)=>({itens:[{tipo:'gasto',data:d,valor:v,desc:'PIX LOJA',ref:'ofx:012345:0001'}],saldoIni:null,saldoFim:null});b.traz(f('2027-01-05',500));b.traz(f('2027-02-05',700));ig(b.d.movs.length,2,'código repetido pelo banco em outro mês não esconde a linha')}
// dois aparelhos: cada um responde uma parte, e a ordem em que se juntam não muda o resultado
{const base=moreira();base.traz(EXT);const x=new Casa([...base.i.values()]),y=new Casa([...base.i.values()]);x.resp('IMOBILIARIA',{liga:'aluguel@2027-01'});x.resp('TARIFA',{cat:'juros'});y.resp('FARMACIA',{liga:'treino3'});y.resp('TARIFA',{cat:'outros'});
  const junta=(p,q)=>{const m=new Casa([]);for(const z of[...p.i.values(),...q.i.values()]){const v=m.i.get(z.id);if(!v||z.mudado>v.mudado)m.i.set(z.id,z)}return m},xy=junta(x,y),yx=junta(y,x),o=m=>JSON.stringify([...m.i.values()].sort((p,q)=>p.id<q.id?-1:1));
  ig(o(xy)===o(yx),true,'juntar de um lado ou do outro dá o mesmo');ig([xy.folha().pendentes,xy.d.lanc.filter(l=>l.id.startsWith('l')&&l.desc.includes('Tarifa')).map(l=>l.cat)],[3,['outros']],'a tarifa respondida nos dois vira um lançamento só')}

/* ---------- cafés, candidatos, várias contas e anotação tardia ---------- */
const g=(oque,desc,valor,data,x)=>({id:x?.id||desc+valor+data,oque,desc,valor:c(valor),data:'2027-01-'+data,forma:'',sentido:'saida',cat:'',...x}),um=(desc,valor,data,x)=>({tipo:'gasto',data:'2027-01-'+data,valor:c(valor),desc,...x});
{const cafe=n=>Array.from({length:n},()=>um('PIX CAFE DA ESQUINA',7,'11')),k=(n,x)=>g('lanc','Café da esquina',7,'11',{id:'k'+n,forma:'pix',...x});
  let z=K.concilia({itens:cafe(2),anotado:[k(1),k(2)]});ig([z.combinadas,z.perguntas,new Set(z.movs.map(x=>x.id)).size],[2,0,2],'dois cafés iguais continuam dois');z=K.concilia({itens:cafe(2),anotado:[k(1)]});ig([z.combinadas,z.novas],[1,1],'um anotado explica uma linha só');
  z=K.concilia({itens:[um('PIX MERCADO',50,'11')],anotado:[g('lanc','Mercado do Bairro',50,'11',{forma:'pix'}),g('lanc','Mercado Central',50,'11',{forma:'pix'})]});ig([z.perguntas,z.movs[0].motivo,z.movs[0].opcoes.length],[1,'qual',2],'dois candidatos viram pergunta');
  ig(K.concilia({itens:[{...um('PIX RECEBIDO LUZ',50,'11'),tipo:'entrada'}],anotado:[g('conta','Luz',50,'11')]}).novas,1,'entrada nunca paga conta')}
{const q=(data,desc,x)=>{const m=K.concilia({itens:[um(desc,40,'11')],anotado:[g('lanc','Oficina do Beto',40,data,x)]}).movs[0];return[m.estado,m.motivo]};
  ig([q('12','OFICINA DO BETO'),q('13','OFICINA DO BETO'),q('11','PIX JOANA',{forma:'pix'}),q('11','JOANA'),q('12','JOANA'),q('15','OFICINA DO BETO'),q('11','COMPRA DEBITO OFICINA DO BETO',{forma:'dinheiro',outra:true}),q('11','PIX RESTAURANTE SOL',{desc:'Almoço',cat:'comer',forma:'pix'})],
    [['combinado','lanc'],['pergunta','este'],['pergunta','este'],['pergunta','este'],['nova',''],['nova',''],['pergunta','este'],['combinado','lanc']],'a fronteira dos pontos');
  const p=(data,desc)=>K.concilia({itens:[um(desc,40,'11')],anotado:[g('conta','Condomínio',40,data,{id:'x@2027-01',forma:'conta'})]}).movs[0];ig([p('05','BOLETO CONDOMINIO').estado,p('05','PIX CONDOMINIO').estado,p('27','BOLETO CONDOMINIO').estado],['combinado','pergunta','nova'],'conta paga antes do vencimento')}
{const b=new Casa([{id:'cfg',t:'cfg'},conta('t1','Luz',100,10),conta('t2','Gás',50,10),conta('t3','Escola',30,10)]);b.traz({itens:[um('PAGTO LOTE',180,'10')],saldoIni:null,saldoFim:null});const v=['t1','t2','t3'].map(x=>x+'@2027-01');
  ig(K.contasAbertas(b.d,b.linha('LOTE')).filter(x=>x.id.endsWith('2027-01')).map(x=>x.id).sort(),v,'as contas em aberto perto do dia');ig(b.resp('LOTE',{varias:v.slice(0,2)}).falta,3000,'150 não explicam 180: diz quanto falta');ig(b.linha('LOTE').estado,'nova','e não muda nada');b.resp('LOTE',{varias:v});ig([b.linha('LOTE').estado,b.d.contas.map(x=>x.pagos['2027-01'].valor)],['combinado',[10000,5000,3000]],'três contas em um pagamento só');
  b.poe(K.solta(b.d,b.linha('LOTE')).lista);ig(b.d.contas.map(x=>Object.keys(x.pagos).length),[0,0,0],'desfazer tira os três carimbos')}
{const b=new Casa([{id:'cfg',t:'cfg',formas:[{id:'pix',tipo:'pix'}]}]);b.traz({itens:[um('PIX BANCA DO ZE',18,'12')],saldoIni:null,saldoFim:null});ig(b.linha('BANCA').estado,'nova','ninguém anotou');b.poe([{id:'tarde',t:'lanc',tipo:'gasto',data:'2027-01-12',valor:1800,desc:'Banca',cat:'lazer',forma:'pix'}]);
  ig([b.linha('BANCA').estado,b.linha('BANCA').opcoes],['pergunta',['tarde']],'anotou depois: a linha acha o par e pergunta, sem decidir sozinha');b.resp('BANCA',{nao:true});ig([b.linha('BANCA').estado,b.linha('BANCA').nega],['nova',['tarde']],'não é: não pergunta de novo pelo mesmo');b.resp('BANCA',{cat:'lazer'});ig(b.d.lanc.length,2,'e entra como gasto novo')}
// duas linhas e um anotado: a primeira não era, então a segunda pergunta
{const b=new Casa([{id:'cfg',t:'cfg'},{id:'w',t:'lanc',tipo:'gasto',data:'2027-01-12',valor:3000,desc:'Tereza',cat:'outros',forma:'pix'}]);b.traz({itens:[um('PIX JOANA',30,'12'),um('PIX CARLA',30,'12')],saldoIni:null,saldoFim:null});ig([b.linha('JOANA').estado,b.linha('CARLA').estado],['pergunta','nova'],'um candidato por vez');b.resp('JOANA',{nao:true});ig(b.linha('CARLA').estado,'pergunta','quem foi recusado volta a ser candidato da outra linha')}

/* ---------- a fatura do cartão ---------- */
ig([FAT.itens.length,FAT.total,FAT.bate],[9,79570,true],'o leitor lê a fatura de treino');
{const b=moreira(T.anotadoNoCartao),f=b.traz(FAT);ig([f.combinadas,f.perguntas,f.novas,f.internas,f.x.sai,f.x.entra,f.x.bate,f.x.vence],[3,0,5,1,79570,0,true,'2027-02-05'],'oito compras somam 795,70, e o pagamento da fatura anterior não entra na soma');
  ig(b.linha('GELADEIRA').liga,['treino6'],'a parcela 3 de 10 combina com a parcela 3 de 10');ig([b.linha('PAGAMENTO').estado,b.linha('PAGAMENTO').motivo,b.linha('PAGAMENTO').criou],['interna','pagou',undefined],'pagar a fatura não é gasto nem renda');
  ig(C.resumo(b.d,'2027-01','2027-01-21').gasto,c(212.45+189.9+68.3),'antes de classificar, só o que já estava anotado');for(const[n,k]of[['POSTO','transporte'],['SOFA','lazer'],['DROGARIA','saude'],['PAPELARIA','escola'],['PET SHOP','bichos']]){ig(b.linha(n).cat,k,'sugestão para '+n);b.resp(n,{cat:k})}
  ig([C.resumo(b.d,'2027-01','2027-01-21').gasto,b.folha().fechado,K.situacao(b.d)[0].ate,b.d.lanc.filter(l=>l.origem==='fatura').every(l=>l.forma==='ipe')],[79570,true,'2027-02-05',true],'o mês soma 795,70 no cartão, uma vez só');
  // no extrato do banco, o pagamento dessa fatura só carimba a conta
  const antes=C.resumo(b.d,'2027-01','2027-01-21').gasto;b.traz({itens:[um('PAGAMENTO FATURA CARTAO IPE',1123.7,'12')],saldoIni:null,saldoFim:null});ig([C.resumo(b.d,'2027-01','2027-01-21').gasto===antes,b.d.contas.find(x=>x.id==='fatura').pagos['2027-01'].valor],[true,112370],'pagar a fatura pelo banco não conta as compras de novo')}
{const b=moreira([]),it=[um('LOJA AZUL',100,'08'),{...um('CREDITO LOJA AZUL',30,'15'),tipo:'entrada'},um('FOGAO CASA CLARA',120,'09',{parc:{n:1,de:10}})];b.poe([{id:'fog',t:'lanc',tipo:'gasto',data:'2027-01-09',valor:c(1200),desc:'Fogão',cat:'casa',forma:'ipe'},{id:'az',t:'lanc',tipo:'gasto',data:'2027-01-08',valor:10000,desc:'Loja azul',cat:'pessoal',forma:'debito'}]);
  b.traz({doc:'fatura',itens:it,total:19000,vence:'2027-02-05'});ig([b.linha('FOGAO').motivo,b.linha('LOJA AZUL').motivo,b.linha('CREDITO').motivo,b.linha('CREDITO').opcoes],['parcela','este','estorno',['az']],'fatura: compra anotada inteira, compra anotada no débito e estorno viram pergunta');
  b.resp('FOGAO',{liga:'fog'});const f=b.d.lanc.find(x=>x.id==='fog');ig([f.valor,f.parc,C.futuro(b.d,'2027-02',2).map(x=>x.parceladas)],[12000,{n:1,de:10,g:'fog'},[12000,12000]],'a compra inteira vira a primeira de dez parcelas');
  b.resp('LOJA AZUL',{liga:'az'});ig(b.d.lanc.find(x=>x.id==='az').forma,'ipe','foi no cartão, e não no débito: troca a forma');b.resp('CREDITO',{compra:'az'});ig([b.folha().fechado,C.resumo(b.d,'2027-01','2027-01-21').cats.pessoal],[true,7000],'estorno na fatura desconta da categoria, e a soma fecha')}
{const b=moreira([]);b.traz({itens:[um('PAGAMENTO FATURA CARTAO OUTRO BANCO',500,'20')],saldoIni:null,saldoFim:null});ig([b.linha('OUTRO').estado,b.linha('OUTRO').cat,b.linha('OUTRO').motivo],['nova','fora','fatura'],'fatura que não está nas contas: avisa e sugere não contar');b.resp('OUTRO',{cat:'fora'});ig([b.linha('OUTRO').estado,b.d.lanc.length],['interna',0],'e não cria gasto')}

/* ---------- o que não apareceu, entrada sem par e apagar ---------- */
{const b=new Casa([...a.i.values()]),x=()=>b.d.extratos[0],f=()=>b.d.lanc.find(l=>l.id==='treino4');b.poe(K.falta(b.d,x(),f(),{depois:true}).lista);ig(K.naoApareceu(b.d,x()).length,0,'ainda vai aparecer: sai da lista');
  b.traz({itens:[um('PIX LOJA',10,'28')],saldoIni:332477,saldoFim:331477});ig([K.naoApareceu(b.d,b.d.extratos[1]).map(l=>l.id),K.situacao(b.d)[0].falta],[['treino4'],null],'e volta no extrato seguinte. O saldo que continua mostra que não falta período');
  b.poe(K.falta(b.d,x(),f(),{forma:'dinheiro'}).lista);ig([f().forma,K.naoApareceu(b.d,b.d.extratos[1]).length],['dinheiro',0],'foi em dinheiro: troca a forma');
  b.traz({itens:[um('PIX LOJA',10,'31',{data:'2027-03-02'})],saldoIni:5,saldoFim:null});ig(K.situacao(b.d)[0].falta,['2027-01-29','2027-03-01'],'mostra o período que falta no meio')}
{const b=moreira([]);b.traz({itens:[{...um('PIX RECEBIDO MARIA',80,'12'),tipo:'entrada'},{...um('ESTORNO LOJA VERDE',25,'13'),tipo:'entrada'},{...um('RENDIMENTO POUPANCA',3.2,'14'),tipo:'entrada'}],saldoIni:null,saldoFim:null});
  ig([b.linha('MARIA').cat,b.linha('RENDIMENTO').cat,b.linha('VERDE').motivo,b.linha('VERDE').opcoes],['receita','rendimento','estorno',[]],'de onde vem o dinheiro que entra');b.resp('MARIA',{cat:'venda',ensina:true});ig([b.d.lanc.map(l=>[l.tipo,l.cat]),b.d.cfg.regrasE],[[['entrada','venda']],{'maria':'venda'}],'aprende quem paga');
  b.resp('VERDE',{cat:'-pessoal'});ig([b.linha('VERDE').estado,C.resumo(b.d,'2027-01','2027-01-21').cats.pessoal],['estorno',-2500],'estorno sem a compra anotada desconta da categoria escolhida');
  b.resp('RENDIMENTO',{cat:'fora'});ig(b.linha('RENDIMENTO').estado,'interna','entrada que não é renda');ig(C.receita('PIX MARIA',b.d.cfg.regrasE),'venda','a regra vale na próxima vez')}
{const b=new Casa([...a.i.values()]),x=b.d.extratos[0];b.poe(K.apaga(b.d,x,true).lista);const f=b.foto(),z={...antesDeTudo};delete f.cfg;delete z.cfg;ig([f,b.d.movs.length,b.d.extratos.length],[z,0,0],'apagar o extrato com o que ele criou devolve tudo como era');
  const k=new Casa([...a.i.values()]);k.poe(K.apaga(k.d,k.d.extratos[0],false).lista);ig([k.d.movs.length,C.resumo(k.d,'2027-01','2027-01-21').gasto===C.resumo(a.d,'2027-01','2027-01-21').gasto],[0,true],'apagar só o extrato mantém os lançamentos');
  b.traz(EXT);ig([b.d.movs.length,b.folha().perguntas,b.linha('IMOBILIARIA').estado],[16,3,'combinado'],'trazer de novo depois de apagar funciona, e a imobiliária já é conhecida')}

/* ---------- a linha limpa, o que é troca de lugar e as contas com estorno ---------- */
ig(['PIX ENVIADO MARIA EXEMPLO 111.222.333-44 AG 0123 CC 98765-0','TED 12.345.678/0001-90 LOJA AZUL','PAGTO CONTA AGUA','PIX RECEBIDO JOAO CPF ***.222.333-**','TRANSF CC 0123456-7 POUPANCA','COMPRA 99 TAXI'].map(C.limpa),['PIX ENVIADO MARIA EXEMPLO','TED LOJA AZUL','PAGTO CONTA AGUA','PIX RECEBIDO JOAO','TRANSF POUPANCA','COMPRA 99 TAXI'],'sem CPF, CNPJ, agência nem conta');
ig(['COMPRA DEBITO MERCADO DO BAIRRO','PIX ENVIADO MARIA','PAGTO AGUA','PIX','Transferência recebida João','COMPRA CARTAO - LOJA X'].map(K.semOperacao),['Mercado do Bairro','Maria','Agua','Pix','João','Loja X'],'o nome sem a operação, em letra normal');
{const i=(desc,sentido='saida',t='banco')=>K.interna({desc,sentido},t);ig([i('APLICACAO AUTOMATICA'),i('RESGATE AUT MAIS','entrada'),i('APLICACAO CDB'),i('RESGATE CDB','entrada'),i('RENDIMENTO POUPANCA','entrada'),i('TRANSF MESMA TITULARIDADE'),i('SAQUE'),i('TARIFA SAQUE'),i('PIX LOJA RESERVA'),i('PAGAMENTO RECEBIDO','entrada','cartao'),i('SAQUE FGTS','entrada')],['nossa','nossa','guardar','volta','','nossa','saque','','','pagou',''],'o que só troca de lugar')}
ig(['SALARIO MENSAL','RENDIMENTO POUPANCA','PIX RECEBIDO JOAO','INSS BENEFICIO','Trabalho do Davi','TRABALHO EXTRA SABADO','PIX 13 MARIA'].map(x=>C.receita(x)),['salario','rendimento','receita','beneficio','salario','extra','receita'],'categorias de entrada');
ig([C.nomeCat('venda'),C.nomeCat('mercado'),C.nomeCat('nada'),C.RECEITAS.length,C.CATS.filter(x=>!x.parte).map(x=>x.id)],['Venda','Mercado','Outros',7,['outros']],'nomes das categorias, e cada gasto com a sua parte no 50/30/20');
{const b=C.carimba({t:'divida',saldo:10000,juros:10,parcela:10900,pagos:{}},'2027-01',{data:'2027-01-05',valor:11000});ig([b.saldo,b.quitada,C.descarimba(b,'2027-01')],[0,'2027-01',{t:'divida',saldo:10000,juros:10,parcela:10900,pagos:{}}],'carimbar e descarimbar uma dívida que acabou')}
/* ---------- muitas linhas ---------- */
{let s=5;const al=n=>(s=(s*48271)%2147483647)%n,it=Array.from({length:600},()=>({tipo:al(9)?'gasto':'entrada',data:`2027-01-${String(1+al(28)).padStart(2,'0')}`,valor:100+al(9000),desc:'PIX LOJA '+['AZUL','VERDE','NORTE','SUL'][al(4)]})),b=new Casa([{id:'cfg',t:'cfg',formas:[{id:'pix',tipo:'pix'}]},...it.slice(0,300).map((x,i)=>({id:'n'+i,t:'lanc',tipo:x.tipo,desc:x.desc.slice(4),valor:x.valor,data:x.data,forma:x.tipo==='gasto'?'pix':'',cat:'outros'}))]);
  const t=Date.now(),q=b.traz({itens:it,saldoIni:null,saldoFim:null});ig(q.combinadas+q.perguntas+q.novas+q.internas,600,'600 linhas, todas com resposta');const u=b.d.movs.filter(x=>x.estado==='combinado').flatMap(x=>x.liga);ig(new Set(u).size,u.length,'nenhum anotado explica duas linhas');const f=b.folha();ig(f.combinadas+f.pendentes,600,'nenhuma linha se perde');certo(Date.now()-t<4000,'rápido: '+(Date.now()-t)+' ms')}

console.log(`Conciliação do extrato: ${ok} conferências certas, ${ruim.length} erradas.`);ruim.slice(0,40).forEach(x=>console.log('  '+x.slice(0,900)));
if(require.main===module)process.exit(ruim.length?1:0);
// o caso de treino em números, para casa.teste.js comparar com a tabela da aula
module.exports={ok:()=>ok,ruim,treino:{linhas:T.linhas,anotado:T.anotado,n:EXT.itens.length,ini:EXT.saldoIni,fim:EXT.saldoFim,quantos:[r.combinadas,r.perguntas,r.novas,r.internas]}};
