// TESTES DO ASSUNTO "Claude em casa": os números das aulas, as frases, as planilhas, os laboratórios e as ferramentas. Rode: node kit/casa.teste.js
// A ideia: nenhum número da aula é digitado e esquecido. Todos são refeitos aqui pelo motor do aplicativo ou por conta, e comparados com o texto.
globalThis.window=globalThis;
const b=require('./base.js'),{FATOS,MARCA}=b,K=require('../orcamento/contas.js'),Z=require('../orcamento/leitor.js');globalThis.CONTAS=K;globalThis.LEITOR=Z;
require('../regras.js');const RM=require('../regras-mais.js');require('../equipe.js');require('../rede.js');require('../lar.js');
const antes={CURSO:globalThis.CURSO,DOCS:globalThis.DOCS,PLANILHAS:globalThis.PLANILHAS};
for(const f of['curso','duet','github','seguranca','escritorio','dicas','agentes','cloudflare','autonomos','familia','casa','logistica','minierp','linkedin','instagram','jarvis','investir','bonus','planilhas','docs'])new Function('window',b.le(f+'.js'))(globalThis);
const CU=globalThis.CURSO,DO=globalThis.DOCS,PL=globalThis.PLANILHAS;Object.assign(globalThis,antes);
let ok=0;const erros=[],conf=(c,m)=>{if(c)ok++;else if(erros.length<400)erros.push(m)};
const igual=(a,x,m)=>conf(JSON.stringify(a)===JSON.stringify(x),`${m}: veio ${JSON.stringify(a)}, esperado ${JSON.stringify(x)}`),perto=(a,x,m,t=.006)=>conf(Math.abs(a-x)<=t,`${m}: a conta dá ${a}, e o texto diz ${x}`);
const aula=i=>CU.aulas.find(a=>a.id===i),R=c=>K.reais(c).replace(/\u00a0/g,' '),tudo=x=>JSON.stringify(x);

/* ================= orçamento: as frases da aula, lidas pelo motor do aplicativo ================= */
{const a=aula('orcamento'),L=a.lab,h=L.hoje,ctx=m=>({hoje:h,formas:L.cfg.formas,pessoas:[],regras:{},contas:[],dividas:[],...m}),le=f=>Z.entende(f,ctx()).frase||{};
  L.missoes.forEach((m,i)=>{const x=le(m.ex),p=m.pede,sem=(x.falta||[]).includes('cat');
    conf(x.tipo===p.tipo&&(!p.valor||x.valor>0)&&(!p.cat||x.cat&&!sem)&&(!p.semcat||sem)&&(!p.forma||x.forma)&&(!p.outrodia||x.data!==h)&&(!p.parc||x.parc)&&(!p.repete||x.repete===p.repete),`laboratório do orçamento, missão ${i+1}: “${m.ex}” não cumpre o que ela pede: ${tudo(x)}`)});
  const T=a.blocos.s2.find(x=>x.t?.startsWith('O que dizer')).lin,fr=i=>le(T[i][0].replace(/[“”]/g,'')),nc=c=>K.nomeCat(c);
  {const x=fr(0);igual([x.tipo,x.valor,nc(x.cat),x.data],['gasto',4790,'Comer fora',h],T[0][0]);conf(T[0][1].includes('R$ 47,90')&&T[0][1].includes('Comer fora'),'tabela “O que dizer”, linha 1')}
  {const x=fr(1);igual([x.tipo,x.valor,nc(x.cat),x.data,x.forma],['gasto',23000,'Mercado',K.soma(h,-1),'pix'],T[1][0])}
  {const x=fr(2);conf(x.tipo==='gasto'&&x.parc&&x.parc.de===10&&nc(x.cat)==='Casa',`${T[2][0]}: ${tudo(x)}`);conf(T[2][1].includes(R(120000/10)),'tabela “O que dizer”: parcela do fogão')}
  {const x=fr(3);igual([x.tipo,x.valor,x.dia,x.repete],['conta',12000,10,'mensal'],T[3][0])}
  {const x=fr(4);conf(x.tipo==='conta'&&!x.valor,`${T[4][0]}: ${tudo(x)}`)}
  igual(fr(5).tipo,'pergunta',T[5][0]);
  // exercício: fechar a semana
  const e=a.ex.campos.map(c=>c[1]),vida=6550-2166.20-983.03-150-200,saiu=1060+410+390+120+330;igual(saiu,2310,'exercício do orçamento, soma do que saiu');perto(vida,e[0],'exercício do orçamento, dinheiro para viver');perto(vida-saiu,e[1],'exercício do orçamento, quanto cabe');perto((vida-saiu)/10,e[2],'exercício do orçamento, por dia');
  // a tabela "linha por linha" é o extrato de treino do aplicativo: mesmos nomes, mesmos valores e a mesma contagem
  const E=require('./concilia.teste.js').treino,X=a.blocos.s2.find(x=>x.t?.includes('linha por linha')),limpo=s=>s.replace(/\u00a0/g,' '),num=['zero','uma','duas','três','quatro','cinco','seis','sete','oito','nove','dez'];
  for(const l of X.lin){const m=/^([A-Z ]+), (\+ )?R\$ ([\d.,]+)$/.exec(limpo(l[0]));if(m)conf(E.linhas.some(t=>t.includes(m[1])&&t.endsWith(`${m[3]} ${m[2]?'C':'D'}`)),`aula do orçamento: “${l[0]}” não está no extrato de treino`);else conf(E.anotado.some(y=>limpo(l[1]).includes(R(y.valor))),`aula do orçamento: “${l[1]}” não está no que a família anotou no treino`)}
  const nota=limpo(X.nota).toLowerCase();conf(nota.includes(`são ${E.n} linhas`)&&nota.includes(`de ${R(E.ini).toLowerCase()} a ${R(E.fim).toLowerCase()}`),'aula do orçamento: total de linhas ou saldos diferentes do treino');
  conf(nota.includes(`${num[E.quantos[0]]} combinaram sozinhas, ${num[E.quantos[1]]} viraram pergunta, ${num[E.quantos[2]]} eram gasto novo e ${num[E.quantos[3]]} só mudaram de lugar`),`aula do orçamento: a contagem devia ser ${E.quantos.join(', ')}`);
  const tarifa=X.lin.find(l=>/^TARIFA/.test(l[0]));conf(limpo(tarifa[2]).includes(R(3290*12)),`aula do orçamento: a tarifa em um ano dá ${R(3290*12)}`)}

