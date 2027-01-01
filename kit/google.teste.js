// Prova o motor da conta Google com um Google de mentira: node google.teste.js
const path=require('path'),O=path.join(__dirname,'../orcamento/');globalThis.GUARDA=require(O+'guarda.js');globalThis.location={origin:'https://rodolfolmia.github.io'};
let ok=0;const er=[],ig=(a,b,q)=>JSON.stringify(a)===JSON.stringify(b)?ok++:er.push(`ERRADO: ${q}\n  veio ${JSON.stringify(a)}\n  era  ${JSON.stringify(b)}`),falha=async(f,c,q)=>{try{await f();er.push('ERRADO: devia falhar: '+q)}catch(e){ig(e.codigo,c,q)}};
const F=require('./google-de-mentira.js'),D0=Date.parse('2027-01-05T12:00:00Z');
// cada aparelho tem o seu motor, os seus dados e a lista do que falta mandar
const aparelho=(g,email)=>{delete require.cache[require.resolve(O+'google.js')];const c=require(O+'google.js');c.ajusta({cliente:'x.apps.googleusercontent.com',pausa:1});const a={c,email,m:new Map(),sujos:new Set(),onde:{},
  entra:o=>{globalThis.google=g.navegador(email);return c.entra(o)},
  anota:(id,desc,valor,quando=0,mais={})=>{a.m.set(id,{id,t:'lanc',desc,valor,mudado:Math.max(D0+quando,(a.m.get(id)?.mudado||0)+1),...mais});a.sujos.add(id)},
  atualiza:async()=>{const r=await c.volta(a.id,a.onde,[...a.m.values()],a.sujos);for(const x of r.grava)a.m.set(x.id,x);a.onde=r.onde;for(const i of await r.envia())a.sujos.delete(i);for(const x of r.grava)a.sujos.delete(x.id);return r},
  tudo:()=>[...a.m.values()].map(x=>`${x.id}:${x.apagado?'apagado':x.desc}`).sort()};return a};
