// Grava v/<id>.mp4 e v/<id>.jpg e atualiza selos.json e ../videos.js.
//   node gerar.js <pasta-audio> [fatia] [de]   grava os vídeos que já têm narração. SO=id1,id2 limita. CAPAS=1 refaz só as capas
//   node gerar.js indice [pasta-audio]         junta os selos das gravações e refaz ../videos.js. Rode sempre no fim
// Precisa de Node com Playwright e de ffmpeg. Antes, rode voz.py. Para saber o que está desatualizado: node conferir.js
// Vídeo de papel (papel:1 no roteiro) usa também sons.py: PY=<o python em que voz.py funciona>. PARTES=4 é quantas páginas desenham ao mesmo tempo
const fs=require('fs'),path=require('path'),os=require('os'),{spawn,execFileSync}=require('child_process'),b=require('./base.js'),{R}=b;
const v=f=>path.join(b.raiz,'v',f);
if(process.argv[2]==='indice'){
  const S=b.SELOS(),au=process.argv[3];let n=0;
  if(au)for(const id of Object.keys(R)){const f=path.join(au,id+'.selo.json');if(fs.existsSync(f)){S.videos[id]=JSON.parse(fs.readFileSync(f));n++}}
  for(const id in S.videos)if(!R[id])delete S.videos[id];
  S.videos=Object.fromEntries(Object.keys(R).filter(id=>S.videos[id]).map(id=>[id,S.videos[id]]));
  b.gravaSelos(S);fs.writeFileSync(path.join(b.raiz,'videos.js'),b.indice(S));
  console.log(`videos.js pronto: ${Object.keys(S.videos).length} vídeos com selo, ${n} gravados agora.`);process.exit()}