/* ================= dívidas: tabela, exercício e planilhas contra o motor ================= */
const MOREIRA=[{id:'cartao',nome:'Cartão Jatobá atrasado',saldo:285000,juros:11.5,parcela:46000},{id:'emprestimo',nome:'Empréstimo do banco',saldo:620000,juros:3.2,parcela:37403},{id:'carne',nome:'Carnê da máquina de lavar',saldo:89400,juros:0,parcela:14900}];
{const a=aula('dividas'),q=a.quadro,c=K.comparar(MOREIRA,15000),fim=p=>Math.min(...Object.values(p.fim)),lin=[['avalanche',c.avalanche],['bola',c.bola],['alivio',c.alivio],['mínimo',c.minimo]];
  lin.forEach(([n,p],i)=>{const l=q.lin[i];igual([l[2],l[3],l[4]],[`${fim(p)}º mês`,`${p.meses} meses`,R(p.juros)],'quadro das três filas, '+l[0])});
  const soma=MOREIRA.reduce((s,d)=>s+d.saldo,0),par=MOREIRA.reduce((s,d)=>s+d.parcela,0);conf(q.nota.includes(R(soma))&&q.nota.includes(R(par))&&a.caso.s.includes(R(soma)),`soma ${R(soma)} ou parcelas ${R(par)} não estão no texto`);
  // os mesmos números do exemplo do aplicativo
  const demo=b.le('orcamento/inicio.js')+b.le('orcamento/app.js')+b.le('orcamento/guarda.js')+b.le('orcamento/dividas.js')+b.le('orcamento/mais.js');for(const d of MOREIRA)conf(new RegExp(`saldo:${d.saldo}\\b`).test(demo)&&(new RegExp(`parcela:${d.parcela}\\b`).test(demo)||demo.includes('parcela:C.parcelaDe(620000,3.2,24)')&&K.parcelaDe(620000,3.2,24)===d.parcela),`o exemplo do aplicativo não tem a dívida ${d.nome} com os números da aula`);
  // a troca do cartão: 12 meses hoje, 24 × 239 na proposta
  const hoje=K.plano([MOREIRA[0]],{extra:0}),e=a.ex.campos.map(x=>x[1]),j=K.taxa?K.taxa(285000,23900,24):null;igual([hoje.meses,R(hoje.pago)],[12,'R$ 5.273,86'],'cartão da família no ritmo de hoje');conf(a.ex.s.includes('5.273,86')&&a.codigoN.includes('R$ 5.273,86'),'o total de hoje não está no exercício e na nota do código');
  perto(24*239,e[0],'exercício das dívidas, total');perto(24*239-hoje.pago/100,e[1],'exercício das dívidas, a mais');perto(460-239,e[2],'exercício das dívidas, alívio');if(j)perto(j,6.56,'juro da proposta',.01);
  const troca=K.plano([{...MOREIRA[0],juros:6.56}],{extra:0});igual(troca.meses,9,'cartão com o juro da proposta e a parcela de hoje');conf(Math.abs(troca.pago/100-3779)<4&&a.codigoN.includes('R$ 3.778,75'),`total com o juro da proposta: ${R(troca.pago)}`);
  // Família Duarte: a fila de maior juro custa menos, a menor dívida acaba antes
  const D=a.lab,x=K.comparar(D.dividas,D.extra);conf(x.avalanche.juros<=x.bola.juros&&x.avalanche.juros<=x.alivio.juros&&x.avalanche.juros<x.minimo.juros,'Família Duarte: maior juro devia custar menos');conf(fim(x.bola)<=fim(x.avalanche),'Família Duarte: a menor dívida devia acabar antes');
  for(const p of a.pontos.map(y=>y[1]))if(/12% ao mês cobra R\$ 240,00/.test(p))igual([2000*.12,2000*.02],[240,40],'ponto “O juro é a velocidade”')}