(async()=>{const g=F();globalThis.fetch=g.fetch;const ana=aparelho(g,'ana@exemplo.com'),davi=aparelho(g,'davi@exemplo.com'),estranho=aparelho(g,'outro@exemplo.com');
// quem não entrou não fala com o Google
await falha(()=>ana.c.quem(),'VENCEU','sem entrar não há conversa');ig(g.chamadas.length,0,'nenhuma chamada antes de entrar');
g.recusa=true;await falha(()=>ana.entra(),'RECUSOU','a pessoa recusou a permissão');g.recusa=false;g.fecha=true;await falha(()=>ana.entra(),'FECHOU','a pessoa fechou a janela');g.fecha=false;ig(ana.c.vale(),false,'depois de recusar, continua fora');ig(g.chamadas.length,0,'recusar não chama nada');
ig(await ana.entra(),3600,'entrou e sabe por quanto tempo vale');ig((await ana.c.quem()).email,'ana@exemplo.com','sabe qual conta entrou');ig(await ana.c.acha(),[],'nenhuma planilha ainda');
// primeira planilha
const p=await ana.c.cria();ana.id=p.id;ig((await ana.c.acha()).map(x=>x.id),[p.id],'acha a planilha que criou');const a=g.A.get(p.id);ig(Object.keys(a.abas),['Leia primeiro','Mês a mês','Dados'],'três abas');ig(a.abas.Dados[0],ana.c.COLUNAS,'cabeçalho');ig(a.abas['Leia primeiro'].length,5,'o aviso de leitura');
ana.anota('l1','Padaria do Zé',1850,0,{data:'2027-01-05',cat:'comer'});ana.anota('l2','=1+1',200,10);await ana.atualiza();ig(a.abas.Dados.length,3,'duas linhas novas');ig(a.abas.Dados[1].slice(0,7),['2027-01-05','Lançamento','Padaria do Zé',18.5,'comer','','l1'],'a linha que a pessoa entende');ig(a.abas.Dados[2][2],'=1+1','descrição com igual continua texto');ig(ana.sujos.size,0,'nada mais para mandar');
// outro aparelho da mesma pessoa
const pc=aparelho(g,'ana@exemplo.com');await pc.entra();pc.id=(await pc.c.acha())[0].id;ig((await pc.atualiza()).novos,2,'o navegador recebeu as duas');ig(pc.tudo(),ana.tudo(),'celular e navegador iguais');
// convite: só quem foi convidado, e só depois de escolher
await davi.entra();await estranho.entra();davi.id=estranho.id=p.id;await falha(()=>davi.c.situacao(p.id),'FORA','antes do convite, nada');const perm=await ana.c.convida(p.id,'davi@exemplo.com');await falha(()=>davi.c.situacao(p.id),'FORA','convidado, mas ainda não escolheu');
globalThis.google=g.navegador('davi@exemplo.com');ig(await davi.c.escolhe(p.id),p.id,'escolheu na janela do Google');ig((await davi.c.situacao(p.id)).ownedByMe,false,'a planilha é da Ana');ig((await davi.atualiza()).novos,2,'recebeu o que havia');
globalThis.google=g.navegador('outro@exemplo.com');await falha(()=>estranho.c.escolhe(p.id),'FECHOU','estranho com o link não acha o arquivo');await falha(()=>estranho.c.situacao(p.id),'FORA','e não abre nada');
// os dois no mesmo segundo: leem juntos e gravam juntos
ana.anota('l3','Feira',4200,2000);davi.anota('l4','Ônibus',500,2000);const[r1,r2]=await Promise.all([ana.c.volta(p.id,ana.onde,[...ana.m.values()],ana.sujos),davi.c.volta(p.id,davi.onde,[...davi.m.values()],davi.sujos)]);ana.onde=r1.onde;davi.onde=r2.onde;await Promise.all([r1.envia(),r2.envia()]);ana.sujos.clear();davi.sujos.clear();await ana.atualiza();await davi.atualiza();ig(ana.tudo().length,4,'as duas linhas ficaram');ig(ana.tudo(),davi.tudo(),'e os dois veem igual');
// o mesmo lançamento mudado pelos dois: vale a mudança mais nova, e a anterior continua no diário
ana.anota('l3','Feira da praça',4300,5000);davi.anota('l3','Feira e peixe',6100,6000);await ana.atualiza();await davi.atualiza();await ana.atualiza();ig([ana.m.get('l3').desc,davi.m.get('l3').desc],['Feira e peixe','Feira e peixe'],'a mais nova vale nos dois');ig((await ana.c.historico(p.id,'l3')).map(x=>x.desc),['Feira e peixe','Feira da praça','Feira'],'o histórico guarda as três');
// a mudança velha chega depois: não passa por cima
ana.anota('l4','Ônibus e metrô',900,6800);davi.anota('l4','Ônibus antigo',400,6500);await ana.atualiza();await davi.atualiza();await ana.atualiza();ig([ana.m.get('l4').desc,davi.m.get('l4').desc],['Ônibus e metrô','Ônibus e metrô'],'mudança velha não vence, nem em quem a fez');
// um apaga, o outro muda depois: volta
ana.anota('l1','Padaria do Zé',1850,7000,{apagado:true});davi.anota('l1','Padaria da praça',1850,8000);await ana.atualiza();await davi.atualiza();await ana.atualiza();ig(ana.m.get('l1').desc,'Padaria da praça','o lançamento voltou');
// empate no mesmo milésimo: os dois escolhem a mesma versão
ana.anota('l9','Sabão A',900,9000);davi.anota('l9','Sabão B',900,9000);await ana.atualiza();await davi.atualiza();await ana.atualiza();await davi.atualiza();ig(ana.m.get('l9').desc===davi.m.get('l9').desc,true,'empate resolvido igual nos dois');
// três dias sem internet, com quarenta lançamentos
g.fora=true;for(let i=0;i<40;i++)davi.anota('f'+i,'Gasto '+i,100+i,20000+i);await falha(()=>davi.atualiza(),'SEM_INTERNET','sem internet');ig(davi.sujos.size,40,'nada se perdeu');g.fora=false;ana.anota('l5','Luz',13000,21000);await ana.atualiza();await davi.atualiza();await davi.atualiza();await ana.atualiza();ig(ana.tudo(),davi.tudo(),'tudo entrou nos dois');ig(a.abas.Dados.filter(l=>l[6]==='f7').length,1,'sem dobrar');
// a entrada vence no meio do uso
g.expira();ana.anota('l6','Água',9000,30000);await falha(()=>ana.atualiza(),'VENCEU','a entrada venceu');ig([ana.sujos.size,ana.c.vale()],[1,false],'o lançamento espera');await ana.entra({de:'ana@exemplo.com',quieto:true});await ana.atualiza();ig(ana.sujos.size,0,'um toque resolveu');
// o Google pede calma e depois atende
g.falhas=[429,503,429];const antes=g.chamadas.length;await ana.c.quem();ig(g.chamadas.length-antes,4,'esperou e tentou de novo');g.falhas=[429,429,429,429,429];await falha(()=>ana.c.quem(),'MUITOS','depois de cinco, avisa');
// linha mexida à mão é ignorada, e aba remexida é lida inteira
await davi.entra();a.abas.Dados.push(['x','y','z']);a.abas.Dados.push(['','','','','','','m1','','{quebrado']);await ana.atualiza();ig(ana.m.has('m1'),false,'linha escrita à mão fica de fora');const novo=aparelho(g,'ana@exemplo.com');await novo.entra();novo.id=p.id;await novo.atualiza();ig(novo.tudo(),ana.tudo(),'aparelho novo recebe tudo');
a.abas.Dados.splice(1,2);davi.anota('l7','Gás',11000,40000);await davi.atualiza();await ana.atualiza();await novo.atualiza();ig([ana.m.has('l7'),novo.m.has('l7')],[true,true],'apagaram linhas do alto: ninguém perde o que é novo');
const cab=a.abas.Dados.shift();const outro=aparelho(g,'ana@exemplo.com');await outro.entra();outro.id=p.id;await falha(()=>outro.atualiza(),'MEXERAM','sem cabeçalho, para e avisa');a.abas.Dados.unshift(cab);
// parar de dividir, lixeira e volume
await falha(()=>davi.c.lixeira(p.id),'FORA','só quem é dono apaga a planilha');await ana.c.desconvida(p.id,perm);await falha(()=>davi.atualiza(),'FORA','quem saiu não recebe mais');ig(davi.m.size>40,true,'mas fica com o que já tinha');await ana.c.lixeira(p.id);ig((await ana.c.situacao(p.id)).trashed,true,'sabe que foi para a lixeira');await falha(()=>ana.atualiza(),'FORA','na lixeira, para de ler');ig(await ana.c.acha(),[],'e não oferece a da lixeira');
const q=await ana.c.cria();ana.id=q.id;ana.onde={};for(let i=0;i<1000;i++)ana.anota('v'+i,'Gasto '+i,i+1,50000+i);const c0=g.chamadas.length;await ana.atualiza();ig(g.chamadas.length-c0,5,'mil lançamentos em uma leitura e quatro envios');
ig(g.chamadas.some(x=>/anyone/.test(x)),false,'nunca abre para qualquer pessoa');const txt=require('fs').readFileSync(O+'google.js','utf8');ig(/auth\/(drive|spreadsheets)'|type:'anyone'|localStorage|console\./.test(txt),false,'uma permissão só, e a chave não é guardada');ig((txt.match(/googleapis\.com\/auth\//g)||[]).length,1,'só drive.file');
await ana.c.sai(true);await falha(()=>ana.c.quem(),'VENCEU','saiu de verdade');
})().catch(e=>er.push('PAROU: '+(e.codigo||e.stack)+' '+(e.detalhe||''))).then(()=>{if(er.length){console.log(er.join('\n'));process.exitCode=1}console.log(`Conta Google: ${ok} conferências certas, ${er.length} erradas.`)});
module.exports={ok:()=>ok,ruim:er};
