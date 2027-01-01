// CONFERIDOR: diz o que ficou desatualizado no curso e como refazer.
//   node conferir.js                    confere tudo. Sai com erro quando há algo para refazer
//   node conferir.js --fato modelos     mostra onde um fato de ../fatos.js aparece: aulas, vídeos, quizzes, documentos
//   node conferir.js --onde "Girassol"  mostra onde um texto aparece
//   node conferir.js --marcar "motivo"  avisa na página, em cada vídeo desatualizado, até ele ser gravado de novo
//   node conferir.js --selar planilhas  registra as planilhas (planilhas.py já faz isso no fim)
const fs=require('fs'),path=require('path'),b=require('./base.js'),{MARCA,FATOS,R}=b,[,,op,arg]=process.argv;
globalThis.window=globalThis;
const RG=require('../regras.js'),RM=require('../regras-mais.js'),VT=require('../vitrine.js');require('../equipe.js');require('../rede.js');require('../lar.js');require('../passo.js');require('../erp.js');require('../monte.js');require('../redes.js');require('../frete.js');require('../assistente.js'); // antes das aulas: a tabela de bolso nasce das regras, e estes arquivos põem as ferramentas deles na Bancada
const carrega=()=>{for(const f of['curso','duet','github','seguranca','escritorio','dicas','agentes','cloudflare','autonomos','familia','casa','logistica','minierp','linkedin','instagram','jarvis','investir','bonus','planilhas','docs'])new Function('window',b.le(f+'.js'))(globalThis);return MARCA.aplica({CURSO:globalThis.CURSO,DOCS:globalThis.DOCS,PLANILHAS:globalThis.PLANILHAS})};
const pronto=carrega(),C=pronto.CURSO,D=pronto.DOCS,ids=C.aulas.map(a=>a.id);
const inteira=(s,o='u')=>new RegExp('(?<![\\p{L}\\p{N}_])(?:'+s+')(?![\\p{L}\\p{N}_])',o),lit=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// todo texto do curso, com o lugar onde ele está
const textos=(K,V)=>{const l=[],anda=(x,onde,parte)=>{if(typeof x==='string')l.push([onde,parte,x]);else if(x&&typeof x==='object')for(const k in x)anda(x[k],onde,parte||(isNaN(k)?k:''))};
  K.CURSO.aulas.forEach(a=>anda(a,'aula '+a.id));
  for(const k of['assuntos','trilhas','guia','desafio','glossario','degraus','ideias','bancos','catalogo','novidades'])for(const i in K.CURSO[k])anda(K.CURSO[k][i],k==='bancos'?'pedidos prontos '+i:`${k} ${isNaN(i)?i:+i+1}`);
  for(const i in K.DOCS)anda(K.DOCS[i],'documento '+i);
  for(const i in K.PLANILHAS)anda(K.PLANILHAS[i],'planilha '+i);
  for(const i in V)V[i].c.forEach((c,n)=>anda([c.d,c.f,c.p],'vídeo '+i,'cena '+(n+1)));
  anda(MARCA.aplica(structuredClone(FATOS.grupos)),'página de fatos');VT.itens.forEach(x=>anda(x,'lista do mês, '+x.id));anda([VT.criterios,VT.limite,VT.fora,VT.hist,VT.P.criterios,VT.P.limite,VT.P.fora,VT.P.LIC],'lista do mês, página');return l};
