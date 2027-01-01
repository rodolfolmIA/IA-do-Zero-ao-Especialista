// TESTES DO CERTIFICADO: a regra, o registro da emissão, de onde sai a 2ª via, e a viagem dele pela conta. Rode: node kit/certificado.teste.js
// A regra foi decidida por quem responde pelo curso: todas as aulas e CORTE% do desafio final. O projeto é opcional e entra com qualquer nota.
// Mudou a regra? Troque CORTE em ../paginas.js e os números deste teste, no mesmo dia. E avise em "novidades": a pessoa se organiza por ela.
globalThis.window=globalThis;
const b=require('./base.js'),fs=require('fs'),path=require('path'),vm=require('vm');
for(const f of['regras','regras-mais','vitrine','equipe','rede','lar'])require(`../${f}.js`);
const NOMES=['CURSO','DOCS','PLANILHAS','TRILHA','PAGINAS','MARCA','FATOS','document'],antes=Object.fromEntries(NOMES.map(k=>[k,globalThis[k]]));
Object.assign(globalThis,{MARCA:b.MARCA,FATOS:b.FATOS,document:{addEventListener(){}}});
for(const f of['curso','duet','github','seguranca','escritorio','dicas','agentes','cloudflare','autonomos','familia','casa','logistica','minierp','linkedin','instagram','jarvis','investir','bonus','trilha','paginas'])new Function('window',b.le(f+'.js'))(globalThis);
const C=b.MARCA.aplica(globalThis.CURSO),{TRILHA,PAGINAS}=globalThis;C.assuntos.forEach(s=>s.aulas.forEach(i=>{const a=C.aulas.find(x=>x.id===i);if(a)a.assunto=s.id}));
let n=0;const ruim=[],ok=(c,m)=>{n++;if(!c)ruim.push(m)};
const N=C.aulas.length,Q=C.desafio.length,E=s=>String(s),um=()=>[1,1,null,[]];
// cada caso é uma pessoa: o progresso dela, sem página nenhuma aberta
const pessoa=(P={})=>{P._s=P._s||{};P._v=P._v||{};const o={C,P,$:()=>null,$$:()=>[],E,app:{},salva(){},ico:()=>''},T=TRILHA(o);return{P,T,G:PAGINAS({...o,T,X:{},A:{},copia(){},faixa:()=>''})}};
const com=(q,d,x={})=>{const P={_v:{},...x};C.aulas.slice(0,q).forEach(a=>{P._v[a.id]=um()});if(d!=null){P._d=d;P._dn=x._dn||Q}return pessoa(P)};
const sai=g=>g.exige().every(x=>x[0]||x[5]);

/* ---------- a regra ---------- */
const{G:g0,T:t0}=pessoa(),CORTE=g0.CORTE,K=g0.precisa();
ok(CORTE===50,`paginas.js: o certificado pede ${CORTE}% do desafio, e a regra combinada é 50%`);
for(let t=1;t<=200;t++){const k=g0.precisa(t);ok(Math.round(k/t*100)>=CORTE&&(k===0||Math.round((k-1)/t*100)<CORTE),`precisa(${t}) deu ${k}, e não é o menor número de acertos que chega a ${CORTE}%`)}
ok(Q!==53||K===27,`com 53 perguntas, bastam 27 acertos, e a página pede ${K}`);
ok(sai(com(N,K).G),`${N} aulas e ${K} acertos deviam bastar, sem projeto`);
ok(!sai(com(N,K-1).G),`${K-1} acertos não chegam a ${CORTE}%, e o certificado saiu`);
ok(sai(com(N,7,{_dn:14}).G)&&!sai(com(N,6,{_dn:14}).G),'o recorde de um desafio antigo vale pela porcentagem: 7 de 14 são 50% e bastam, 6 de 14 não');
ok(!sai(com(N-1,Q,{_pj:{n:[3,3,3,3,3],por:'eu'}}).G),'faltando uma aula, o certificado saiu');
ok(!sai(com(N,null,{_pj:{n:[3,3,3,3,3],por:'eu'}}).G),'sem o desafio, o certificado saiu');
{const q=com(0).G.exige();ok(q.length===3&&!q[0][5]&&!q[1][5]&&q[2][5]===true,'são três partes, e só a última, o projeto, é opcional')}
// aula com quiz feito vale igual à marcada, com qualquer nota
{const P={_d:K,_dn:Q};C.aulas.forEach(a=>{P[a.id]=0});ok(sai(pessoa(P).G),'quiz feito até o fim devia contar, com qualquer nota')}
// o projeto entra com qualquer total, de 0 a 15, e só com as cinco notas
for(let s=0;s<=15;s++){const v=[0,0,0,0,0];for(let i=0;i<s;i++)v[i%5]++;const p=com(N,K,{_pj:{n:v,por:'claude'}});ok(sai(p.G)&&p.G._t.deHoje().p===s&&p.G._t.deHoje().por==='claude',`projeto com ${s} de 15 devia aparecer no certificado`)}
ok(com(N,K,{_pj:{n:[3,3,3,3],por:'eu'}}).G._t.deHoje().p===null,'projeto sem as cinco notas não aparece no certificado');
ok(!/projeto/.test(g0._t.dizer('X',com(N,K).G._t.deHoje(),'')),'sem projeto, o certificado não fala dele');
// o que a página escreve por extenso
{const t=b.le('paginas.js');ok((t.match(/metade do desafio final/g)||[]).length===2&&CORTE===50,'paginas.js: “metade do desafio final” é 50%. Mudou CORTE? Mude as duas frases');
 for(const f of['paginas.js','index.html','trilha.js','acesso.js'])ok(!/(acert\w*|desafio)[^.<`]{0,30}70%|obrigatóri\w+[^.<`]{0,20}projeto/i.test(b.le(f)),`${f}: ainda fala da regra antiga`)}

