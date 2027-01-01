// TESTES DA FICHA DO APLICATIVO: o que o curso diz dele, o aviso de dados e LGPD, o QR Code e a promessa no código. Rode: node kit/ficha.teste.js
// A ideia: o curso promete que os dados não são monitorados. Aqui a promessa é conferida no programa, e não só no texto.
globalThis.window=globalThis;
const b=require('./base.js'),fs=require('fs'),path=require('path'),{MARCA}=b,F=require('../orcamento/ficha.js'),O=f=>b.le('orcamento/'+f);
let n=0;const ruim=[],ok=(c,m)=>{n++;if(!c)ruim.push(m)};

/* ---------- o aviso e os textos ---------- */
const [a1,a2]=F.aviso;
ok(/não são monitorados/.test(a1)&&/no seu aparelho/.test(a2)&&/LGPD/.test(a2)&&/respeitadas/.test(a2),'ficha.js: o aviso precisa dizer que os dados não são monitorados, que ficam no aparelho e que a LGPD é respeitada');
const textos=[];(function anda(x,k){if(typeof x==='string'){if(!/^https?:/.test(x)&&k!=='desenhos'&&k!=='qr')textos.push(x)}else if(x&&typeof x==='object')for(const c in x)anda(x[c],k==='desenhos'||k==='qr'?k:c)})(F);
for(const t of textos)ok(!/[\u2013\u2014\u2192]/.test(t),`ficha.js: travessão ou seta em “${t.slice(0,60)}”`);
ok(/^\d\d\/\d\d\/20\d\d$/.test(F.visto),'ficha.js: "visto" precisa ser uma data, como 27/12/2026');
for(const p of F.lei.join(' ').match(/art\. \d+º?, [IVX]+/g)||[])ok(p==='art. 4º, I',`ficha.js: artigo novo da LGPD no texto, ${p}. Confira na lei e ajuste este teste`);
// cada direito ou princípio com o artigo da Lei 13.709 de 2018, conferido no site do Planalto
const LEI={'Usar só o necessário':'Art. 6º, III','Contar o que acontece com os dados':'Art. 6º, VI',Proteger:'Art. 6º, VII','Deixar ver e corrigir':'Art. 18, II e III','Deixar levar':'Art. 18, V','Deixar apagar':'Art. 18, VI','Deixar escolher':'Art. 18, IX'};
for(const[t,x,art]of F.lgpd)ok(LEI[t]===art&&x.length>20,`ficha.js: “${t}” está com ${art}, e o teste conhece ${LEI[t]||'nenhum artigo'}`);
ok(F.lgpd.length===Object.keys(LEI).length,'ficha.js: falta um ponto da LGPD');

/* ---------- endereço e QR Code: o desenho é lido de volta ---------- */
ok(F.endereco===MARCA.aplicativo,`ficha.js: o endereço é ${F.endereco}, e em marca.js é ${MARCA.aplicativo}`);
{const q=require('../orcamento/vendor/jsqr.js').default,N=F.qr.n,Z=8,B=4,W=(N+2*B)*Z,px=new Uint8ClampedArray(W*W*4).fill(255);
  for(const m of F.qr.d.matchAll(/M(\d+) (\d+)h(\d+)v1H\d+z/g)){const[x,y,w]=[+m[1],+m[2],+m[3]];for(let j=0;j<Z;j++)for(let i=0;i<w*Z;i++){const p=(((y+B)*Z+j)*W+(x+B)*Z+i)*4;px[p]=px[p+1]=px[p+2]=0}}
  const r=q(px,W,W);ok(r?.data===MARCA.aplicativo,`ficha.js: o QR Code leva a ${r?.data||'lugar nenhum'}, e o endereço é ${MARCA.aplicativo}`)}

