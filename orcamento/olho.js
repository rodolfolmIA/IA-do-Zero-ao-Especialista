// OLHO: lê foto e PDF dentro do aparelho. Nenhuma imagem vai para a internet: o leitor de letras (Tesseract), o de PDF (pdf.js) e o de QR code (jsQR)
// moram na pasta vendor/ e só são carregados na primeira vez que a pessoa usa. Aqui só se transforma imagem em texto: quem entende o texto é leitor.js.
(raiz=>{
'use strict';
const BASE=new URL('vendor/',document.currentScript.src).href,MAXPAG=30,MAXFOTO=8;
const espera=ms=>new Promise(s=>setTimeout(s,ms));
const carregado={};
const script=nome=>carregado[nome]||(carregado[nome]=new Promise((s,n)=>{const e=document.createElement('script');e.src=BASE+nome;e.onload=s;e.onerror=()=>{delete carregado[nome];n(erro('Não deu para carregar o leitor. Confira a internet e tente de novo.'))};document.head.append(e)}));
const erro=(m,x)=>Object.assign(new Error(m),x);

/* ---------- foto ---------- */
// a etiqueta <img> já desvira a foto tirada com o celular deitado
async function abreImagem(blob){const u=URL.createObjectURL(blob),i=new Image();i.src=u;try{await i.decode()}catch(e){throw erro('Não consegui abrir esta imagem. Tente uma foto em JPG ou PNG.')}finally{setTimeout(()=>URL.revokeObjectURL(u),30000)}return i}
function tela(l,a){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(l));c.height=Math.max(1,Math.round(a));return c}
function reduz(i,lado,maxArea=9e6){const l=i.naturalWidth||i.width,a=i.naturalHeight||i.height;let e=lado/Math.min(l,a);e=Math.min(e,1.6,Math.sqrt(maxArea/(l*a)));const c=tela(l*e,a*e),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);return c}
// cópia pequena, só para guardar junto do lançamento
async function miniatura(blob,lado=1100){const i=await abreImagem(blob),l=i.naturalWidth,a=i.naturalHeight,e=Math.min(1,lado/Math.max(l,a)*(a>l*2?1.6:1)),c=tela(l*e,a*e);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return new Promise(s=>c.toBlob(b=>s(b||blob),'image/jpeg',.72))}
// tira a sombra: divide cada ponto pela claridade do papel em volta dele. É o que mais ajuda em foto feita à mão
function limpa(c){const l=c.width,a=c.height,x=c.getContext('2d',{willReadFrequently:true}),img=x.getImageData(0,0,l,a),d=img.data,g=new Uint8Array(l*a);
  for(let i=0,j=0;i<g.length;i++,j+=4)g[i]=(d[j]*77+d[j+1]*151+d[j+2]*28)>>8;
  const B=Math.max(12,Math.round(l/72)),bl=Math.ceil(l/B),ba=Math.ceil(a/B),fundo=new Float32Array(bl*ba),h=new Uint32Array(256);
  for(let by=0;by<ba;by++)for(let bx=0;bx<bl;bx++){h.fill(0);let n=0;for(let y=by*B;y<Math.min(a,by*B+B);y+=2)for(let xx=bx*B;xx<Math.min(l,bx*B+B);xx+=2){h[g[y*l+xx]]++;n++}let s=0,v=255;for(;v>0;v--){s+=h[v];if(s>=n*.2)break}fundo[by*bl+bx]=v}
  // onde está o papel: parte do ponto claro mais ao centro e anda até a borda, onde a claridade cai de repente. O que sobra é mesa, e vira branco
  const papel=new Uint8Array(bl*ba);{let c0=-1,cv=0;for(let y=ba*.2|0;y<ba*.8;y++)for(let xx=bl*.2|0;xx<bl*.8;xx++)if(fundo[y*bl+xx]>cv)cv=fundo[y*bl+xx],c0=y*bl+xx;const fila=[c0];let n=0;if(c0>=0)papel[c0]=1;
    while(fila.length){const p=fila.pop(),px=p%bl,py=p/bl|0;n++;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=px+i,r=py+j;if(q<0||r<0||q>=bl||r>=ba)continue;const k=r*bl+q;if(!papel[k]&&fundo[k]>=fundo[p]*.8&&fundo[k]>=cv*.16)papel[k]=1,fila.push(k)}}
    if(n<bl*ba*.12)papel.fill(1);else for(let y=0;y<ba;y++){let e=-1,f=-1;for(let xx=0;xx<bl;xx++)if(papel[y*bl+xx]){if(e<0)e=xx;f=xx}if(e>=0)for(let xx=e;xx<=f;xx++)papel[y*bl+xx]=1}
    // um bloco de folga em volta: a borda do papel torto passa no meio do bloco
    const dentro=papel.slice();for(let y=0;y<ba;y++)for(let xx=0;xx<bl;xx++)if(dentro[y*bl+xx])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const p=y+j,q=xx+i;if(p>=0&&q>=0&&p<ba&&q<bl)papel[p*bl+q]=1}}
  // alisa o fundo: um bloco coberto por letra grossa pega emprestada a claridade dos vizinhos
  const liso=new Float32Array(bl*ba);for(let y=0;y<ba;y++)for(let xx=0;xx<bl;xx++){let m=0,s=0,n=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const p=y+j,q=xx+i;if(p<0||q<0||p>=ba||q>=bl)continue;const v=fundo[p*bl+q];m=Math.max(m,v);s+=v;n++}liso[y*bl+xx]=Math.max(40,m*.5+s/n*.5)}
  for(let y=0;y<a;y++){const fy=Math.min(ba-1.001,Math.max(0,(y+.5)/B-.5)),y0=fy|0,ty=fy-y0,y1=Math.min(ba-1,y0+1);for(let xx=0;xx<l;xx++){const fx=Math.min(bl-1.001,Math.max(0,(xx+.5)/B-.5)),x0=Math.max(0,fx|0),tx=fx-x0,x1=Math.min(bl-1,x0+1),f=(liso[y0*bl+x0]*(1-tx)+liso[y0*bl+x1]*tx)*(1-ty)+(liso[y1*bl+x0]*(1-tx)+liso[y1*bl+x1]*tx)*ty;
    let v=papel[(y/B|0)*bl+(xx/B|0)]?g[y*l+xx]/f:1;v=v>.92?255:v<.45?0:(v-.45)/.47*255;const j=(y*l+xx)*4;d[j]=d[j+1]=d[j+2]=v;d[j+3]=255}}
  x.putImageData(img,0,0);return c}
