// RÉGUA 50/30/20: divide o mês em necessidades, desejos e futuro e diz qual é o próximo passo. Só faz conta, sempre em centavos.
// A aula "A régua 50/30/20", a ferramenta "A minha régua", as telas do aplicativo (divisao.js) e os testes (kit/regua.teste.js) usam este mesmo arquivo.
// Não mexe na tela, não guarda nada e não usa a internet.
(raiz=>{
'use strict';
const C=raiz.CONTAS||require('./contas.js'),PARTE=C.PARTE;
// PRESAS: categorias que não mudam de parte. Juro e reserva são sempre futuro, e "não conta como gasto" fica fora
const PRESAS=['juros','guardar','fora'],NOME={nec:'Necessidades',des:'Desejos',fut:'Futuro',escolher:'Falta escolher a parte',sem:'Sem dono'},TRES=['nec','des','fut'];
const PRONTAS=[[50,30,20],[60,20,20],[70,20,10]],nomeRegua=q=>q.join('/');
// reparte um total em pesos, sem perder nem criar centavo
function reparte(total,pesos){const s=pesos.reduce((a,b)=>a+b,0);if(!s)return pesos.map(()=>0);const x=pesos.map(p=>p/s*total),y=x.map(Math.floor);let f=Math.round(total-y.reduce((a,b)=>a+b,0));x.map((v,i)=>[v-y[i],i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,f).forEach(([,i])=>y[i]++);return y}
// a menor renda dos últimos seis meses: serve para quem ganha diferente a cada mês
const rendaSegura=meses=>{const l=meses.slice(-6).filter(v=>v>0);return l.length?Math.min(...l):0};
// a régua para começar, pela parte da renda que as necessidades levam. Acima de 75%, nenhuma: a conversa é sobre as contas grandes
const qual=pct=>pct<=55?PRONTAS[0]:pct<=65?PRONTAS[1]:pct<=75?PRONTAS[2]:null;
const vale=q=>Array.isArray(q)&&q.length===3&&q.every(n=>Number.isInteger(n)&&n>=0&&n<=100)&&q[0]+q[1]+q[2]===100;
// em que parte cai uma categoria: a escolha da família vence a de nascença. Sem parte, a pessoa escolhe
const parteDe=(cat,partes)=>PRESAS.includes(cat)?PARTE[cat]:TRES.includes((partes||{})[cat])?partes[cat]:PARTE[cat]||'escolher';
// a conta com data é necessidade, a não ser que a categoria dela seja outra coisa ou que a família mude só aquela conta
const parteDaConta=(c,partes)=>{if(TRES.includes(c.parte))return c.parte;const p=c.cat?parteDe(c.cat,partes):'nec';return TRES.includes(p)?p:'nec'};

// gastos: [{cat,valor}]. contas: [{nome,valor,cat,parte}]. parcelas e extra: dívidas. guardar: reserva. q: a régua que a família usa
function divide({renda,gastos=[],contas=[],parcelas=0,extra=0,guardar=0,partes={},q}){
  const t={nec:0,des:0,fut:parcelas+extra+guardar,escolher:0,sem:0};let juros=0;
  for(const g of gastos){const p=parteDe(g.cat,partes);if(p==='x')continue;t[p]+=g.valor;if(g.cat==='juros')juros+=g.valor}
  for(const c of contas)t[c.parte==='escolher'?'escolher':parteDaConta(c,partes)]+=c.valor;
  const usado=t.nec+t.des+t.fut+t.escolher;t.sem=Math.max(0,renda-usado);const passou=Math.max(0,usado-renda);
  const r={renda,...t,juros,passou,livreDepois:parcelas+extra,q:vale(q)?q:PRONTAS[0],alvo:null,pct:null,regua:null,alvoRegua:null,comecaPor:null,avisos:[]};if(!(renda>0))return{...r,comecaPor:'renda'};
  const k=['nec','des','fut','escolher','sem'],alvo=x=>{const y=reparte(renda,x);return{nec:y[0],des:y[1],fut:y[2]}};
  r.pct=Object.fromEntries(k.map(x=>[x,Math.round(t[x]/renda*1000)/10]));r.alvo=alvo(r.q);r.regua=qual(t.nec/renda*100);r.alvoRegua=r.regua&&alvo(r.regua);
  r.comecaPor=(t.sem+t.escolher)/renda>.2?'anotar':!r.regua?'contas':passou?'passou':'regua';
  if(t.fut>=r.alvo.fut)r.avisos.push('futuro em dia');if(t.nec>r.alvo.nec)r.avisos.push('necessidades acima');if(t.sem>0)r.avisos.push('sem dono');if(juros>0)r.avisos.push('juros');return r}

/* ---------- o mês do aplicativo ---------- */
// modo combinado: com limite em algum envelope, vale o que a família combinou, desde o dia 1º. gasto: sem limite nenhum, vale o que já saiu.
// foi: mês que já passou, com o que saiu de verdade. forma: força um dos três, para a tela em que a pessoa enche os envelopes. Quem decide o mês é contas.js: as somas daqui são as mesmas de "A conta do mês"
function doMes(dados,mes,h=C.hoje(),forma){
  const cfg=dados.cfg||{},partes=cfg.partes||{},lim=cfg.limites||{},r=C.resumo(dados,mes,h),modo=forma||(mes<h.slice(0,7)?'foi':r.somaLimites>0?'combinado':'gasto'),ficha=new Map((dados.contas||[]).map(c=>[c.id,c]));
  const itens=[],semLimite=[];
  for(const c of r.contas){if(c.naoSoma)continue;const saiu=c.pago?c.pago.valor:0;
    if(c.tipo==='divida'){itens.push({tipo:'divida',id:c.id,nome:c.nome,valor:c.valor,saiu,data:c.data,pago:!!c.pago,parte:'fut',presa:true});continue}
    // fatura sem as compras anotadas junta de tudo: só a família sabe em que parte ela fica
    const x=ficha.get(c.id)||{},p=TRES.includes(x.parte)?x.parte:c.tipo==='fatura'?'escolher':parteDaConta({cat:c.cat},partes);
    itens.push({tipo:'conta',id:c.id,nome:c.nome,cat:c.cat,valor:c.valor,saiu,data:c.data,pago:!!c.pago,parte:p,fatura:c.tipo==='fatura'})}
  for(const c of C.CATS){if(c.fora||c.plano)continue;const g=r.cats[c.id]||0,l=lim[c.id]||0;if(!g&&!(l&&modo==='combinado'))continue;
    const comb=modo==='combinado'&&c.id!=='juros',solto=comb&&!l;itens.push({tipo:'cat',id:c.id,nome:c.nome,valor:comb?l:g,saiu:g,parte:parteDe(c.id,partes),presa:PRESAS.includes(c.id),semLimite:solto});if(solto&&g>0)semLimite.push({id:c.id,nome:c.nome,valor:g})}
  if(r.extra)itens.push({tipo:'extra',id:'extra',nome:'A mais na dívida',valor:r.extra,saiu:0,parte:'fut',presa:true});
  if(r.guardar)itens.push({tipo:'guardar',id:'guardar',nome:'Guardar',valor:r.guardar,saiu:r.guardado,parte:'fut',presa:true});
  const seis=[6,5,4,3,2,1].map(n=>C.resumo(dados,C.maisMes(h.slice(0,7),-n),h).recebido),menor=rendaSegura(seis),usaMenor=cfg.regua?.base==='menor'&&modo!=='foi'&&menor>0,renda=usaMenor?menor:r.entra;
  const de=p=>itens.filter(x=>x.parte===p),soma=(l,k)=>l.reduce((s,x)=>s+x[k],0),d=divide({renda,contas:itens.filter(x=>!x.presa).map(x=>({valor:x.valor,parte:x.parte})),guardar:soma(itens.filter(x=>x.presa),'valor'),q:cfg.regua?.q});
  const ordem=(a,b)=>b.valor-a.valor||b.saiu-a.saiu||a.nome.localeCompare(b.nome);
  return{...d,mes,modo,livreDepois:r.parcelas+r.extra,juros:r.cats.juros||0,rendaMes:r.entra,menor,usaMenor,escolheu:vale(cfg.regua?.q),itens:itens.sort(ordem),saiu:Object.fromEntries([...TRES,'escolher'].map(p=>[p,soma(de(p),'saiu')])),semLimite,vazio:!itens.length}}

/* ---------- uma conversa curta, sem bronca ---------- */
// o passo do mês: um só, o de maior efeito. Devolve {id, t: o texto, b: [o que o botão diz, ação, dado]}
function passo(m,R=C.reais){
  const maior=m.itens.filter(x=>x.parte==='nec').sort((a,b)=>b.valor-a.valor)[0],conta=maior?` A maior conta é ${maior.nome}, ${R(maior.valor)}.`:'',limites=(t='Mudar os limites')=>[t,'limites'];
  if(m.comecaPor==='renda')return{id:'renda',t:'Diga quanto entra no mês para a régua aparecer.',b:['Dizer quanto entra','familia']};
  if(m.escolher>0){const x=m.itens.find(y=>y.parte==='escolher');return{id:'escolher',t:x.fatura?`${x.nome} junta um pouco de tudo. Escolha uma parte para ela, ou anote cada compra do cartão.`:`${R(m.escolher)} esperam você escolher a parte.`,b:['Escolher agora','parte',x.tipo+':'+x.id]}}
  if(m.passou)return{id:'passou',t:`O combinado passa ${R(m.passou)} do que entra. As contas com data vêm primeiro. Depois, escolham juntos o que pode esperar.`,b:limites()};
  if(m.comecaPor==='anotar')return{id:'anotar',t:m.modo==='gasto'?`${R(m.sem)} ainda não têm dono. Antes de escolher a régua, encha os envelopes ou anote tudo por um mês.`:`${R(m.sem)} ainda não têm dono: é mais de um quinto do que entra. Encha os envelopes que faltam.`,b:limites('Encher os envelopes')};
  if(m.comecaPor==='contas')return{id:'contas',t:`As necessidades levam mais de 75% do que entra.${conta} Antes da régua, vale pedir um valor menor em uma conta grande.`,b:null};
  const acima=m.nec-m.alvo.nec,cabe=m.regua;
  if(acima>0&&cabe[0]>m.q[0])return{id:'trocar',t:`As necessidades passam ${R(acima)} da régua ${nomeRegua(m.q)}.${conta} Quer ver com ${nomeRegua(cabe)}?`,b:[`Usar ${nomeRegua(cabe)}`,'usaRegua',nomeRegua(cabe)]};
  if(m.sem>=1000)return{id:'sem',t:`${R(m.sem)} estão sem dono. Dê um destino a esse dinheiro antes que ele escorra.`,b:['Dar um destino','destino']};
  if(acima>0)return{id:'acima',t:`Faltam ${R(acima)} para as necessidades caberem na régua.${conta} Vale pedir um valor menor?`,b:null};
  if(m.des>m.alvo.des)return{id:'desejos',t:`Os desejos passam ${R(m.des-m.alvo.des)} da régua. Escolham juntos o que pode esperar um mês.`,b:limites()};
  if(m.fut<m.alvo.fut)return{id:'futuro',t:`Faltam ${R(m.alvo.fut-m.fut)} para o futuro chegar a ${m.q[2]}% da renda. Comece com uma parte e aumente aos poucos.`,b:limites('Rever os limites')};
  return{id:'certo',t:'Tudo cabe na régua, e o futuro está em dia. Marquem um dia do mês que vem para rever.',b:null}}
// as frases da ferramenta e do laboratório da aula, que não têm a lista de contas
function fala(r,R=c=>(c/100).toFixed(2)){const l=[];
  if(r.comecaPor==='renda')return['Diga quanto entra no mês para a régua aparecer.'];
  if(r.comecaPor==='anotar')l.push(`${R(r.sem+r.escolher)} ainda não têm dono. O primeiro passo é anotar por um mês, com foto ou voz.`);
  if(r.comecaPor==='contas')l.push('As necessidades levam mais de 75% da renda. Comece pelas contas com data e escolha uma conta grande para renegociar.');
  if(r.passou)l.push(`O mês passou ${R(r.passou)} do que entrou.`);
  if(r.comecaPor==='regua'){l.push(r.regua[0]===50?'A régua 50/30/20 cabe na sua casa.':`Para começar, use a régua ${nomeRegua(r.regua)}.`);const d=r.nec-r.alvoRegua.nec;if(d>0)l.push(`Para caber nela, falta ajustar ${R(d)} nas necessidades. Olhe primeiro as contas grandes.`)}
  if(r.avisos.includes('futuro em dia'))l.push('O futuro já está em dia.');
  if(r.comecaPor==='regua'&&r.sem)l.push(`${R(r.sem)} estão sem dono. Dê um nome a esse dinheiro.`);
  if(r.livreDepois)l.push(`Quando as dívidas acabarem, ${R(r.livreDepois)} por mês mudam de nome: de parcela para reserva.`);return l}
// uma linha para o resumo do mês e para o pedido ao Claude
const linha=m=>m.pct?`Como o mês se divide, na régua ${nomeRegua(m.q)}: ${[...TRES,...(m.escolher?['escolher']:[]),'sem'].map(k=>`${NOME[k].toLowerCase()} ${Math.round(m.pct[k])}%`).join(', ')}`:'';
raiz.REGUA={divide,doMes,passo,fala,linha,rendaSegura,qual,reparte,vale,parteDe,nomeRegua,PRONTAS,PARTE,PRESAS,NOME};
if(typeof module==='object')module.exports=raiz.REGUA;
})(typeof window==='object'?window:globalThis);