/* ---------- toda tela do aplicativo tem um recurso, e todo recurso abre uma tela que existe ---------- */
const PROG=[...O('index.html').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]),fonte=PROG.map(f=>[f,O(f)]);
const telas=new Set(fonte.flatMap(([,t])=>[...t.matchAll(/\bTELAS\.(\w+)=/g)].map(m=>m[1])));
// menu, entrada e saída da família inventada não são recursos
const FORA=['mais','exemplo','sair'],cobertas=F.recursos.flatMap(r=>r.telas),NAODEMO=/^(exemplo|sair|receber|conferir)$/;
ok(telas.size>20,'não achei as telas do aplicativo');
for(const t of telas)ok(FORA.includes(t)||cobertas.includes(t),`a tela #${t} do aplicativo não está em nenhum recurso de ficha.js`);
for(const t of cobertas)ok(telas.has(t),`ficha.js fala da tela #${t}, que não existe`);
ok(new Set(cobertas).size===cobertas.length,'ficha.js: tela em dois recursos');
const ids=F.recursos.map(r=>r.id);
for(const r of F.recursos){ok(telas.has(r.ver[1])&&!NAODEMO.test(r.ver[1]),`ficha.js, ${r.id}: o link do exemplo abre #${r.ver[1]}, e essa tela não abre no exemplo`);ok(F.desenhos[r.ic]&&r.l.length>=3,`ficha.js, ${r.id}: falta desenho ou recurso`)}
for(const[d,t,r]of F.destaques)ok(F.desenhos[d]&&ids.includes(r),`ficha.js, “${t}”: desenho ou recurso que não existe`);
ok(F.destaques.length===12,'ficha.js: o cartaz da aula tem 12 chamadas');
for(const i of ids)ok(F.destaques.some(x=>x[2]===i),`ficha.js: o recurso ${i} não aparece no cartaz`);