const acha=(testes)=>{const g={};textos(pronto,R).forEach(([o,p,s],i)=>{for(const r of testes){const m=s.match(r);if(m){const k=Math.max(0,m.index-32);(g[o]=g[o]||[]).push(`${p?p+': ':''}…${s.slice(k,m.index+m[0].length+44).replace(/\s+/g,' ')}…`);break}}});return g};
// as ferramentas são programas: aqui a busca é linha por linha
const FER=['regras.js','regras-mais.js','bancada.js','equipe.js','vitrine.js','lista.js','agentes.js','projetos.js','rede.js','cloudflare.js','investir.js','jarvis.js','instagram.js','linkedin.js','logistica.js','minierp.js','erp.js','lar.js','passo.js','monte.js','redes.js','frete.js','assistente.js','autonomos.js'],achaFer=(testes,g)=>{for(const f of FER)b.le(f).split('\n').forEach((s,i)=>{for(const r of testes){const m=s.match(r);if(m){const k=Math.max(0,m.index-32);(g['ferramentas, '+f]=g['ferramentas, '+f]||[]).push(`linha ${i+1}: …${s.slice(k,m.index+m[0].length+44).trim()}…`);break}}});return g};
const mostra=g=>{const k=Object.keys(g);if(!k.length)return console.log('Nada encontrado.');for(const o of k){console.log('\n'+o);[...new Set(g[o])].slice(0,6).forEach(x=>console.log('   '+x));if(g[o].length>6)console.log(`   e mais ${g[o].length-6}`)}
  const v=[...new Set(k.filter(x=>x.startsWith('vídeo ')).map(x=>x.slice(6)))];console.log(`\n${k.length} lugares.`+(v.length?` Vídeos: ${v.join(', ')}`:' Nenhum vídeo.'))};

if(op==='--onde'){const t=[new RegExp(lit(arg||''),'iu')];mostra(achaFer(t,acha(t)));process.exit()}
if(op==='--fato'){const g=FATOS.grupos.find(x=>x.id===arg);if(!g){console.log('Fatos: '+FATOS.grupos.map(x=>x.id).join(', '));process.exit(1)}
  const donos={modelos:/^(opus|fable|sonnet|haiku|mythos|id-|api-)/,lojas:/^(play|apple)-/,github:/^gh-/,duet:/^duet-/,anpd:/^anpd-/},fi=Object.keys(FATOS.fichas).filter(k=>donos[g.id]?.test(k));
  console.log(`${g.t}. Conferido em ${g.visto}. Fontes: ${g.fonte.map(x=>x[1]).join(' ')}`);
  if(fi.length)console.log('Fichas (mude em fatos.js, e o curso inteiro acompanha): '+fi.map(k=>`{${k}} = ${FATOS.fichas[k]}`).join('; '));
  console.log('Aulas que dependem dele: '+g.usa.join(', '));
  const t=g.procura.map(x=>new RegExp(x,'iu')),r=acha(t);delete r['página de fatos'];mostra(achaFer(t,r));process.exit()}
if(op==='--selar'){const S=b.SELOS();S.planilhas={em:b.hoje(),fonte:b.arquivo('kit/planilhas.py'),saida:b.arquivo('planilhas.js')};b.gravaSelos(S);console.log('Planilhas registradas.');process.exit()}

