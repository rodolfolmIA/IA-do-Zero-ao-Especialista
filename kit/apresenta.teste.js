// PROVA DAS PÁGINAS PÚBLICAS: node apresenta.teste.js
// Olha o que a busca lê (título, descrição, endereço, dados estruturados, mapa), o que a pessoa lê (números, links, imagens) e o que não pode sair (quiz, gabarito, e-mail, planilha)
const fs=require('fs'),path=require('path'),b=require('./base.js'),A=require('./apresenta.js'),{MARCA}=b,{X,SITE,T}=A;
let ok=0;const er=[],certo=(x,m)=>x?ok++:er.push(m);
const D=A.dados(),C=D.C,P=A.paginas(),F=P.arquivos,htmls=Object.entries(F).filter(([f])=>f.endsWith('.html'));
const des=s=>s.replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(n)),visivel=h=>des(h.replace(/<span class="nb">([^<]*)<\/span>/g,'$1').replace(/<(style|script|svg|head)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ');
const plano=s=>MARCA.texto(String(s)).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(),base=new URL(SITE).pathname;
const existe=f=>f in F||b.tem(f)||A.cartoes().some(c=>c.saida===f);

/* ---------- uma por uma ---------- */
const tit={},dsc={};
for(const[f,h]of htmls){const perdida=f==='404.html',pasta=path.posix.dirname(f),um=(r,n,m)=>certo((h.match(r)||[]).length===n,`${f}: ${m}`),pega=r=>des(h.match(r)?.[1]||'');
  const t=pega(/<title>([^<]*)</),d=pega(/name="description" content="([^"]*)"/),txt=visivel(h);
  um(/<h1[ >]/g,1,'precisa de um h1, e só um');um(/<main /g,1,'precisa de um main');certo(/<html lang="pt-BR">/.test(h),f+': idioma');
  certo(t.length>=20&&t.length<=60,`${f}: título com ${t.length} letras, “${t}”`);certo(!tit[t],`${f}: título repetido de ${tit[t]}`);tit[t]=f;
  if(perdida){certo(/name="robots" content="noindex"/.test(h),f+': precisa de noindex');certo(!/rel="canonical"/.test(h),f+': não leva canonical')}
  else{certo(d.length>=70&&d.length<=155,`${f}: descrição com ${d.length} letras`);certo(!dsc[d],`${f}: descrição repetida de ${dsc[d]}`);dsc[d]=f;
    certo(pega(/rel="canonical" href="([^"]*)"/)===SITE+pasta+'/',f+': canonical diferente do endereço');certo(pega(/property="og:url" content="([^"]*)"/)===SITE+pasta+'/',f+': og:url diferente do endereço');certo(!/noindex/.test(h),f+': não pode levar noindex');
    const img=pega(/property="og:image" content="([^"]*)"/);certo(img.startsWith(SITE)&&existe(img.slice(SITE.length)),f+': a imagem da prévia não existe');certo(pega(/property="og:image:alt" content="([^"]*)"/).length>30,f+': falta a descrição da prévia')}
  for(const[,j]of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){let g;try{g=JSON.parse(j)['@graph']}catch(e){er.push(`${f}: dados estruturados com erro (${e.message})`);continue}
    const m=g.find(x=>x['@type']==='BreadcrumbList');certo(m&&m.itemListElement.every((x,i)=>x.position===i+1&&x.item.startsWith(SITE))&&m.itemListElement.at(-1).item===SITE+pasta+'/',f+': caminho da página nos dados estruturados');
    certo(!/FAQPage|aggregateRating|"review/.test(j),f+': dado estruturado que não vale ou que seria inventado')}
  // ordem dos títulos, campos das imagens, âncoras e nomes únicos
  let n=0;for(const[,k]of h.matchAll(/<h([1-4])[ >]/g)){certo(+k<=n+1,`${f}: título de nível ${k} depois do nível ${n}`);n=+k}
  for(const[i]of h.matchAll(/<img [^>]*>/g))certo(/ alt="[^"]{15,}"/.test(i)&&/ width="\d+"/.test(i)&&/ height="\d+"/.test(i),`${f}: imagem sem descrição ou sem tamanho: ${i.slice(0,80)}`);
  const nomes=[...h.matchAll(/ id="([^"]+)"/g)].map(x=>x[1]);certo(new Set(nomes).size===nomes.length,f+': id repetido');for(const[,i]of h.matchAll(/<use href="#([^"]+)"/g))certo(nomes.includes(i),`${f}: desenho ${i} não está na página`);
  // links: por dentro, o arquivo existe; por fora, só as fontes dos fatos
  for(const[,k,u]of h.matchAll(/ (href|src|poster)="([^"]+)"/g)){const v=des(u);if(/^data:/.test(v))continue;
    if(v[0]==='#'){certo(v==='#privacidade'||nomes.includes(v.slice(1)),`${f}: âncora ${v} não existe`);continue}
    if(/^https?:/.test(v)){certo(v.startsWith(SITE)||k==='href',`${f}: pede ${v} a outro endereço`);continue}
    let q=v.split(/[?#]/)[0];q=q.startsWith(base)?q.slice(base.length):path.posix.normalize(pasta+'/'+q);q=q.replace(/^\.\/?$/,'');if(q===''||q.endsWith('/'))q+='index.html';certo(!q.startsWith('..')&&existe(q),`${f}: o link ${v} não leva a lugar nenhum (${q})`)}
  const fora=[...h.matchAll(/<a href="(https?:[^"]+)"/g)].map(x=>des(x[1])).filter(u=>!u.startsWith(SITE)),fontes=[...Object.values(X.ASSUNTOS),X.METODO,X.MINI].flatMap(a=>(a.fontes||[]).map(x=>T(x[1])));fora.forEach(u=>certo(fontes.includes(u),`${f}: link para fora que não é fonte: ${u}`));
  // a política da página aceita exatamente o programa que ela leva
  const js=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]),sha=x=>require('crypto').createHash('sha256').update(x).digest('base64');certo(js.length===1&&h.includes(`'sha256-${sha(js[0])}'`),f+': o programa não bate com a política da página');certo(!/ on[a-z]+="/.test(h),f+': programa dentro de uma marca');
  // texto
  certo(!/[{}]/.test(txt),`${f}: ficha sem valor: ${(txt.match(/.{20}[{}].{20}/)||[])[0]}`);certo(!/undefined|NaN|\[object/.test(h),f+': valor perdido');certo(!/[–—]/.test(txt+t+d),`${f}: travessão em “${(txt.match(/.{20}[–—].{20}/)||[])[0]}”`);certo(!/→|·|•/.test(txt),f+': seta ou ponto no meio');
  certo(!/[\w.+-]+@[\w-]+\.\w{2,}/.test(h)&&!/docs\.google\.com|script\.google|drive\.google|claude\.ai\/artifact/.test(h),f+': e-mail, planilha ou endereço que não pode sair');
  certo(Buffer.byteLength(h)<=100*1024,`${f}: passa de 100 KB`);if(!perdida)certo(txt.length>1500,f+': pouco texto');
  if(f.startsWith('aplicativo')||f.startsWith('metodo'))certo(/não são monitorados/.test(txt)&&/regras da LGPD são respeitadas/.test(txt),f+': falta o aviso dos dados e da LGPD');if(f!=='404.html')certo(/Claude e Anthropic são marcas/.test(txt)&&/Curso independente/.test(txt),f+': falta o aviso de curso independente')}

/* ---------- números digitados à mão nos textos ---------- */
{const conta={aulas:C.aulas.length,assuntos:C.assuntos.length,vídeos:D.n.videos,ferramentas:D.n.ferramentas},anda=(x,o)=>{if(typeof x==='string'){for(const[t,n,q]of x.matchAll(/(\d+) (aulas|assuntos|vídeos|ferramentas)\b/g))certo(+n===conta[q],`${o}: “${t}”, e o curso tem ${conta[q]}`)}else if(x&&typeof x==='object')for(const k in x)anda(x[k],o+'.'+k)};
  for(const k of['ASSUNTOS','PROGRAMA','VIDEO','APLICATIVO','METODO','MINI','CONVITE','ENTRADA','PERDIDA'])anda(X[k],k)}
certo(C.assuntos.every(a=>X.ASSUNTOS[a.id])&&Object.keys(X.ASSUNTOS).length===C.assuntos.length,'todo assunto precisa de uma página, e toda página de um assunto');
for(const a of C.assuntos){const h=F[`assuntos/${X.ASSUNTOS[a.id].url}/index.html`],min=a.aulas.reduce((s,i)=>s+D.por[i].min,0),txt=visivel(h);certo(txt.includes(`São ${min} minutos ao todo`)&&txt.includes(`As ${a.aulas.length} aulas`),a.id+': aulas ou minutos');a.aulas.forEach(i=>certo(txt.includes(plano(D.por[i].nome))&&txt.includes(plano(D.por[i].resumo)),`${a.id}: falta a aula ${i}`))}
{const txt=visivel(F['assuntos/index.html']);C.aulas.forEach(a=>certo(txt.includes(`${plano(a.nome)} ${a.min} min`),'programa: '+a.id));X.PROGRAMA.comeco.lin.forEach(([,i])=>certo(C.assuntos.some(a=>a.id===i),'programa, por onde começar: '+i))}

/* ---------- o que a página afirma ainda está na aula ---------- */
const daAula=a=>plano(JSON.stringify(a).replace(/\\"/g,'"'));
for(const[k,t]of Object.entries({...X.ASSUNTOS,metodo:X.METODO,minierp:X.MINI})){certo((t.apoio||[]).length>0,k+': sem apoio nas aulas');for(const[aula,x]of t.apoio||[]){const a=D.por[aula];certo(a&&daAula(a).includes(plano(x)),`${k}: a aula ${aula} não diz mais “${x}”`)}}

/* ---------- o método 50/30/20: a conta da página é a mesma do aplicativo ---------- */
{const h=F[X.MINI.url+'index.html'],txt=visivel(h);certo((4.1/(1-.035-.5)).toFixed(2)==='8.82'&&txt.includes('R$ 8,82'),'miniERP: a conta do menor preço');certo(38*1+12===50&&txt.includes('38 × 1 + 12 = 50'),'miniERP: a conta do mínimo');certo(F['assuntos/claude-na-empresa/index.html'].includes(X.MINI.url),'miniERP: falta o caminho na página da empresa');
  const js=h.match(/<script>([\s\S]*?)<\/script>/)[1],conta=(tipo,v)=>{const o={textContent:''},c={dataset:tipo?{c:tipo}:{},querySelectorAll:()=>v.map(value=>({value})),querySelector:()=>o,addEventListener(){}};new Function('document','navigator',js)({documentElement:{classList:{add(){}}},addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[c]},{});return o.textContent};
  for(const[t,v,r]of[['preco',['4,10','3,5','50'],'O menor preço é R$ 8,82.'],['preco',['5,60','3,5','50'],'O menor preço é R$ 12,04.'],['preco',['1.234,50','0','50'],'O menor preço é R$ 2.469,00.'],['preco',['','3,5','50'],'Escreva o custo.'],['preco',['10','60','40'],'Juntas, a taxa e a parte da loja passam do preço inteiro.'],['',['38','1','12'],'Compre quando o saldo chegar a 50.'],['',['6','5','12'],'Compre quando o saldo chegar a 42.']])certo(conta(t,v)===r,'calculadora: '+v+' deu '+conta(t,v))}
{const M=require('../orcamento/regua.js'),R=M.REGUA||globalThis.REGUA||M,f=X.METODO.url+'index.html',h=F[f],txt=visivel(h),rs=c=>'R$ '+(c/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),u=X.METODO.uteis.find(x=>x.k==='regua'),q=R.qual(u.casa/u.renda*100);
  certo(R.reparte(u.renda*100,q).every(v=>txt.includes(rs(v))),'método: o exemplo pronto não bate com o aplicativo');certo(txt.includes(`Comece pela régua ${q.join('/')}.`),'método: a régua do exemplo');certo(X.METODO.uteis.find(x=>x.k==='salarios').valores.every(v=>R.reparte(v*100,[50,30,20]).every(c=>txt.includes(rs(c).replace(',00','')))),'método: salários prontos');
  // o programa da página, rodado aqui com um papel de mentira, para muitos valores
  const js=h.match(/<script>([\s\S]*?)<\/script>/)[1],el=()=>({style:{},textContent:'',append(e){this.filho=e.textContent}}),roda=(a,c)=>{const I=[{value:a},{value:c}],o=el(),i=[el(),el(),el()],d=[el(),el(),el()],fita=el(),g={sem:false,classList:{toggle:(n,x)=>{g.sem=!!x}},querySelectorAll:s=>s==='input'?I:s==='dd'?d:i,querySelector:s=>s==='output'?o:fita,addEventListener(){}};new Function('document','navigator',js)({querySelectorAll:()=>[],documentElement:{classList:{add(){}}},addEventListener(){},querySelector:s=>s==='.rgc'?g:null,createElement:el},{});return{sem:g.sem,t:o.textContent+'|'+o.filho,q:i.map(x=>+x.textContent),v:d.map(x=>x.textContent),c:fita.style.gridTemplateColumns}};
  let bom=0,mau=[];for(const r of[100000,151800,300000,333333,655000,1234567,99999999])for(const p of[0,.2,.4999,.5,.55,.551,.65,.6501,.75,.7501,.99,1,1.2]){const n=Math.round(r*p),x=roda(rs(r).slice(3),n?rs(n).slice(3):''),k=R.qual(n/r*100);if(!k?x.sem&&(n>r?/passam do que entra/:/Nenhuma régua/).test(x.t):!x.sem&&x.q.join()===k.join()&&x.c===k.map(y=>y+'fr').join(' ')&&x.v.every((y,i)=>Math.abs(+y.replace(/\D/g,'')-R.reparte(r,k)[i])<=1)&&x.v.reduce((s,y)=>s+ +y.replace(/\D/g,''),0)===r)bom++;else mau.push([r,n,JSON.stringify(x)].join(' '))}
  certo(!mau.length&&bom===91,'método: a conta da página difere da régua do aplicativo: '+mau.slice(0,3).join('; '));
  for(const[e,c]of[['3000','3.000,00'],['3.000','3.000,00'],['3000,5','3.000,50'],['3000.50','3.000,50'],['R$ 3.000,00','3.000,00'],['1.234.567,89','1.234.567,89'],['12,345','12.345,00']])certo(roda(e,'0').v.reduce((s,y)=>s+ +y.replace(/\D/g,''),0)===+c.replace(/\D/g,''),'método: leu errado '+e);
  for(const e of['','abc','0','0,00'])certo(roda(e,'10').sem&&/Escreva quanto cai/.test(roda(e,'10').t),'método: sem renda, pede o número: '+e);
  for(const o of['assuntos/claude-em-casa/index.html',X.APLICATIVO.url+'index.html'])certo(F[o].includes(X.METODO.url),o+': falta o caminho para o método')}

/* ---------- a aula fechada continua fechada ---------- */
{const tudo=htmls.map(x=>visivel(x[1])).join(' ');for(const a of C.aulas){a.quiz.forEach(q=>certo(!tudo.includes(plano(q[0])),`${a.id}: pergunta do quiz na página aberta: ${q[0]}`));if(a.ex?.gabarito){const g=plano(typeof a.ex.gabarito==='string'?a.ex.gabarito:JSON.stringify(a.ex.gabarito));certo(!tudo.includes(g.slice(0,60)),a.id+': gabarito na página aberta')}
    a.pontos.forEach(p=>certo(!tudo.includes(plano(p[1]).slice(0,90)),`${a.id}: trecho inteiro da aula na página aberta: ${p[0]}`))}
  (C.desafio||[]).forEach(q=>certo(!tudo.includes(plano(q[0])),'pergunta do desafio final na página aberta: '+q[0]))}

/* ---------- mapa, legenda e entrada ---------- */
{const s=F['sitemap.xml'],l=[...s.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)];certo(l.length===P.lista.length+1&&new Set(l.map(x=>x[1])).size===l.length,'mapa: endereços a mais, a menos ou repetidos');certo(l[0][1]===SITE,'mapa: a entrada vem primeiro');
  for(const[,u,d]of l){certo(u.startsWith(SITE)&&(u===SITE||u.slice(SITE.length)+'index.html'in F),'mapa: '+u);certo(/^20\d\d-\d\d-\d\d$/.test(d)&&new Date(d)<=new Date(Date.now()+864e5),'mapa: data '+d)}certo(!/404|orcamento\/prova|priority|changefreq/.test(s),'mapa: endereço ou campo que não serve')}
{const v=D.V[X.VIDEO.id],s=F[X.VIDEO.url+'legenda.vtt'],l=[...s.matchAll(/(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})\n(.+)/g)],seg=x=>x.split(':').reduce((a,c)=>a*60+ +c,0);certo(s.startsWith('WEBVTT\n\n')&&l.length===v.f.length,'legenda: falas');l.forEach((x,i)=>certo(seg(x[2])>seg(x[1])&&(!i||seg(x[1])>=seg(l[i-1][2]))&&x[3]===MARCA.texto(v.f[i][1]),'legenda: tempo ou texto da fala '+(i+1)));certo(seg(l.at(-1)[2])<=v.dur,'legenda: passa do fim do vídeo');
  const ld=JSON.parse(F[X.VIDEO.url+'index.html'].match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find(x=>x['@type']==='VideoObject');certo(ld&&b.tem(ld.contentUrl.slice(SITE.length))&&b.tem(ld.thumbnailUrl[0].slice(SITE.length))&&/^20\d\d-\d\d-\d\dT/.test(ld.uploadDate)&&ld.duration===`PT${Math.round(v.dur)}S`,'dados do vídeo')}
{const c=A.cabeca(),j=c.linhas.join('\n');certo(c.titulo.length<=60&&!tit[c.titulo],'título da entrada');certo((j.match(/name="description"/g)||[]).length===1&&T(X.ENTRADA.desc).length<=155,`descrição da entrada com ${T(X.ENTRADA.desc).length} letras`);certo(j.includes(`<link rel="canonical" href="${SITE}">`)&&/og:image/.test(j)&&/twitter:card/.test(j)&&!/\{\w/.test(j.replace(/<script[\s\S]*?<\/script>/,'')),'linhas da entrada');certo(/^[\w-]{43}$/.test(X.ENTRADA.verifica)&&j.split('name="google-site-verification"').length===2&&j.includes(`content="${X.ENTRADA.verifica}"`),'entrada: falta o código do Search Console, ou ele está repetido');
  const k=JSON.parse(j.match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'][0],min=C.aulas.reduce((s,a)=>s+a.min,0);certo(k['@type']==='Course'&&k.hasCourseInstance.courseWorkload===`PT${Math.floor(min/60)}H${min%60}M`&&!k.offers,'dados do curso');
  for(const[,u]of c.semprograma.matchAll(/href="([^"]+)"/g))certo(u+'index.html'in F,'entrada sem programa: '+u);certo((c.semprograma.match(/<li>/g)||[]).length===C.assuntos.length+4,'entrada sem programa: faltam links')}
// a entrada que já vem desenhada no arquivo do site: a mesma da função porta, com um título, o campo, os dois botões, os links e o aviso de privacidade
{const c=A.cabeca(),e=c.entrada;certo((e.match(/<h1>/g)||[]).length===1&&(e.match(/class="ent pronta"/g)||[]).length===1&&/<input id="em"/.test(e)&&/class="pri">Entrar</.test(e)&&/class="jt"/.test(e)&&/href="#privacidade"/.test(e)&&/<a class="bt" href="#pedir-acesso">Pedir acesso</.test(e)&&e.includes(des(c.aviso).slice(0,40)),'entrada desenhada: falta uma peça');for(const u of[X.PROGRAMA.url,X.VIDEO.url,X.APLICATIVO.url])certo(e.includes(`href="${u}"`),'entrada desenhada: link para '+u);
  certo(!/undefined|\[object|[{}]/.test(e)&&!/exemplo/.test(e),'entrada desenhada: valor perdido');let bom=true;try{new Function(c.cedo)}catch{bom=false}certo(bom&&!/<\/script/i.test(c.cedo)&&c.cedo.includes('oficina-sessao')&&b.le('acesso.js').includes("'oficina-sessao'"),'entrada desenhada: o programa de antes');
  const lt=[...c.letras.matchAll(/href="([^"]+)"/g)].map(x=>x[1]);certo(lt.length===2&&lt.every(f=>b.tem(f)&&c.letras.includes(`url(${f})`))&&b.tem('assuntos/letras/OFL.txt'),'letras do site');certo(!/https?:/.test(c.letras),'as letras do site não vêm de outro endereço');
  const i=b.le('index.html');if(!i.includes('<body class="fora">'))for(const x of['<title>IA do Zero ao Especialista</title>','<main id="app"></main>','<p id="avs"></p>','<span id="ver"></span>','<span id="dir"></span>','</head><body>'])certo(i.split(x).length===2,'index.html: quem leva ao GitHub procura '+x);
  else{const k=A.cabeca();for(const[n,x]of Object.entries({titulo:`<title>${k.titulo}</title>`,entrada:k.entrada,linhas:k.linhas.join('\n'),aviso:`<p id="avs">${k.aviso}</p>`,verificado:`<span id="ver">${k.verificado}</span>`,direitos:`<span id="dir">${k.direitos}</span>`}))certo(i.includes(x),'index.html do site: '+n+' ficou para trás. Rode o programa que leva o curso ao GitHub')}}
// a entrada por e-mail leva às páginas abertas, e o título dela não é trocado pelo programa
{const a=b.le('acesso.js'),i=b.le('index.html');for(const u of[X.PROGRAMA.url,X.VIDEO.url,X.APLICATIVO.url])certo(a.includes(`<a href="${u}">`),'acesso.js: falta o link para '+u);certo(i.indexOf('A.porta(ico)')<i.indexOf('document.title=')&&(i.match(/document\.title=/g)||[]).length===1,'index.html: o título da entrada seria trocado');certo(/name="robots" content="noindex/.test(b.le('orcamento/ponte/guia.html'))&&/name="robots" content="noindex/.test(b.le('orcamento/prova/index.html')),'guia da ponte ou página de prova sem noindex')}
/* ---------- mexer no curso muda a página, e a data só muda com o conteúdo ---------- */
{const r=A.confere();certo(!r.paginas.length,'páginas em disco: '+r.paginas.join('; '));certo(!r.imagens.length,'prévias: '+r.imagens.join('; '));certo(JSON.stringify(A.paginas().arquivos)===JSON.stringify(F),'duas montagens seguidas precisam sair iguais')}

module.exports={ok:()=>ok,ruim:er};
if(require.main===module){console.log(`${ok} provas certas.`);if(er.length){console.log(`\nERRADO (${er.length})`);er.slice(0,60).forEach(x=>console.log('  '+x));process.exit(1)}console.log('Tudo certo.')}