/* ---------- instalar: os quatro aparelhos, celular e computador ---------- */
ok(JSON.stringify(F.instalar.map(x=>x.id))==='["android","iphone","windows","mac"]','ficha.js: aparelhos de instalar');
for(const x of F.instalar){ok(x.modos.length&&x.modos.every(m=>m.p.length>1)&&x.depois,`ficha.js, ${x.nome}: faltam passos`);for(const m of x.modos)for(const p of m.p)ok((p.match(/\*/g)||[]).length%2===0,`ficha.js, ${x.nome}: asterisco sem par em “${p}”`)}
const UA={android:'Mozilla/5.0 (Linux; Android 16; Pixel 9) Chrome/143.0 Mobile',iphone:'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) Version/26.1 Mobile Safari',windows:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edg/143.0',mac:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/26.1 Safari'};
for(const k in UA)ok(F.aparelho({userAgent:UA[k],platform:k==='mac'?'MacIntel':''})===k,`ficha.js: não reconhece ${k}`);
ok(F.aparelho({userAgent:UA.mac,platform:'MacIntel',maxTouchPoints:5})==='iphone','ficha.js: o iPad se apresenta como Mac e precisa dos passos do iPhone');
for(const l of Object.values(F.fontes))for(const[t,u]of l)ok(t&&/^https:\/\/(support\.google\.com|learn\.microsoft\.com|support\.apple\.com|www\.planalto\.gov\.br|docs\.github\.com|developer\.mozilla\.org)\//.test(u),`ficha.js: fonte que não é oficial, ${u}`);

/* ---------- a promessa no código: nada sai do aparelho por conta própria ---------- */
{const html=O('index.html'),csp=/http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)?.[1]||'',regra=k=>(csp.split(';').map(x=>x.trim()).find(x=>x.startsWith(k+' '))||'').slice(k.length+1);
  ok(regra('default-src')==="'self'"&&regra('connect-src')==="'self' https://script.google.com https://script.googleusercontent.com",`orcamento/index.html: o navegador deixa o aplicativo falar com ${regra('connect-src')||'qualquer lugar'}. A promessa é só com a própria página e com o Google da família`);
  const semCanon=html.replace(/<link rel="canonical" href="([^"]+)">/,(t,u)=>u===F.endereco?'':t);ok(semCanon!==html,'orcamento/index.html: falta o endereço oficial (canonical), igual ao de ficha.js');
  ok(!/<(script|link|img|iframe)[^>]+(src|href)="https?:/.test(semCanon),'orcamento/index.html carrega algo de outro site');
  for(const[f,t]of[...fonte,['sw.js',O('sw.js')]]){
    ok(!/sendBeacon|XMLHttpRequest|new WebSocket|EventSource|analytics|gtag\(|plausible|matomo|hotjar|sentry/i.test(t),`orcamento/${f}: tem código que mede uso ou manda dado sem avisar`);
    ok(!/method: ?['"]POST/i.test(t)||f==='ponte.js',`orcamento/${f}: envia dados. Só a ponte, que a família liga, pode enviar`);
    ok(!/\bfetch\(/.test(t)||['mais.js','ponte.js','sw.js'].includes(f),`orcamento/${f}: faz um pedido de rede que a ficha não conta`)}}

/* ---------- dentro do aplicativo: aviso no começo, na tela de instalar e em Dados e privacidade ---------- */
{const m=O('mais.js'),parte=(a,z)=>m.slice(m.indexOf(a),m.indexOf(z,m.indexOf(a)));ok(/FICHA\.aviso\[0\].*FICHA\.aviso\[1\].*#sobre/.test(m),'orcamento/mais.js: o selo de dados mudou');ok(/\$\{selo\(/.test(parte('raiz.COMECO=','FORM.comecar=')),'orcamento/mais.js: o começo perdeu o aviso');ok(/\$\{selo\(/.test(parte('TELAS.instalar=','FACA.instala=')),'orcamento/mais.js: a tela de instalar perdeu o aviso');ok(/\$\{AV\[0\]\}.*\$\{AV\[1\]\}/.test(m)&&/LG\.map/.test(m),'orcamento/mais.js: Dados e privacidade perdeu o aviso ou a LGPD')}

/* ---------- dentro do curso: aviso em todo lugar e uma frase para cada aula ---------- */
{for(const f of['regras','regras-mais','equipe','rede','lar'])require(`../${f}.js`);
  const antes={CURSO:globalThis.CURSO,DOCS:globalThis.DOCS,PLANILHAS:globalThis.PLANILHAS};
  for(const f of['curso','duet','github','seguranca','escritorio','dicas','agentes','cloudflare','autonomos','familia','casa','logistica','minierp','linkedin','instagram','jarvis','investir','bonus'])new Function('window',b.le(f+'.js'))(globalThis);
  const C=globalThis.CURSO,casa=C.assuntos.find(x=>x.id==='casa').aulas;C.assuntos.forEach(s=>s.aulas.forEach(i=>{const a=C.aulas.find(x=>x.id===i);if(a)a.assunto=s.id}));
  globalThis.FICHA=F;globalThis.MARCA=MARCA;require('../aplicativo.js');
  const vistos=[],DOIS=['app-familia-instalar','app-familia-usar'];globalThis.VIDEOS=Object.fromEntries(DOIS.map(id=>[id,{dur:1}]));
  const app={innerHTML:''},no=()=>({innerHTML:'',style:{}}),AP=globalThis.APLICATIVO({C,app,$:no,$$:()=>[],E:s=>String(s),X:{tab:(c,l)=>JSON.stringify([c,l])},copia(){},tv:(h,id)=>vistos.push(id),tempo:s=>s+' s'});Object.assign(globalThis,antes);
  const tem=(s,o)=>{ok(s.includes(a1)&&s.includes(a2),`${o}: falta o aviso de que os dados não são monitorados e a LGPD é respeitada`);ok(s.includes(`href="${MARCA.aplicativo}"`),`${o}: falta o link do aplicativo`);ok(/celular/.test(s)&&/computador/.test(s),`${o}: falta dizer que instala no celular e no computador`);ok(s.includes('orcamento/icones/icone.svg'),`${o}: falta o ícone`)};
  ok(AP.gancho().includes(MARCA.aplicativo)&&AP.gancho().includes('icone.svg'),'ícone do assunto: falta o desenho ou o link');
  // embaixo dos ícones fica só a linha do aviso. Ela começa pelo aplicativo, porque o progresso nas aulas quem administra o curso vê
  ok(/<span>Sobre o aplicativo: os seus dados não são monitorados\. /.test(AP.linha())&&AP.linha().includes(a2),'linha do assunto: falta o aviso de que os dados do aplicativo não são monitorados e a LGPD é respeitada');
  // o cartaz inteiro mora na aula do aplicativo: as 12 chamadas, os dois vídeos e as duas páginas de que o texto da aula fala
  const aula=C.aulas.find(x=>x.id===AP.AULA),cartaz=AP.faixa(aula);
  for(const[,t,r]of F.destaques)ok(cartaz.includes(`href="#aplicativo-${r}"`)&&cartaz.includes(t),`cartaz da aula: falta “${t}”`);
  DOIS.forEach((id,j)=>ok(aula.videos?.[j]?.[0]===id&&cartaz.includes(`data-vd="${j}"`)&&cartaz.includes(`v/${id}.jpg`),`cartaz da aula: falta o vídeo ${id}`));
  for(const x of['Todos os recursos','Como instalar'])ok(cartaz.includes(`>${x}</a>`),`cartaz da aula: o texto da aula cita “${x}”, e o link sumiu`);
  ok(JSON.stringify(Object.keys(AP.NAS_AULAS).sort())===JSON.stringify([...casa].sort()),'aplicativo.js, NAS_AULAS: uma frase para cada aula de “Claude em casa”, sem sobra');
  for(const i of casa){const a=C.aulas.find(x=>x.id===i),t=AP.NAS_AULAS[i];tem(AP.faixa(a),`aula “${a.nome}”`);ok(AP.atalho(a).includes(MARCA.aplicativo),`aula “${a.nome}”: falta o atalho na barra`);ok(t&&/[.]$/.test(t[0])&&telas.has(t[1])&&!NAODEMO.test(t[1]),`aula “${a.nome}”: frase sem ponto final ou tela que não abre no exemplo`)}
  for(const a of C.aulas.filter(x=>!casa.includes(x.id)))ok(!AP.faixa(a)&&!AP.atalho(a),`aula “${a.nome}”: a faixa do aplicativo é só de “Claude em casa”`);
  AP.pagina('aplicativo');tem(app.innerHTML,'página #aplicativo');ok(''+[...vistos].sort()===''+DOIS,'página #aplicativo: faltam os dois vídeos');for(const r of F.recursos){ok(app.innerHTML.includes(`id="aplicativo-${r.id}"`),`página #aplicativo: falta ${r.id}`);for(const x of r.l)ok(app.innerHTML.includes(x),`página #aplicativo: falta “${x}”`)}
  const ix=b.le('index.html');for(const[t,o]of[["cartao).join('')}${x.id===AP.ASSUNTO?AP.gancho():''}",'o ícone depois das aulas'],['AP.linha()','a linha do aviso'],['AP.faixa(a)','a faixa das aulas'],['AP.liga(a)','os vídeos do cartaz'],['AP.atalho(a)','o atalho na barra'],['AP.pagina(h)','a página #aplicativo']])ok(ix.includes(t),`index.html: não usa ${o}`);
  // as imagens que o cartaz mostra existem
  for(const m of new Set((cartaz+app.innerHTML).match(/orcamento\/[\w/]+\.(webp|svg)/g)))ok(fs.existsSync(path.join(b.raiz,m)),`falta a imagem ${m}`)
  // os dois vídeos falam dos dados, e o de uso passa por todos os recursos da ficha
  const rec=id=>new Set(b.R[id].c.flatMap(c=>c.rec||[])),fala=id=>b.R[id].c.flatMap(c=>c.f).join(' ');
  for(const id of DOIS){ok(b.R[id].app&&b.R[id].a===AP.AULA&&b.dupla(id),`vídeo ${id}: precisa mostrar o aplicativo, com os dois professores`);ok(/dados não são monitorados/.test(fala(id))&&/regras da LGPD/.test(fala(id))&&/respeitadas/.test(fala(id)),`vídeo ${id}: falta dizer que os dados não são monitorados e que a LGPD é respeitada`);for(const r of rec(id))ok(ids.includes(r),`vídeo ${id}: recurso ${r}, que não está na ficha`)}
  for(const r of F.recursos)ok(rec(DOIS[1]).has(r.id),`o vídeo ${DOIS[1]} não mostra “${r.t}”. Recurso novo no aplicativo pede cena nova em roteiros.js`);
  // fora das aulas: a ferramenta e o documento que levam ao aplicativo avisam no mesmo quadro ou parágrafo
  const LEVA=/IA-do-Zero-ao-Especialista\/orcamento/,vi={ferramenta:0,documento:0},junto=(x,q,o)=>{const s=JSON.stringify(x);if(LEVA.test(s)){vi[q]++;ok(s.includes(a1)&&s.includes(a2),`${o}: leva ao aplicativo sem o aviso de que os dados não são monitorados e a LGPD é respeitada`)}};
  const vazio=f=>Object.fromEntries(f.cp.map(c=>[c.k,c.tp==='marca'?[]:c.tp==='lista'?[{}]:undefined]));
  for(const f of require('../regras-mais.js').FERRAS)for(const[nome,v]of f.ex){const r=f.faz({...vazio(f),...structuredClone(v)});for(const q of r.bl||[])junto(q,'ferramenta',`ferramenta “${f.n}”, exemplo “${nome}”`)}
  for(const[k,d]of Object.entries(C.docsExtras))for(const q of d.b||[])junto(q,'documento',`documento ${k}`);
  for(const q in vi)ok(vi[q]>0,`nenhum ${q} leva mais ao aplicativo: confira se foi de propósito`)}
module.exports={n,ruim};
if(require.main===module){ruim.forEach(x=>console.log('ERRADO: '+x));console.log(`Ficha do aplicativo: ${n-ruim.length} conferências certas, ${ruim.length} erradas.`);process.exit(ruim.length?1:0)}