/* ================= planilhas da família: o resultado guardado é o do motor ================= */
{const val=x=>x&&typeof x==='object'?x.v:x,aba=(p,n)=>Object.fromEntries(PL[p].find(a=>a.n===n).lin.map(l=>[val(l[0]),l.slice(1).map(val)])),r=aba('dividas-da-familia','Resumo'),q=aba('dividas-da-familia','Proposta'),c=K.comparar(MOREIRA,15000),g=n=>r[n]?.[0];
  igual([g('Soma das dívidas hoje'),g('Com a fila: tudo pago em quantos meses'),g('Com a fila: juros no total'),g('Só as parcelas: tudo pago em quantos meses'),g('Só as parcelas: juros no total')],[9944,c.avalanche.meses,c.avalanche.juros/100,c.minimo.meses,c.minimo.juros/100],'planilha das dívidas, resumo');perto(g('Economia em juros'),(c.minimo.juros-c.avalanche.juros)/100,'planilha das dívidas, economia');
  igual([q['Total pago'],q['Meses até acabar'],q['Alívio por mês'][1]],[[5273.86,5736,3778.75],[12,24,9],221],'planilha das dívidas, proposta');
  const o=aba('orcamento-da-familia','Resumo'),e=aula('orcamento').ex.campos.map(x=>x[1]);igual([o['Para viver no mês'][0],o['Ainda cabe'][0],o['Dá para gastar por dia'][0]],e,'planilha do orçamento e exercício da aula')}

/* ================= ferramentas ================= */
{const base=f=>Object.fromEntries(f.cp.map(c=>[c.k,c.tp==='marca'?[]:c.v])),copia=x=>JSON.parse(JSON.stringify(x));
  for(const f of RM.FERRAS)for(const[n,v]of f.ex){const r=f.faz({...base(f),...copia(v)});conf(r&&!r.falta&&r.tit&&r.bl?.length,`ferramenta ${f.id}: o exemplo “${n}” não dá resposta (${tudo(r?.falta||'')})`)}
  const f=RM.FERRAS.find(x=>x.id==='resolver'),cor=(t,e)=>{const r=f.faz({...base(f),...f.le(t),t,e});return r.falta?'falta '+r.falta[0]:r.cor};
  for(const[t,e,c]of[['A tomada da sala deu faísca',3,'vm'],['Está com cheiro de gás na cozinha',3,'vm'],['O freio do carro está chiando e baixo',3,'vm'],['Uma pessoa do banco pediu para instalar um aplicativo de acesso remoto',2,'vm'],['Tem uma goteira no telhado',3,'vm'],['A televisão está com a imagem escura',0,'ok'],['A porta do armário não fecha direito',1,'ok']])igual(cor(t,e),c,`Dá para resolver em casa? “${t}”`);
  // cada exemplo das dívidas aparece com o total que o motor calcula
  const d=RM.FERRAS.find(x=>x.id==='dividas');for(const[n,v]of d.ex){const r=d.faz({...base(d),...copia(v)});conf(/R\$\s\d/.test(tudo(r)),`Plano para sair das dívidas: “${n}” não mostra dinheiro`)}}

