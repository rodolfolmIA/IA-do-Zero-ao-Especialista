// BASE COMUM do kit: roteiros já com os nomes da marca, texto falado, selo de cada vídeo e índice dos vídeos.
// Quem usa: voz.py (narração), gerar.js (imagem), previa.js (cartão do link), telas.js (telas do aplicativo), filme.js (telas nos vídeos) e conferir.js (o que está desatualizado).
// Selo = resumo de tudo que entrou na gravação. Mudou a fala, a cena, a voz, o desenho ou o arquivo, o selo deixa de bater.
const fs=require('fs'),path=require('path'),cr=require('crypto'),dir=__dirname,raiz=path.join(dir,'..');
// o Git do Windows pode trocar a quebra de linha (\r\n). Texto é lido sempre do mesmo jeito, para o selo não mudar à toa
const le=f=>fs.readFileSync(path.join(raiz,f),'utf8').replace(/\r\n/g,'\n'),tem=f=>fs.existsSync(path.join(raiz,f));
const resumo=x=>cr.createHash('sha256').update(Buffer.isBuffer(x)?x:typeof x==='string'?x:JSON.stringify(x)).digest('hex').slice(0,12);
const arquivo=f=>tem(f)?resumo(/\.(js|json|py|html|txt)$/.test(f)?le(f):fs.readFileSync(path.join(raiz,f))):null;
const FATOS=require('../fatos.js'),MARCA=require('../marca.js'),bruto=require('./roteiros.js'),PR=JSON.parse(le('kit/pronuncia.json'));
const R=MARCA.aplica(structuredClone(bruto));

// ---- narração
const BORDA={ini:'(?<![\\p{L}\\p{N}_])',fim:'(?![\\p{L}\\p{N}_])'};
const regraT=l=>l.map(([a,b])=>[new RegExp(a.replace(/^\\b/,BORDA.ini).replace(/\\b$/,BORDA.fim),'gu'),b]),regraS=l=>l.map(([p,de,para])=>[new RegExp(BORDA.ini+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+BORDA.fim,'iu'),de,para]);
// "papel", em pronuncia.json, tem as regras que só valem nos vídeos de papel: assim, uma regra nova não pede a gravação dos vídeos antigos
const PP=PR.papel||{},TX=regraT(PR.texto),SO=regraS(PR.som),TXP=[...regraT(PP.texto||[]),...TX],SOP=[...regraS(PP.som||[]),...SO];
const falado=(f,papel)=>(papel?TXP:TX).reduce((s,[a,b])=>s.replace(a,b),f);
const sons=(f,papel)=>(papel?SOP:SO).filter(([r])=>r.test(f)).map(([,de,para])=>[de,para]);
const PAUSA={antes:.45,frase:.30,depois:.5,fim:.5}; // segundos de silêncio
// vídeo de papel (papel:1 no roteiro; papel:.97 fala 3% mais devagar): a cena é falada de uma vez. Silêncios em segundos, tamanho do trecho em sons e o ritmo de cada tomada
// ritmo: falada de uma vez, a mesma voz corre mais. Com .897, Stella fica na velocidade da voz C, a aprovada em 31/12/2026
const PAPEL={ritmo:.897,abre:.5,antes:.34,depois:.42,fim:.7,trecho:250,tomadas:[1,.97,1.03],pausa:{'?':.46,'.':.36,':':.2,',':.16}};
// quem fala em cada cena: a pessoa do vídeo ou, se a cena disser (v:"exemplo"), a outra. Em dupla, cada cena leva a sua voz
const quem=id=>R[id].c.map(c=>c.v||R[id].v),dupla=id=>new Set(quem(id)).size>1;
const narra=id=>{const p=MARCA.pessoas[R[id].v],pa=R[id].papel,n={voz:p.voz,vel:+(p.velocidade*(pa||1)).toFixed(4),...(pa?{papel:1}:{}),c:R[id].c.map(c=>c.f.map(f=>{const t=falado(f,pa);return{t,s:sons(t,pa)}}))};if(dupla(id))n.vs=quem(id).map(q=>[MARCA.pessoas[q].voz,MARCA.pessoas[q].velocidade]);return n};

// ---- desenhos das ferramentas, os mesmos da página
let F=null;
const icones=()=>{if(F)return F;const m=le('index.html').match(/const F=(\{[\s\S]*?\n?\});/);F=eval('('+m[1]+')');return F};

// ---- palco de papel: papel/motor.js desenha e move, papel/objetos.js é a caixa de recortes e papel/cenas/<vídeo>.js monta cada cena
// O selo leva só os recortes que o vídeo usa (O.nome, com os que eles usam por dentro): recorte novo na caixa não pede a gravação dos outros vídeos
let caixa=null;const recortes=()=>{if(caixa)return caixa;caixa={};const l=le('kit/papel/objetos.js').split(/^(?=O\.\w+=)/m);for(const x of l){const m=x.match(/^O\.(\w+)=/);if(m)caixa[m[1]]=x.trim().replace(/(\n(\/\/[^\n]*|\/\*[^\n]*\*\/|\s*))+$/,'')}return caixa};
const usa=(src,vistos=new Set())=>{for(const[,n]of src.matchAll(/\bO\.(\w+)/g))if(!vistos.has(n)){vistos.add(n);if(recortes()[n])usa(recortes()[n],vistos)}return[...vistos].sort()};
const cenas=id=>le(`kit/papel/cenas/${id}.js`);
const palcoPapel=id=>{if(!tem(`kit/papel/cenas/${id}.js`))throw new Error(`${id}: falta o desenho das cenas, em kit/papel/cenas/${id}.js`);const s=cenas(id),u=usa(s),falta=u.filter(n=>!recortes()[n]);if(falta.length)throw new Error(`${id}: recorte que não existe em objetos.js: ${falta.join(', ')}`);return[le('kit/papel/motor.js'),le('kit/sons.py'),u.map(n=>recortes()[n]),s]};