// papel torto: procura o ângulo em que as linhas de texto ficam mais separadas umas das outras
function angulo(c){const e=Math.min(1,520/c.width),p=tela(c.width*e,c.height*e),x=p.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,p.width,p.height);const l=p.width,a=p.height,d=x.getImageData(0,0,l,a).data,pt=[];
  for(let y=0;y<a;y+=1)for(let xx=0;xx<l;xx+=1)if(d[(y*l+xx)*4]<120)pt.push(xx-l/2,y-a/2);if(pt.length<600||pt.length>l*a)return 0;
  const passo=pt.length>60000?Math.ceil(pt.length/60000)*2:2,nota=g=>{const s=Math.sin(g*Math.PI/180),k=Math.cos(g*Math.PI/180),n=a+l,h=new Float32Array(n);for(let i=0;i<pt.length;i+=passo)h[Math.round(pt[i+1]*k-pt[i]*s+n/2)]++;let t=0;for(let i=1;i<n;i++){const q=h[i]-h[i-1];t+=q*q}return t};
  let m=0,mv=nota(0);const zero=mv;for(let g=-12;g<=12;g+=.75){const v=nota(g);if(v>mv)mv=v,m=g}for(let g=m-.6;g<=m+.6;g+=.2){const v=nota(g);if(v>mv)mv=v,m=g}return Math.abs(m)<.4||mv<zero*1.08?0:m}
function gira(c,g){const r=-g*Math.PI/180,s=Math.abs(Math.sin(r)),k=Math.abs(Math.cos(r)),n=tela(c.width*k+c.height*s,c.width*s+c.height*k),x=n.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,n.width,n.height);x.translate(n.width/2,n.height/2);x.rotate(r);x.drawImage(c,-c.width/2,-c.height/2);return n}

let leitor=null,dorme,passo=null;
async function pegaLeitor(){clearTimeout(dorme);if(!leitor)leitor=(async()=>{await script('tesseract.js');return raiz.Tesseract.createWorker('por',1,{workerPath:BASE+'tesseract.worker.js',corePath:BASE+'tesseract-core-simd-lstm.js',langPath:BASE.replace(/\/$/,''),workerBlobURL:false,gzip:true,cacheMethod:'none',logger:m=>passo?.(m)})})();
  try{return await leitor}catch(e){leitor=null;throw e.message&&/leitor/.test(e.message)?e:erro('O leitor de fotos não funciona neste navegador. Atualize o celular, ou escreva o gasto à mão.')}}
// desliga o leitor depois de um tempo parado: ele ocupa memória
const descansa=()=>{clearTimeout(dorme);dorme=setTimeout(async()=>{const w=leitor;leitor=null;try{(await w)?.terminate()}catch(e){/* já saiu */}},90000)};
async function letras(c,aviso,modo='6'){passo=m=>aviso?.(m.status==='recognizing text'?{t:'Lendo as letras',p:.35+m.progress*.65}:{t:'Preparando o leitor',p:.05+m.progress*.25});const w=await pegaLeitor();await w.setParameters({tessedit_pageseg_mode:modo,preserve_interword_spaces:'1',user_defined_dpi:'220'});const r=await w.recognize(c);descansa();return r.data.text||''}