/* ================= TV: laboratório contra a página de fatos ================= */
{const L=aula('tv').lab,g=FATOS.grupos.find(x=>x.id==='tv').lin,sinal={mov:/novela/i,tela:/cortad/i,eco:/escurece/i,som:/voz baixa/i,sin:/fora de hora/i,modo:/cor berrante/i};
  L.casos.forEach((c,i)=>{conf(sinal[c.k]?.test(g[c.onde]?.[0]),`laboratório da TV, queixa ${i+1}: a linha ${c.onde} da página de fatos fala de “${g[c.onde]?.[0]}”`);const aj=L.ajustes.find(a=>a[0]===c.k),ini=c.ini?.[c.k]||0;conf(aj&&(c.k==='sin'?ini!==(c.alvo||0)&&(c.alvo||0)<aj[2].length:c.k==='tela'?ini>1:ini>0),`laboratório da TV, queixa ${i+1}: o ajuste já começa certo`)});
  igual(new Set(L.casos.map(c=>c.k)).size,L.ajustes.length,'laboratório da TV: cada ajuste é culpado uma vez');
  const e=aula('tv').ex.campos.map(c=>c[1]);igual(e,[3*15,38-2*15,15-6],'exercício da TV')}

/* ================= computador: laboratório do detetive, laudo e exercício ================= */
{const a=aula('computador'),L=a.lab;L.casos.forEach((c,i)=>{const n=`detetive, caso ${i+1}`;conf(c.prova.length&&c.prova.every(p=>c.x[p]),n+': a prova aponta para um exame que não existe');conf(c.prova.includes(c.causas[0][1]),n+': a causa certa não sai do exame que prova');
    conf(c.causas.slice(1).every(x=>x[1]==null||c.x[x[1]]&&x[2]),n+': falta o exame ou o motivo de uma causa errada');conf(Math.min(...c.prova.map(p=>c.x[p][1]))<=3,n+': o exame que basta é demorado');conf(c.acoes.length>2&&c.acoes.every(x=>x[1])&&c.med,n+': falta explicar uma ação')});
  const cod=DO['laudo-do-computador'].cod;conf(!/\b(Remove-|Clear-|Stop-|Disable-|Uninstall-|Format-Volume|Set-ExecutionPolicy|Invoke-Expression|iex|irm|iwr|Invoke-WebRequest|del |rm )/i.test(cod),'o laudo tem comando que muda, apaga ou baixa');conf((cod.match(/Set-|Out-File|New-/g)||[]).join()==='Set-','o laudo grava mais de um arquivo');
  igual(a.ex.campos.map(c=>c[1]),[9.6/240*100,240*.15,Math.round((240*.15-9.6)*10)/10],'exercício do computador')}