// ---- selo: um resumo por cena, para dizer exatamente o que mudou. app:1 no roteiro = o vídeo mostra telas do aplicativo (filme.js e palco-app.js)
const selo=(id,soVoz)=>{const v=R[id],n=narra(id);return{
  voz:resumo(v.papel?[n.vs||[n.voz,n.vel],PAPEL]:n.vs?[n.vs,PAUSA]:[n.voz,n.vel,PAUSA]),
  fala:n.c.map(resumo),
  palco:soVoz?0:v.papel?resumo([palcoPapel(id),v.v]):resumo([le('kit/palco.html'),icones()[v.i],v.v,...(v.app?[le('kit/palco-app.js')]:[])]),
  cena:v.c.map(c=>resumo([c.k,c.d,c.f])),...(v.app?{app:require('./filme.js').fonte()}:{})}};
const SELOS=()=>tem('kit/selos.json')?JSON.parse(le('kit/selos.json')):{videos:{},planilhas:{}};
const gravaSelos=s=>{const l=o=>Object.keys(o).map(k=>JSON.stringify(k)+': '+JSON.stringify(o[k])).join(',\n');
  fs.writeFileSync(path.join(raiz,'kit/selos.json'),`{\n"leia": "Gerado por gerar.js, planilhas.py, previa.js e telas.js. É o que entrou em cada vídeo, capa e planilha, na imagem de prévia e nas telas do aplicativo. Não edite à mão: rode node conferir.js.",\n"videos": {\n${l(s.videos)}\n},\n"planilhas": ${JSON.stringify(s.planilhas)},\n"previa": ${JSON.stringify(s.previa||{})},\n"telas": ${JSON.stringify(s.telas||{})}\n}\n`)};
// o que mudou desde a gravação: lista de frases prontas, vazia quando está em dia. rapido=true não lê os arquivos de vídeo
const mudou=(id,s,rapido)=>{if(!s)return['nunca foi gravado'];const n=selo(id),m=[],dif=(a,b)=>a.map((x,i)=>x===b[i]?0:i+1).filter(Boolean),lista=l=>(l.length>1?'cenas ':'cena ')+l.join(', ');
  if(n.voz!==s.voz)m.push('a voz ou o ritmo da narração mudou');
  if(n.fala.length!==s.fala.length)m.push(`tinha ${s.fala.length} cenas e agora tem ${n.fala.length}`);
  else{const f=dif(n.fala,s.fala),c=dif(n.cena,s.cena);if(f.length)m.push('a fala mudou: '+lista(f));if(c.length&&''+c!==''+f)m.push('a imagem mudou: '+lista(c))}
  if(n.palco!==s.palco)m.push('o palco, a pessoa ou o desenho mudou');
  if(n.app!==s.app)m.push('o aplicativo mudou depois que as telas foram filmadas');
  if(!rapido)for(const[k,x]of[['mp4','o vídeo'],['jpg','a capa']]){const a=arquivo(`v/${id}.${k}`);if(!a)m.push(x+' não está na pasta v/');else if(a!==s[k])m.push(x+' na pasta v/ não é o que foi gravado')}
  return m};
// ../videos.js nasce daqui: transcrição e perguntas do roteiro, tempos do selo. Vídeo desatualizado fica com o texto antigo e o aviso "x"
const velhos=()=>{const g={};try{new Function('window',le('videos.js'))(g)}catch{}return g.VIDEOS||{}};
const trocas=id=>{let n=0,a='';return R[id].c.flatMap((c,i)=>{const q=quem(id)[i],m=n;n+=c.f.length;if(q===a)return[];a=q;return[[m,q]]})};
const indice=(S=SELOS(),motivo=1)=>{const V=velhos(),o={};
  for(const id of Object.keys(R)){const v=R[id],s=S.videos[id],m=mudou(id,s,true);
    if(m.length){if(V[id])o[id]={...V[id],a:v.a,v:v.v,x:motivo};continue}
    o[id]={t:v.t,a:v.a,v:v.v,dur:s.dur,f:v.c.flatMap((c,i)=>c.f.map((x,j)=>[s.t[i][j],x])),p:v.c.flatMap((c,i)=>c.p?[{t:+(s.fim[i]-.35).toFixed(2),...c.p}]:[]),
      // k: capítulos (cap, na cena em que começam). q: em dupla, a frase em que a fala passa para cada pessoa
      ...(v.c.some(c=>c.cap)?{k:v.c.flatMap((c,i)=>c.cap?[[i?s.fim[i-1]:0,c.cap]]:[])}:{}),...(dupla(id)?{q:trocas(id)}:{})}}
  return'// GERADO por kit/gerar.js a partir de roteiros.js e selos.json. Não edite à mão.\nwindow.VIDEOS = {\n'+Object.entries(o).map(([k,v])=>JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')+'\n};\n'};
const hoje=()=>new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'});
module.exports={dir,raiz,le,tem,resumo,arquivo,FATOS,MARCA,bruto,R,PR,PAUSA,PAPEL,recortes,usa,falado,sons,narra,quem,dupla,icones,selo,SELOS,gravaSelos,mudou,indice,hoje};
// voz.py chama: node base.js voz
if(require.main===module&&process.argv[2]==='voz')process.stdout.write(JSON.stringify({pausa:PAUSA,papel:PAPEL,videos:Object.fromEntries(Object.keys(R).map(id=>[id,{...narra(id),...(R[id].papel?{f:R[id].c.map(c=>c.f)}:{}),selo:(({voz,fala})=>({voz,fala}))(selo(id,1))}]))}));