// QR code da nota e código de barras do boleto. O Android tem leitor próprio; nos outros, jsQR cuida do QR code
async function codigos(i){const s=[];if('BarcodeDetector'in raiz)try{const f=await raiz.BarcodeDetector.getSupportedFormats(),q=['qr_code','itf'].filter(x=>f.includes(x));if(q.length)for(const x of await new raiz.BarcodeDetector({formats:q}).detect(reduz(i,1500)))s.push(x.rawValue)}catch(e){/* tenta com o jsQR */}
  if(s.length)return s;
  try{await script('jsqr.js');for(const[lado,partes]of[[900,1],[1500,1],[1500,3]]){const c=reduz(i,lado),x=c.getContext('2d',{willReadFrequently:true}),h=partes===1?c.height:Math.round(c.height/2);for(let k=0;k<partes;k++){const y=partes===1?0:Math.round((c.height-h)*k/(partes-1)),d=x.getImageData(0,y,c.width,h),r=raiz.jsQR(d.data,c.width,h,{inversionAttempts:'dontInvert'});if(r&&r.data)return[r.data]}await espera(0)}}catch(e){/* sem QR code, segue com as letras */}
  return s}
// apaga as linhas de quadro e de tabela: na leitura, letra que encosta em linha some. Só sai traço comprido e fino, e letra não tem traço assim
function semLinhas(c){const l=c.width,a=c.height,x=c.getContext('2d',{willReadFrequently:true}),img=x.getImageData(0,0,l,a),d=img.data,E=new Uint8Array(l*a),fino=Math.max(7,l*.006|0),min=Math.max(60,l*.055|0);for(let i=0,j=0;i<E.length;i++,j+=4)E[i]=d[j]<150?1:0;
  const passa=(n,m,anda,pula)=>{const L=new Uint8Array(l*a);for(let i=0;i<n;i++)for(let j=0;j<m;){if(!E[i*pula+j*anda]){j++;continue}const de=j;let ate=j;for(j++;j<m&&j-ate<4;j++)if(E[i*pula+j*anda])ate=j;if(ate-de>=min)for(let k=de;k<=ate;k++)L[i*pula+k*anda]=1;j=ate+1}
    for(let j=0;j<m;j++)for(let i=0;i<n;){if(!L[i*pula+j*anda]){i++;continue}const de=i;while(i<n&&L[i*pula+j*anda])i++;if(i-de>fino)continue;for(let k=Math.max(0,de-2);k<Math.min(n,i+2);k++){const q=k*pula+j*anda;if(k>=de&&k<i||!E[q])d[q*4]=d[q*4+1]=d[q*4+2]=255}}};
  passa(a,l,1,l);passa(l,a,l,1);x.putImageData(img,0,0);return c}
async function foto(blob,aviso,modo){aviso?.({t:'Abrindo a foto',p:.02});const i=await abreImagem(blob),cod=await codigos(i);let c=limpa(reduz(i,1500));const g=angulo(c);if(g)c=gira(c,g);semLinhas(c);await espera(0);const texto=await letras(c,aviso,modo);return{texto,codigos:cod,angulo:g}}

/* ---------- PDF ---------- */
let pdfjs=null;
const DATA=/^\s*(?:\d{2}[\/.]\d{2}(?:[\/.]\d{2,4})?|\d{1,2} ?(?:de )?(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez))(?:\s|$)/i,DIN=/\d,\d{2}(?!\d)/;
// junta os pedacinhos de texto da página em linhas, da esquerda para a direita
// cada linha em pedaços, com o lugar de cada um na página: é assim que o contracheque sabe em que coluna o valor está
function emPecas(it){const L=[];for(const i of it.slice().sort((a,b)=>b.y-a.y||a.x-b.x)){const l=L[L.length-1];if(l&&Math.abs(l.y-i.y)<=Math.max(1.5,.42*Math.min(l.h,i.h)))l.it.push(i);else L.push({y:i.y,h:i.h,it:[i]})}
  return L.map(l=>{l.it.sort((a,b)=>a.x-b.x);const P=[];let fim=0;for(const i of l.it){const p=P[P.length-1],v=i.x-fim,k=i.h*.5;if(!p||v>k*3)P.push({s:i.s,x:i.x,w:i.w});else{if(v>k*.28&&!/\s$/.test(p.s)&&!/^\s/.test(i.s))p.s+=' ';p.s+=i.s;p.w=i.x+i.w-p.x}fim=i.x+i.w}return P})}