/* ================= casa, banco de pedidos e histórias ================= */
{const a=aula('casa-carro'),e=a.ex.campos.map(c=>c[1]),area=4.5*2.6-.8*2.1,l=area/10*2;perto(area,e[0],'exercício da tinta, área');perto(l,e[1],'exercício da tinta, litros',.01);igual(Math.ceil(l/.9),e[2],'exercício da tinta, latas');conf(2*.9<l,'exercício da tinta: duas latas bastariam, e o texto diz que não');
  const B=CU.bancos.casa,P=B.areas.flatMap(x=>x[1]);igual([B.areas.length,...new Set(B.areas.map(x=>x[1].length)),P.length],[8,6,48],'banco de pedidos da casa');igual(new Set(P.map(x=>x[0])).size,48,'pedidos da casa com título repetido');
  P.forEach(x=>conf(x[0].length<=40&&B.graus[x[1]]&&x[2]&&x[3].length>90,`pedido “${x[0]}” incompleto`));igual(P.filter(x=>x[1]===1&&!/foto/i.test(x[2]+x[3])).map(x=>x[0]),[],'pedido marcado “com foto” que não fala em foto');
  igual(DO['pedidos-da-casa'].b.filter(x=>x[0]==='m').length,48,'documento com os 48 pedidos');
  const c=aula('curiosidades');igual([c.fichas.length,c.fonte.length>=12,c.lab.recortes.length],[12,true,10],'histórias reais');c.fichas.forEach(f=>conf(f[2].length===2&&f[2].every(x=>x[1]),'história sem porém ou sem o que tentar: '+f[0]));
  for(let r=0;r<3;r++)conf(c.lab.recortes.filter(x=>x[1]===r).length>1,'verdade ou exagero: falta recorte do tipo '+r);igual(c.ex.campos.map(x=>x[1]),[195-33,Math.round((195-33)/195*100)],'exercício das histórias');
  c.lab.recortes.forEach(x=>conf(x[1]===2||x[3]&&/^https:/.test(x[3][1]),'recorte sem fonte: '+x[0]))}

/* ================= o que o assunto promete ================= */
{const s=CU.assuntos.find(x=>x.id==='casa');igual(s.aulas,['tv','computador','casa-carro','curiosidades','orcamento','regua','dividas','investir','investir-escolher','investir-rotina','app-familia'],'ordem das aulas');
  for(const i of s.aulas){const a=aula(i);conf(a.objetivos.length===4&&a.pontos.length===8&&a.quadro&&a.etapas&&a.erro&&a.caso.p.length>=3&&a.lab&&a.lab2&&a.pratica&&a.docs.length,`aula ${i}: falta uma parte da metodologia`);conf(a.docs.every(d=>DO[d]&&(DO[d].aula===i)),`aula ${i}: documento de outra aula`);
    conf(CU.desafio.some(d=>d[2]===i)&&CU.guia.some(g=>g[2]===i)&&CU.glossario.some(g=>g[2]===i),`aula ${i}: falta no desafio, no guia ou no glossário`)}
  // endereço do aplicativo: um só, e no site do curso
  for(const f of['lar.js','bancada.js','familia.js','orcamento/ponte/Codigo.gs']){const m=/const (?:C=window\.CURSO,)?APP ?= ?'([^']+)'/.exec(b.le(f));igual(m?.[1],MARCA.site+'orcamento/',f+': endereço do aplicativo')}
  igual(MARCA.aplicativo,MARCA.site+'orcamento/','marca.js: endereço do aplicativo');
  // o que o aplicativo guarda para abrir sem internet existe mesmo
  const sw=b.le('orcamento/sw.js'),l=eval(/const ARQ=(\[[^\]]+\])/.exec(sw)[1]);l.filter(x=>x!=='./').forEach(x=>conf(b.tem('orcamento/'+x),`orcamento/sw.js guarda ${x}, que não existe`));
  const pg=[...b.le('orcamento/index.html').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);pg.forEach(x=>conf(l.includes(x),`orcamento/index.html usa ${x}, e o aplicativo não guarda para abrir sem internet`))}

/* ================= fórmulas das planilhas: nenhum nome em inglês na cópia para o Google em português ================= */
{const ex=b.le('extras.js'),NF=eval('('+/const NF=(\{[^}]+\})/.exec(ex)[1]+')'),faz=new Set;(function anda(x){if(x&&typeof x==='object'){if(typeof x.f==='string')for(const m of x.f.replace(/"[^"]*"|'[^']*'!/g,'').matchAll(/\b([A-Z][A-Z.]+|N)\(/g))faz.add(m[1]);for(const k in x)anda(x[k])}})(PL);
  conf(faz.size>8,'não achei as fórmulas das planilhas');for(const f of faz)conf(NF[f],`extras.js: a função ${f} das planilhas não tem o nome em português`)}

if(require.main===module){console.log(`Claude em casa: ${ok} conferências certas, ${erros.length} erradas.`);erros.slice(0,40).forEach(e=>console.log('  ERRO  '+e.slice(0,420)));process.exit(erros.length?1:0)}
module.exports={ok:()=>ok,ruim:erros};