/* ---------- o registro: ida e volta ---------- */
const ACEITA=/^[a-z0-9][a-z0-9-]{0,29}$/;// o que o serviço da planilha aceita como nome de marca
const casos=[];for(const a of[1,40,N,999])for(const h of[1,16,999])for(const s of[1,8,99])for(const d of[0,51,100])for(const[p,por]of[[null,'eu'],[0,'eu'],[7,'claude'],[15,'pessoa']])casos.push({k:1+(a+d)%4,em:'2026-12-27',a,h,s,d,p,por});
for(const c of casos){const m=t0.nomeCt(c);ok(m.length<=30&&ACEITA.test(m),`nome que a planilha recusa: ${m}`);ok(JSON.stringify(t0.leCt({[m]:[0,c.k,null,[]]}))===JSON.stringify(c),`o registro não voltou igual: ${m}`);ok(t0.eCt(m),`não reconheceu ${m}`)}
for(const a of C.aulas)ok(!t0.eCt(a.id)&&!/^ct-/.test(a.id),`a aula ${a.id} tem nome de certificado`);
ok(t0.leCt({})===null&&t0.leCt(null)===null&&t0.leCt({'ct-1':[0,1,null,[]],conversar:um()})===null,'marca que não é certificado foi lida como se fosse');

/* ---------- dois aparelhos: vale a emissão mais nova, em qualquer ordem ---------- */
{const j=x=>JSON.stringify(x),l=casos.filter((_,i)=>i%11===0).map((c,i)=>({...c,em:`2026-${String(1+i%12).padStart(2,'0')}-1${i%9}`}));
 for(let i=0;i<l.length;i++){const x=l[i],y=l[(i*7+3)%l.length],z=l[(i*5+1)%l.length],m=t0.maisNovo;ok(j(m(x,y))===j(m(y,x)),'a ordem dos aparelhos mudou o certificado');ok(j(m(m(x,y),z))===j(m(x,m(y,z))),'juntar três aparelhos deu diferente');ok(j(m(x,x))===j(x)&&m(x,null)===x&&m(null,x)===x,'juntar com nada mudou o registro');ok(m(x,y).k===Math.max(x.k,y.k),'não ficou a emissão mais nova')}
 const v={...{conversar:um()}};l.slice(0,3).forEach(c=>{v[t0.nomeCt(c)]=[0,c.k,null,[]]});ok(j(t0.leCt(v))===j(l.slice(0,3).reduce(t0.maisNovo)),'com várias emissões na conta, não achou a mais nova')}