const junta=P=>P.map(p=>p.map(x=>x.s).join('   ').replace(/\s+$/,'')).filter(l=>l.trim()),emLinhas=it=>junta(emPecas(it));
// fatura em duas colunas: há datas começando em dois lugares da página, e valores em dinheiro dos dois lados
function emColunas(it,larg){const xs=it.filter(i=>DATA.test(i.s)).map(i=>i.x).sort((a,b)=>a-b);if(xs.length<6)return null;
  for(let k=1;k<xs.length;k++){const salto=xs[k]-xs[k-1];if(salto<larg*.2||k<3||xs.length-k<3)continue;const corte=xs[k]-3,din=it.filter(i=>DIN.test(i.s)),esq=din.filter(i=>i.x+i.w<=corte+2).length,dir=din.filter(i=>i.x>=corte).length;if(esq>=3&&dir>=3)return[it.filter(i=>i.x<corte),it.filter(i=>i.x>=corte)]}
  return null}
async function pdf(dados,{senha,aviso}={}){aviso?.({t:'Abrindo o PDF',p:.05});
  if(!pdfjs)try{pdfjs=await import(BASE+'pdf.js');pdfjs.GlobalWorkerOptions.workerSrc=BASE+'pdf.worker.js'}catch(e){pdfjs=null;throw erro('Não deu para carregar o leitor de PDF. Confira a internet e tente de novo.')}
  let doc;const tarefa=pdfjs.getDocument({data:new Uint8Array(dados.slice(0)),password:senha||undefined,isEvalSupported:false,enableXfa:false,wasmUrl:BASE,verbosity:0});
  try{doc=await tarefa.promise}catch(e){if(e.name==='PasswordException')throw erro(senha?'A senha não abriu o arquivo. Tente de novo.':'Este PDF tem senha.',{senha:true});throw erro('Não consegui abrir este PDF. Ele pode estar incompleto: baixe de novo do banco.')}
  const linhas=[],inteiras=[],pecas=[],n=Math.min(doc.numPages,MAXPAG);let dupla=false,letrasNo=0;
  for(let p=1;p<=n;p++){aviso?.({t:`Lendo a página ${p} de ${n}`,p:.1+p/n*.8});const pg=await doc.getPage(p),t=await pg.getTextContent(),v=pg.view,larg=v[2]-v[0];
    const it=t.items.filter(i=>i.str&&i.str.trim()&&Math.abs(i.transform[1])<.2*Math.abs(i.transform[0]||1)).map(i=>({s:i.str,x:i.transform[4],y:i.transform[5],w:i.width,h:Math.abs(i.transform[3])||i.height||9}));letrasNo+=it.reduce((s,i)=>s+i.s.length,0);
    const P=emPecas(it),tudo=junta(P),c=emColunas(it,larg);if(p<=6)pecas.push(...P);inteiras.push(...tudo);if(c){dupla=true;linhas.push(...emLinhas(c[0]),...emLinhas(c[1]))}else linhas.push(...tudo);pg.cleanup()}
  // sem letras dentro: é papel escaneado. Vira imagem e passa pelo leitor de fotos
  let escaneado=false;if(letrasNo<40*n){escaneado=true;pecas.length=0;const m=Math.min(doc.numPages,MAXFOTO);linhas.length=0;for(let p=1;p<=m;p++){const pg=await doc.getPage(p),b=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(3,1500/Math.min(b.width,b.height))}),c=tela(vp.width,vp.height);await pg.render({canvas:c,canvasContext:c.getContext('2d',{willReadFrequently:true}),viewport:vp}).promise;let k=limpa(c);const g=angulo(k);if(g)k=gira(k,g);semLinhas(k);const s=await letras(k,x=>aviso?.({t:`${x.t}, página ${p} de ${m}`,p:(p-1+x.p)/m}));linhas.push(...s.split('\n'));pg.cleanup()}}
  const total=doc.numPages;await tarefa.destroy();return{linhas,pecas:pecas.length?pecas:null,inteiras:dupla?inteiras:null,texto:(dupla?inteiras:linhas).join('\n'),paginas:total,lidas:escaneado?Math.min(total,MAXFOTO):n,escaneado}}

// tudo que o aplicativo precisa para ler sem internet
const PECAS=['pdf.js','pdf.worker.js','openjpeg.wasm','jbig2.wasm','qcms_bg.wasm','tesseract.js','tesseract.worker.js','tesseract-core-simd-lstm.js','tesseract-core-simd-lstm.wasm','por.traineddata.gz','jsqr.js'];
raiz.OLHO={foto,pdf,miniatura,codigos,BASE,PECAS,limpa,angulo,gira,reduz,abreImagem};
})(window);