const[,,au,a3=0,a4=1]=process.argv,FPS=25,capas=!!process.env.CAPAS;
if(!au){console.log('Uso: node gerar.js <pasta-audio> | node gerar.js indice [pasta-audio]');process.exit(1)}
(async()=>{const{chromium}=require('playwright'),nav=await chromium.launch(),p=await nav.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>{console.log('ERRO',e.message);process.exitCode=1});
await p.goto('file://'+__dirname+'/palco.html');await p.evaluate(()=>Promise.all(['700 40px "Familjen Grotesk"','500 20px Figtree','400 20px Figtree','600 20px Figtree','700 20px Figtree','400 20px "JetBrains Mono"','600 20px "JetBrains Mono"'].map(f=>document.fonts.load(f,'aé'))));
if(!await p.evaluate(()=>[...document.fonts].some(f=>f.family.includes('Familjen')&&f.status==='loaded')))console.log('ATENÇÃO: as fontes do curso não carregaram');
const cdp=await p.context().newCDPSession(p),F=b.icones(),D={};for(const k in F)D[k]=`<svg viewBox="0 0 100 100" style="overflow:visible">${F[k]}</svg>`;
// vídeos com app:1 mostram o aplicativo: filme.js abre o aplicativo e guarda as telas, palco-app.js ensina o palco a mostrar
let filmado=null;const comApp=async()=>{if(!filmado){filmado=await require('./filme.js').telas(path.resolve(au));await p.addScriptTag({path:path.join(__dirname,'palco-app.js')});await p.evaluate(([t,u])=>preparaApp(t,u),[filmado,'file://'+path.resolve(au)+'/telas/'])}return filmado};
const usadas=id=>[...new Set(R[id].c.filter(c=>['capaapp','app','dois'].includes(c.k)).map(c=>Object.values(c.d)).flat(9))].filter(x=>filmado[x]).sort();
// o filtro tira o grão fino sem borrar as bordas: o arquivo cai um terço. Mestre para testes: FILTRO=null CRF=14
// vídeo de papel: cada página desenha um pedaço do vídeo, e ffmpeg junta. Quadro igual ao anterior aproveita a foto que já existe
const FONTES=['Familjen Grotesk','Figtree','Caveat Brush'],mesa=async(id,t)=>{const m=await nav.newPage({viewport:{width:1280,height:720}});m.on('pageerror',e=>{console.log(id,'ERRO',e.message);process.exitCode=1});await m.goto('file://'+__dirname+'/palco-papel.html');await m.addScriptTag({path:path.join(__dirname,'papel/cenas',id+'.js')});
 const r=await m.evaluate(([j,v])=>carrega(j,v),[t,{id,quem:b.quem(id),d:R[id].c.map(c=>c.d),ico:b.icones()}]),falta=FONTES.filter(f=>!r.fontes.some(x=>x.includes(f)));if(falta.length)console.log('ATENÇÃO: a letra não carregou:',falta.join(', '));return[m,r.ev]};
const papel=async(id,t)=>{const N=Math.floor(t.dur*FPS),K=capas?1:+process.env.PARTES||Math.min(4,os.cpus().length),pt=path.resolve(au,id+'.partes');let n=0,ev;fs.mkdirSync(pt,{recursive:true});
 await Promise.all([...Array(K)].map(async(_,k)=>{const[m,e]=await mesa(id,t);if(!k){ev=e;await m.evaluate(()=>capa());await m.screenshot({path:v(id+'.jpg'),type:'jpeg',quality:74})}if(capas)return m.close();
  const c=await m.context().newCDPSession(m),de=Math.floor(N*k/K),ate=Math.floor(N*(k+1)/K),ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',''+FPS,'-i','-','-vf',process.env.FILTRO||'bilateral=sigmaS=2:sigmaR=0.05','-c:v','libx264','-preset','slow','-tune','animation','-crf',process.env.CRF||'31','-x264-params','aq-mode=3','-pix_fmt','yuv420p','-g','125',`${pt}/${k}.mp4`],{stdio:['pipe','inherit','inherit']}),fim=new Promise(r=>ff.on('close',r));
  let buf=null;for(let i=de;i<ate;i++){if(await m.evaluate(x=>quadro(x),i/FPS)||!buf){buf=Buffer.from((await c.send('Page.captureScreenshot',{format:'jpeg',quality:92,optimizeForSpeed:true})).data,'base64');n++}if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();if(await fim)throw new Error('ffmpeg parou no pedaço '+k);await m.close()}));
 if(!capas){const som=path.join(au,id+'.som.wav');fs.writeFileSync(pt+'/sons.json',JSON.stringify(ev));execFileSync(process.env.PY||'python3',[path.join(__dirname,'sons.py'),path.join(au,id+'.wav'),pt+'/sons.json',som]);
  fs.writeFileSync(pt+'/l.txt',[...Array(K)].map((_,k)=>`file '${k}.mp4'`).join('\n'));execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',pt+'/l.txt','-i',som,'-c:v','copy','-c:a','aac','-b:a','96k','-ac','1','-shortest','-movflags','+faststart',v(id+'.mp4')])}
 fs.rmSync(pt,{recursive:true});return[N,n]};
const so=process.env.SO?.split(',');let ids=Object.keys(R).filter(id=>!so||so.includes(id)).filter((_,i)=>i%a4==a3);
for(const id of ids){const f=path.join(au,id+'.json'),ini=Date.now(),s=b.selo(id);
 // o aplicativo mudou, mas as telas deste vídeo saíram iguais: só renova o selo. Para isso não precisa de narração
 if(R[id].app){await comApp();const us=usadas(id),a=b.SELOS().videos[id],{igual}=require('./filme.js');s.telas=Object.fromEntries(us.map(x=>[x,filmado[x].selo]));
  if(!capas&&a&&!b.mudou(id,{...a,app:s.app}).length){const dif=us.filter(x=>!igual(a.telas?.[x],s.telas[x]));if(!dif.length){fs.writeFileSync(path.join(au,id+'.selo.json'),JSON.stringify({...a,app:s.app}));console.log(id,'telas iguais às do vídeo: só o selo foi renovado');continue}console.log(id,'telas que mudaram:',dif.join(', '))}}
 if(!fs.existsSync(f)){console.log(id,'SEM NARRAÇÃO: rode voz.py');process.exitCode=1;continue}
 const t=JSON.parse(fs.readFileSync(f));if(t.selo.voz!==s.voz||''+t.selo.fala!==''+s.fala){console.log(id,'NARRAÇÃO ANTIGA: rode voz.py de novo');process.exitCode=1;continue}
 const velho=b.SELOS().videos[id];
 if(R[id].papel){const[N,n]=await papel(id,t);if(!capas)console.log(id,N,n,((Date.now()-ini)/1000).toFixed(0)+'s',(fs.statSync(v(id+'.mp4')).size/1e6).toFixed(2)+'MB')}
 else{
 if(R[id].app){await p.evaluate(l=>chamaTelas(l),usadas(id))}
 await p.evaluate(([v,t,F])=>carrega(v,t,F),[R[id],t,D]);
 // capa: título no alto, livre para o botão de assistir
 await p.evaluate(()=>quadro(2));const st=await p.addStyleTag({content:'.cena{align-items:flex-start!important}.abre svg{display:none}.abre .placa{margin-top:6px;padding-top:0}#leg,#pro{visibility:hidden}#av2{visibility:visible!important}'});await p.screenshot({path:v(id+'.jpg'),type:'jpeg',quality:74});await st.evaluate(e=>e.remove());
 if(!capas){
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',''+FPS,'-i','-','-i',path.join(au,id+'.wav'),'-af','loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100','-c:v','libx264','-preset','medium','-tune','animation','-crf','25','-pix_fmt','yuv420p','-g','125','-c:a','aac','-b:a','80k','-ac','1','-movflags','+faststart','-shortest',v(id+'.mp4')],{stdio:['pipe','inherit','inherit']});
  const fim=new Promise(r=>ff.on('close',r));
  let ult=null,buf=null,n=0;const N=Math.floor(t.dur*FPS);for(let i=0;i<N;i++){const k=await p.evaluate(x=>quadro(x),i/FPS);if(!k||k!==ult){buf=Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:92,optimizeForSpeed:true})).data,'base64');n++}ult=k||null;if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();if(await fim){console.log(id,'ERRO no ffmpeg');process.exitCode=1;continue}
  console.log(id,N,n,((Date.now()-ini)/1000).toFixed(0)+'s',(fs.statSync(v(id+'.mp4')).size/1e6).toFixed(2)+'MB')}}
 // selo desta gravação. Com CAPAS=1, só vale se o vídeo já estava em dia
 if(capas&&(!velho||''+velho.fala!==''+s.fala)){console.log(id,'capa refeita, mas o vídeo ainda precisa ser gravado');continue}
 fs.writeFileSync(path.join(au,id+'.selo.json'),JSON.stringify({em:capas?velho.em:b.hoje(),...s,...(capas?{palco:velho.palco,cena:velho.cena}:{}),dur:t.dur,t:t.cenas.map(c=>c.f.map(x=>x[0])),fim:t.cenas.map(c=>c.fim),mp4:b.arquivo(`v/${id}.mp4`),jpg:b.arquivo(`v/${id}.jpg`)}))}
await nav.close()})();