const S=b.SELOS(),erros=[],avisos=[],bom=[],erro=(t,l,f)=>l.length?erros.push([t,l,f]):0,ok=(t,l)=>{if(!l.length)bom.push(t)};
// 1. vídeos e capas
const ruins=Object.keys(R).map(id=>[id,b.mudou(id,S.videos[id])]).filter(x=>x[1].length),lr=ruins.map(x=>x[0]),so=lr.length<Object.keys(R).length?`SO=${lr.join(',')} `:'';
if(op==='--marcar'){fs.writeFileSync(path.join(b.raiz,'videos.js'),b.indice(S,arg||1));console.log(lr.length?`Aviso ligado em ${lr.length} vídeos: ${lr.join(', ')}`:'Nenhum vídeo desatualizado: os avisos saíram.');process.exit()}
erro('Vídeos para gravar de novo',ruins.map(([id,m])=>`${id}: ${m.join('; ')}`),['Dentro de kit/:',...(ruins.length&&ruins.every(([id,m])=>R[id].app&&m.length===1&&/^o aplicativo mudou/.test(m[0]))?['   Só o aplicativo mudou: comece por gerar.js. Se as telas do vídeo saírem iguais, ele renova o selo, sem voz e sem gravar']:[`   ${so}python voz.py <modelos> <audio>`]),`   ${so}node gerar.js <audio>`,'   node gerar.js indice <audio>','Enquanto não grava, avise na página: node conferir.js --marcar']);
ok(`${Object.keys(R).length} vídeos e capas em dia com os roteiros`,ruins);
const sobra=fs.existsSync(path.join(b.raiz,'v'))?fs.readdirSync(path.join(b.raiz,'v')).filter(f=>!R[f.replace(/\.\w+$/,'')]):[];erro('Arquivos em v/ que nenhum roteiro usa',sobra);
// 2. índice dos vídeos
const velho=b.le('videos.js'),x=/"x":("(?:[^"\\]|\\.)*")/.exec(velho),certo=velho===b.indice(S,x?JSON.parse(x[1]):1);erro('Índice dos vídeos',certo?[]:['videos.js não é o que os roteiros e os selos dizem'],['Dentro de kit/: node gerar.js indice']);ok('videos.js confere com roteiros e selos',certo?[]:[1]);
// 3. planilhas e cópias
const pl=[];if(!S.planilhas.fonte)pl.push('as planilhas ainda não têm registro');else{if(S.planilhas.fonte!==b.arquivo('kit/planilhas.py'))pl.push('planilhas.py mudou depois que as planilhas foram feitas');if(S.planilhas.saida!==b.arquivo('planilhas.js'))pl.push('planilhas.js não é o que o programa gerou')}
erro('Planilhas para refazer',pl,['Dentro de kit/: python planilhas.py <pasta-temporária>']);ok('Planilhas em dia. Documentos do Word e certificado são montados na hora, a partir do texto atual',pl);
const cop=[['palco.html','palco.txt'],['palco-papel.html','palco-papel.txt'],['voz.py','voz.txt'],['ouve.py','ouve.txt'],['sons.py','sons.txt'],['planilhas.py','planilhas.txt']].filter(([a,c])=>b.tem('kit/'+c)&&b.arquivo('kit/'+a)!==b.arquivo('kit/'+c)).map(([a,c])=>`kit/${c} está diferente de kit/${a}`);erro('Cópias em texto',cop,['Copie de novo o arquivo original por cima do .txt']);
// imagem de prévia do link, e quem aponta para ela
const pv=[],sp=S.previa||{};if(!b.tem('previa.png'))pv.push('previa.png não existe');else{if(sp.fonte!==require('./previa.js').fonte())pv.push('o nome, a frase ou um desenho mudou depois que previa.png foi feita');if(sp.saida!==b.arquivo('previa.png'))pv.push('previa.png não é a que o programa fez')}
erro('Imagem de prévia do link',pv,['Dentro de kit/: node previa.js']);ok('Imagem de prévia do link em dia',pv);
// telas do aplicativo da família: na aula dele, no cartaz e na página #aplicativo
const tl=[],st=S.telas||{},TL=require('./telas.js');if(st.fonte!==TL.fonte())tl.push('o aplicativo mudou depois que as telas foram fotografadas');if(st.saida!==TL.saida())tl.push('as imagens em orcamento/telas não são as que o programa fez');
erro('Telas do aplicativo da família',tl,['Dentro de kit/: node telas.js']);ok('Telas do aplicativo da família em dia',tl);
// 4. nomes antigos e empresas reais, em todo arquivo de texto
const arqs=[],lista=(p='')=>{for(const f of fs.readdirSync(path.join(b.raiz,p),{withFileTypes:true})){const q=p?p+'/'+f.name:f.name;if(f.isDirectory()){if(!/^(v|\.git|node_modules|vendor)$/.test(f.name))lista(q)}else if(/\.(js|html|md|gs|txt|py|json|yml)$|^(LICENSE|NOTICE)$/.test(f.name)&&q!=='marca.js')arqs.push(q)}};lista();
const nomes=[];for(const n of[...MARCA.antigos,...MARCA.semCaso]){const r=inteira(lit(n));for(const f of arqs)if(r.test(b.le(f)))nomes.push(`“${n}” ainda está em ${f}`)}
erro('Nomes que não podem aparecer',nomes,['A lista fica em marca.js: antigos e semCaso']);ok('Nenhum nome antigo e nenhuma empresa real nos casos',nomes);
// toda família cabe: nada supõe marido e esposa, nem papel de homem ou de mulher. Os testes e o guia citam as palavras de propósito
const papel=[],PAPEL=/(?<![\p{L}\p{N}])(?:maridos?|espos[ao]s?|dona de casa|donas de casa|chefe d[ea] (?:família|casa)|(?:pai|mãe) de família)(?![\p{L}\p{N}])/giu;for(const f of arqs)if(!/^kit\/(?:.*\.teste\.js|conferir\.js|LEIA\.txt)$/.test(f)){const m=b.le(f).match(PAPEL);if(m)papel.push(`${f}: “${[...new Set(m)].join('”, “')}”`)}
erro('Palavra que supõe quem é quem na família',papel,['Diga o nome, “a outra pessoa” ou “quem divide as contas”. Veja "Toda família cabe" em LEIA.txt']);ok('Nenhum texto supõe marido, esposa ou papel na família',papel);
// 5. fato que muda dentro de vídeo
const fala=[];for(const id in R)R[id].c.forEach((c,i)=>{const t=JSON.stringify([c.d,c.f,c.p||0]),m=t.match(/US\$ ?\d[\d.,]*|(?:Opus|Fable|Sonnet|Haiku) \d[\d.]*|(?<![\p{L}\p{N}])(?:plano (?:Free|Pro|Max|Ultra|Team|Enterprise)|Enterprise)(?![\p{L}\p{N}])/u);if(m)fala.push(`${id}, cena ${i+1}: “${m[0]}”`)});
erro('Preço, versão ou plano dentro de vídeo',fala,['Tire do roteiro e aponte para a página “Preços e limites”']);ok('Nenhum vídeo fala preço, versão de modelo ou plano',fala);
// letra com acento, sozinha entre dois sinais: a voz diz o nome do acento (“É: eu devo?” vira “É agudo”)
const soltas=[];for(const id in R)R[id].c.forEach((c,i)=>c.f.forEach(f=>{const m=f.match(/(?:^|[.:;,!?…] )[ÀÁÂÃÉÊÍÓÔÕÚ](?=[:;,.!?…])/iu);if(m)soltas.push(`${id}, cena ${i+1}: “${f.slice(Math.max(0,m.index-20),m.index+30)}”`)}));
erro('Letra solta que a voz lê errado',soltas,['Junte a letra com outra palavra, sem sinal depois dela']);
// 6. estrutura
const F=b.icones(),e=[],conta={};C.assuntos.forEach(a=>a.aulas.forEach(i=>{conta[i]=(conta[i]||0)+1;if(!ids.includes(i))e.push(`assunto ${a.id}: a aula ${i} não existe`)}));
C.aulas.forEach(a=>{const p=t=>e.push(`aula ${a.id}: ${t}`);if(conta[a.id]!==1)p('precisa estar em um assunto, e só um');if(!F[a.icone])p(`o desenho ${a.icone} não existe`);for(const t of['teoria','exemplo'])if(!R[`${a.id}-${t}`])p('falta o vídeo de '+t);(a.docs||[]).forEach(d=>D[d]||p(`o documento ${d} não existe`));
  const mais=(a.videos||[]).map(v=>v[0]);mais.forEach(i=>R[i]?.a===a.id||p(`o vídeo ${i} não existe ou é de outra aula`));for(const i in R)if(R[i].a===a.id&&![a.id+'-teoria',a.id+'-exemplo',...mais].includes(i))p(`o vídeo ${i} está gravado, e a aula não mostra`);
  if(a.quiz?.length!==5||a.quiz.some(q=>q[1].length!==3||!q[2]))p('o quiz precisa de 5 perguntas, com 3 opções e explicação');if(!a.ex)p('falta o exercício');if(!a.fonte?.length||a.fonte.some(f=>!/^https:\/\//.test(f[1])))p('fonte sem link')});
for(const id in R){if(R[id].a!=='boasvindas'&&!ids.includes(R[id].a))e.push(`vídeo ${id}: a aula ${R[id].a} não existe`);if(!F[R[id].i])e.push(`vídeo ${id}: o desenho ${R[id].i} não existe`);if(!MARCA.pessoas[R[id].v])e.push(`vídeo ${id}: ninguém apresenta (${R[id].v})`)}
C.trilhas.forEach(t=>t[2].forEach(i=>ids.includes(i)||e.push(`trilha ${t[0]}: a aula ${i} não existe`)));[['guia',2],['desafio',2],['glossario',2]].forEach(([k,n])=>C[k].forEach(g=>ids.includes(g[n])||e.push(`${k}: a aula ${g[n]} não existe`)));FATOS.grupos.forEach(g=>g.usa.forEach(i=>ids.includes(i)||e.push(`fatos ${g.id}: a aula ${i} não existe`)));
textos(pronto,R).forEach(([o,p,s])=>{const m=s.match(/\{(curso|teoria|exemplo|[a-z]+-[a-z-]+|opus|fable|sonnet|haiku|mythos)\}/);if(m)e.push(`${o}: a ficha ${m[0]} não existe em marca.js nem em fatos.js`)});
// a página carrega todos os programas, e só os que existem
{const pg=[...b.le('index.html').matchAll(/<script src="([\w-]+\.js)(?:\?v=\w+)?">/g)].map(m=>m[1]),dir=fs.readdirSync(b.raiz).filter(f=>f.endsWith('.js'));pg.filter(f=>!dir.includes(f)).forEach(f=>e.push(`index.html carrega ${f}, que não existe`));dir.filter(f=>!pg.includes(f)).forEach(f=>e.push(`${f} não é carregado em index.html`));
 for(const f of[...dir,'index.html'])if(/\(\?<[=!]/.test(b.le(f)))e.push(`${f}: usa “(?<=” ou “(?<!” em uma busca. O Safari de iPhones antigos não entende, e a página inteira para`);
 // ferramentas: identificador único, aula que existe e links com destino
 const fs1=['modelos',...RM.FERRAS.map(f=>f.id)],alvo={aula:ids,bancada:fs1,doc:Object.keys(D),fato:FATOS.grupos.map(g=>g.id),assunto:C.assuntos.map(a=>a.id),lista:['agentes','projetos','equipe',...VT.itens.map(x=>x.id)]};if(new Set(fs1).size!==fs1.length)e.push('duas ferramentas com o mesmo id');
 RM.FERRAS.forEach(f=>[f.aula,...(f.mais||[])].forEach(i=>ids.includes(i)||e.push(`ferramenta ${f.id}: a aula ${i} não existe`)));
 for(const f of[...FER,'familia.js','casa.js'])for(const m of b.le(f).matchAll(/#(aula|bancada|doc|fato|assunto|lista)-([a-z][a-z0-9-]*)(?!\$)/g))if(!alvo[m[1]].includes(m[2]))e.push(`${f}: o link ${m[0]} não leva a lugar nenhum`)}
erro('Estrutura do curso',e);ok(`${C.aulas.length} aulas em ${C.assuntos.length} assuntos, ${Object.keys(D).length} arquivos e ${C.desafio.length} perguntas no desafio, sem ponta solta`,e);
// 7. números e nome nos textos fixos
const T={aulas:C.aulas.length,assuntos:C.assuntos.length,'v[ií]deos|videoaulas':Object.keys(R).length,arquivos:Object.keys(D).length,ferramentas:RM.FERRAS.length+1},fx=[];
for(const f of['index.html','README.md','acesso/LEIA.md','acesso/CLOUDFLARE.md','kit/LEIA.txt','LICENSE','CREDITOS.md'])if(b.tem(f)){const s=b.le(f);if(!s.toLowerCase().includes(MARCA.curso.toLowerCase()))fx.push(`${f}: falta o nome do curso`);if(/^(index|README)/.test(f))for(const[k,n]of Object.entries(T)){const m=s.match(new RegExp('(\\d+) (?:'+k+')'));if(m&&+m[1]!==n)fx.push(`${f}: diz “${m[0]}”, e o certo é ${n}`)}}
if(b.tem('README.md')){if(!b.le('README.md').includes(MARCA.site))fx.push('README.md: falta o endereço do site');if(!b.le('index.html').includes(`property="og:image" content="${MARCA.site}previa.png"`))fx.push('index.html: a prévia do link não aponta para '+MARCA.site+'previa.png')}
if(!b.le('index.html').includes('rel="artifact-thumbnail" href="previa.png"'))fx.push('index.html: falta a linha da imagem de prévia, artifact-thumbnail');
for(const f of['LICENSE','README.md'])if(b.tem(f)&&!b.le(f).includes(MARCA.direitos))fx.push(`${f}: falta a linha “${MARCA.direitos}”`);
// o serviço da planilha manda convites com o endereço do site, e o painel aponta para um título do guia
if(b.tem('acesso/Codigo.gs')){const g=b.le('acesso/Codigo.gs'),guia=b.le('acesso/LEIA.md'),v=/const VERSAO = (\d+)/.exec(g)?.[1];
  for(const[k,x]of[['SITE',MARCA.site],['CURSO',MARCA.curso]]){const m=new RegExp(`const ${k} = '([^']*)'`).exec(g);if(m?.[1]!==x)fx.push(`acesso/Codigo.gs: ${k} diz “${m?m[1]:'nada'}”, e em marca.js é “${x}”`)}
  if(!guia.includes(`Versão ${v}.`))fx.push(`acesso/LEIA.md: falta dizer que o endereço responde “Versão ${v}.”`);
  const t=[...guia.matchAll(/^#+ (.+)$/gm)].map(m=>m[1].toLowerCase().replace(/[^\p{L}\p{N} -]/gu,'').replace(/ /g,'-'));for(const m of b.le('acesso.js').matchAll(/GUIA\+'#([\w-]+)'/g))if(!t.includes(m[1]))fx.push(`acesso/LEIA.md: falta o título que o painel abre, #${m[1]}`)}
// a planilha de acesso: o código de verdade, em um Google simulado. Só no repositório, onde ele mora
if(b.tem('acesso/servico.teste.js')){const pl=[];let t;try{t=require('../acesso/servico.teste.js');t.ruim.slice(0,20).forEach(x=>pl.push(x))}catch(x){pl.push(`servico.teste.js: parou no meio (${x.message})`)}erro('Planilha de acesso',pl,['As regras moram em acesso/Codigo.gs. Depois de mudar: node servico.teste.js, dentro de acesso/']);ok(`Código da planilha de acesso provado em um Google simulado, com ${t?.n} situações`,pl)}
erro('Textos fixos',fx,['Nome e números também ficam escritos no começo do index.html, no README.md e nos avisos']);ok('Nome, autoria, números, prévia do link e endereço dos convites certos nos textos fixos',fx);
// 8. aula "Modelos e esforço": sempre com todos os modelos e todos os níveis de fatos.js, e as regras das ferramentas em dia
const me=[],am=C.aulas.find(a=>a.id==='modelos'),NM=FATOS.motores.map(m=>m.nome),NV=FATOS.niveis.map(n=>n[0]),falta=(onde,l)=>l.forEach(x=>me.push(`${onde}: falta ${x}`)),fora=(t,l)=>l.filter(x=>!inteira(lit(x)).test(t));
// modelo novo: primeiro diz o que falta cadastrar
const cad=FATOS.motores.flatMap(m=>[[FATOS.fichas[m.k],`fichas: ${m.k}, com a versão`],[FATOS.fichas['id-'+m.k],`fichas: id-${m.k}`],[FATOS.apiN[m.k],`preço na API (const api): ${m.k}`],[RG.MAPA[m.k],`regras.js, MAPA: ${m.k}`],[RG.POR[m.k],`regras.js, POR: ${m.k}`]].filter(x=>!x[0]).map(x=>`${m.nome}: falta cadastrar em ${x[1]}`));me.push(...cad);
{const c=RG.cobre(),LB=am.lab.casos,cb=(k,n)=>n.filter((_,i)=>!LB.some(x=>i>=x[k][0]&&i<=x[k][1])),gr=id=>JSON.stringify(FATOS.grupos.find(g=>g.id===id).lin);
 falta('tabela de tarefas (regras.js)',[...c.modelos,...c.niveis]);falta('mapa (regras.js)',FATOS.motores.filter(m=>RG.MAPA[m.k]?.filter(Boolean).length!==NV.length).map(m=>m.nome));
 falta('fichas da aula',FATOS.motores.filter(m=>!am.fichas.some(f=>f[0]===FATOS.fichas[m.k])).map(m=>m.nome));falta('pontos “Como pedir ao…”',NM.filter(n=>!am.pontos.some(p=>p[0]==='Como pedir ao '+n)));
 falta('laboratório da aula',[...cb(1,NM),...cb(2,NV)]);falta('tabela de modelos (fatos.js)',FATOS.motores.filter(m=>!gr('modelos').includes(MARCA.aplica([`{${m.k}}`])[0])&&!gr('modelos').includes(`{${m.k}}`)).map(m=>m.nome));falta('tabela de níveis (fatos.js)',fora(gr('esforco'),NV));
 for(const x of LB){const y=RG.entende(x[0]),t=y.tipo&&RG.tipo(y.tipo),d=t&&RG.decide(t,y.aj);if(!d||d.i<x[1][0]||d.i>x[1][1]||d.e<x[2][0]||d.e>x[2][1])me.push(`laboratório: a ferramenta discorda do gabarito em “${x[0]}”`)}
 const V=R['modelos-teoria'].c;falta('vídeo modelos-teoria',fora(JSON.stringify(V),[...NM,...NV]));for(const l of V.flatMap(x=>x.k==='tabela'?x.d[1]:[])){const m=FATOS.motores.find(m=>m.nome===l[0]);if(m&&l[1]!==NV[m.padrao])me.push(`vídeo modelos-teoria: diz que o ${m.nome} começa no ${l[1]}, e fatos.js diz ${NV[m.padrao]}`)}
 for(const l of R['modelos-tarefas'].c.flatMap(x=>x.k==='tabela'?x.d[1]:[])){const y=RG.entende(l[0]),t=y.tipo&&RG.tipo(y.tipo),d=t&&RG.decide(t,y.aj),r=d&&`${RG.nome(d.m)}, ${NV[d.e]}`;if(r!==l[1])me.push(`vídeo modelos-tarefas: “${l[0]}” diz ${l[1]}, e a ferramenta indica ${r||'nada'}`)}
 for(const n of['regras.teste.js','regras-mais.teste.js','rede.teste.js','orcamento.teste.js','concilia.teste.js','contracheque.teste.js','casa.teste.js','ponte.teste.js','google.teste.js','ficha.teste.js','marca.teste.js','faixas.teste.js','relogio.teste.js','apresenta.teste.js','certificado.teste.js','assistente.teste.js','frete.teste.js','redes.teste.js','monte.teste.js']){let t;try{t=require('./'+n)}catch(x){me.push(`${n}: parou no meio (${x.message})`);continue}t.ruim.slice(0,8).forEach(x=>me.push(`${n}: ${x}`))}}
erro('Modelos, esforço e ferramentas',me,['Os modelos e os níveis moram em fatos.js (motores e niveis). As tarefas, o mapa e as perguntas, em regras.js.','A aula fica em curso.js, id "modelos". Depois de mudar: node regras.teste.js, node regras-mais.teste.js e node rede.teste.js. O dinheiro da família: node orcamento.teste.js, node concilia.teste.js, node casa.teste.js e node ponte.teste.js. O que o curso diz do aplicativo, o aviso e a LGPD: orcamento/ficha.js e node ficha.teste.js. A regra do certificado e a 2ª via: paginas.js e node certificado.teste.js']);
ok(`${NM.length} modelos e ${NV.length} níveis de esforço em toda a aula, nos vídeos e na ferramenta. ${RM.FERRAS.length+1} ferramentas com as regras testadas`,me);
// 8b. lista do mês: as regras da lista, da equipe e das duas ferramentas. O radar (radar.js) olha as fontes na internet; aqui só se olha o que está no curso
const lm=[],nomes1=C.aulas.map(a=>a.nome);{let t;try{t=require('./vitrine.teste.js');t.ruim.slice(0,20).forEach(x=>lm.push(x))}catch(x){lm.push(`vitrine.teste.js: parou no meio (${x.message})`)}
 textos(pronto,R).forEach(([o,p,s])=>{for(const m of s.matchAll(/\baulas? “([^”]+)”/g))if(!nomes1.includes(m[1])&&!/^novidades/.test(o))lm.push(`${o}: cita a aula “${m[1]}”, que não existe com esse nome`)});
 // o vídeo ensina a escolher. Nome de skill ou de agente muda todo mês e não entra na gravação
 const prop=VT.itens.filter(x=>!x.inst?.casa&&x.id!=='embutidos'&&/[ -]|[A-Z].*[A-Z]/.test(x.n)).map(x=>x.n);for(const id in R)for(const c of R[id].c){const t=JSON.stringify([c.d,c.f,c.p||0]);for(const n of prop)if(inteira(lit(n)).test(t))lm.push(`vídeo ${id}: fala “${n}”, que pode sair da lista no mês que vem`)}}
erro('Lista do mês',lm,['As skills e os agentes moram em vitrine.js, os projetos em projetos.js e a equipe em equipe.js. Depois de mudar: node vitrine.teste.js']);ok(`Lista do mês com ${VT.itens.length} itens, revista em ${VT.visto}, e equipe da casa com as regras testadas`,lm);
if(VT.vencida())avisos.push(`lista do mês: revista há ${VT.idade(VT.visto)} dias. Rode node radar.js e siga “A lista do mês”, em LEIA.txt`);
// 8c. páginas públicas: as que a busca encontra saem dos dados do curso. Mudou aula, tempo ou texto, elas precisam ser montadas de novo
{const AP=require('./apresenta.js'),r=AP.confere();if(AP.dados().n.ferramentas!==RM.FERRAS.length+1)r.paginas.push(`a conta das ferramentas: ${AP.dados().n.ferramentas}, e o curso tem ${RM.FERRAS.length+1}`);
erro('Páginas públicas',r.paginas,['Rode node apresenta.js. Os textos moram em apresenta-textos.js']);erro('Prévias do link das páginas públicas',r.imagens,['Rode node apresenta.js imagens']);if(!r.paginas.length&&!r.imagens.length)ok(`${AP.paginas().lista.length} páginas públicas, o mapa do site e as prévias do link batem com o curso`,[])}
// 9. fatos com data
FATOS.grupos.forEach(g=>{const n=FATOS.idade(g.visto);if(n>FATOS.validade)avisos.push(`${g.id}: conferido há ${n} dias. Fonte: ${g.fonte[0][1]}`)});
// os botões de instalar mudam de nome: a ficha do aplicativo também tem data
{const FA=require('../orcamento/ficha.js'),n=FATOS.idade(FA.visto);if(n>FATOS.validade)avisos.push(`aplicativo da família: passos de instalar e LGPD conferidos há ${n} dias. Fontes e data (visto) em orcamento/ficha.js`)}if(!avisos.length)bom.push(`Preços, planos e prazos conferidos há menos de ${FATOS.validade} dias (o mais antigo é de ${FATOS.visto})`);

const gh=process.env.GITHUB_ACTIONS;console.log(`${MARCA.curso}: conferência de ${b.hoje()}\n`);bom.forEach(t=>console.log('  em dia    '+t));
erros.forEach(([t,l,f])=>{console.log(`\n  REFAZER   ${t} (${l.length})`);l.slice(0,90).forEach(i=>console.log('     '+i));(f||[]).forEach(i=>console.log('     > '+i));if(gh)console.log(`::error::${t}: ${l.length}`)});
if(avisos.length){console.log(`\n  CONFERIR  Fatos com mais de ${FATOS.validade} dias (${avisos.length})`);avisos.forEach(i=>console.log('     '+i));console.log('     > Abra a fonte, corrija fatos.js, troque a data em "visto" e rode --fato <id> para achar os textos');if(gh)console.log(`::warning::${avisos.length} fatos com mais de ${FATOS.validade} dias`)}
console.log(erros.length?'\nHá mídia ou texto desatualizado.':'\nTudo em dia.');process.exit(erros.length?1:0);