/* ---------- aula nova não tira o certificado de ninguém ---------- */
{const antes={k:1,em:'2026-11-03',a:N-4,h:10,s:C.assuntos.length-1,d:51,p:null,por:'eu'},x=com(N-4,K,{_ct:antes}),h=x.G._t.deHoje();
 ok(h.a===N-4&&h.h===10&&h.s===antes.s,'quem já tem certificado perdeu as aulas dele quando o curso cresceu');ok(x.G._t.mudou(antes,h).length===0,'disse que algo mudou, e nada mudou para a pessoa');
 const y=com(N,Q,{_ct:antes,_pj:{n:[1,1,1,1,1],por:'pessoa'}}),k=y.G._t.deHoje();ok(k.a===N&&k.d===100&&k.p===5&&y.G._t.mudou(antes,k).length===3,'com tudo novo concluído, são três mudanças');
 const z=com(3,2,{_ct:{...antes,d:80}}).G._t.deHoje();ok(z.d===80&&z.a===N-4,'o resultado que já estava no certificado não pode cair');
 ok(x.G.situacao()==='Emitido em 03/11/2026'&&com(N,K).G.situacao()==='2 de 2 partes'&&com(0).G.situacao()==='0 de 2 partes','o cartão do início conta só as partes obrigatórias')}
{const g=com(N,K).G._t,d=g.deHoje(),v1=g.dizer('Ana',d,''),v2=g.dizer('Ana',d,'2027-02-01');ok(!/2ª/.test(v1)&&/^2ª.via do certificado de Ana/.test(v2)&&/2ª.via emitida em 1º de fevereiro de 2027\.$/.test(v2)&&v2.includes(b.MARCA.curso),'a 2ª via diz que é 2ª via e em que dia saiu')}

/* ---------- a conta guarda 200 marcas: aulas e certificados dividem esse espaço (código da planilha versão 4) ---------- */
ok(N<=190,`o curso tem ${N} aulas, e a conta guarda 200 marcas. Aumente MAX_AULAS, em acesso/Codigo.gs, antes de passar disso`);
/* ---------- na planilha de verdade: só no repositório, onde o serviço mora ---------- */
const cod=path.join(b.raiz,'acesso','Codigo.gs');
if(fs.existsSync(cod)){const s=vm.createContext({});vm.runInContext(b.le('acesso/Codigo.gs')+';this.MAX=typeof MAX_AULAS==="number"?MAX_AULAS:80',s);ok(s.MAX>=N+8,`a planilha guarda ${s.MAX} marcas, e o curso tem ${N} aulas: cole o código novo antes de publicar`);const lim=x=>JSON.parse(JSON.stringify(x)),guarda=x=>lim(s.pacote_(lim(x)));
 const v={};C.aulas.forEach(a=>{v[a.id]=um()});
 for(const c of casos.filter((_,i)=>i%5===0)){const m=t0.nomeCt(c),p=guarda({n:{},s:{},v:{...v,[m]:[0,c.k,null,[]]},e:[],d:K,dn:Q,u:C.aulas[0].id,tt:300});
  ok(JSON.stringify(t0.leCt(p.v))===JSON.stringify(c),`a planilha não guardou o certificado ${m}`);ok(Object.values(p.v).filter(x=>x[0]===1).length===N,'o certificado virou aula concluída na planilha')}
 // o aparelho velho, que não conhece o certificado, não apaga o registro; o novo certificado convive com o anterior
 const a={k:1,em:'2026-11-03',a:N-4,h:10,s:7,d:51,p:null,por:'eu'},z={...a,k:2,em:'2026-12-27',a:N,p:9,por:'claude'},pc=c=>guarda({n:{},s:{},v:{conversar:um(),...(c?{[t0.nomeCt(c)]:[0,c.k,null,[]]}:{})},e:[],d:K,dn:Q,u:'conversar',tt:300}),jt=(x,y)=>lim(s.juntar_(x,y)),e=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 ok(e(t0.leCt(jt(pc(a),pc(null)).v),a),'um aparelho desatualizado apagou o certificado da conta');ok(e(t0.leCt(jt(pc(a),pc(z)).v),z)&&e(t0.leCt(jt(pc(z),pc(a)).v),z),'com duas emissões, a conta devolve a mais nova')}

for(const k of NOMES)if(antes[k]===undefined)delete globalThis[k];else globalThis[k]=antes[k];
module.exports={n,ruim};
if(require.main===module){ruim.slice(0,40).forEach(x=>console.log('  FALHOU  '+x));console.log(ruim.length?`${ruim.length} de ${n} testes falharam.`:`${n} testes certos: a regra do certificado, o registro e a 2ª via.${fs.existsSync(cod)?'':' O serviço da planilha não está nesta pasta: rode também no repositório.'}`);process.exit(ruim.length?1:0)}
