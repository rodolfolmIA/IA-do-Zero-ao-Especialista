// Provas de um vídeo de papel, antes de gravar: uma folha com quadros soltos ou com as capas. Precisa de Node com Playwright e da narração (voz.py).
//   node provas.js AUDIO id folha.jpg                          quatro instantes de cada cena
//   node provas.js AUDIO id folha.jpg "12.5,c3,c4x6" 4 480     o segundo 12.5, quatro instantes da cena 3 e seis da cena 4; 4 colunas de 480 pontos
//   node provas.js AUDIO id,id,id folha.jpg capa               as capas, com o botão de assistir no lugar que ele ocupa na página
//   BOTAO=1 node provas.js …                                   o mesmo botão em qualquer quadro: bom para escolher a capa
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),b=require('./base.js');
(async()=>{const[,,au,ids,saida,q='',col=4,larg=480]=process.argv;if(!saida){console.log('node provas.js AUDIO id folha.jpg [tempos ou capa] [colunas] [largura]');process.exit(1)}
 const n=await chromium.launch(),h=Math.round(larg*.5625),im=[];let mau=0;
 for(const id of ids.split(',')){const v=b.R[id],j=JSON.parse(fs.readFileSync(path.join(au,id+'.json'),'utf8')),p=await n.newPage({viewport:{width:1280,height:720}}),er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
  await p.goto('file://'+path.join(b.dir,'palco-papel.html'));await p.addScriptTag({path:path.join(b.dir,'papel/cenas',id+'.js')});
  const r=await p.evaluate(([j,v])=>carrega(j,v).catch(e=>({erro:e.stack})),[j,{id,quem:b.quem(id),d:v.c.map(c=>c.d),ico:b.icones()}]);if(r.erro){console.log(id,'ERRO',r.erro);mau++;continue}
  const foto=async x=>im.push([(await p.screenshot({type:'jpeg',quality:84})).toString('base64'),x]);
  if(q==='capa'){await p.evaluate(()=>capa());await foto('')}
  else{const ts=(q?q.split(','):j.cenas.map((_,i)=>'c'+(i+1))).flatMap(x=>{if(x[0]!=='c')return[+x];const[i,k=4]=x.slice(1).split('x').map(Number),c=j.cenas[i-1];return[...Array(k)].map((_,a)=>+(c.ini+.5+(c.fim-c.ini-.75)*a/Math.max(1,k-1)).toFixed(2))});for(const t of ts){await p.evaluate(t=>quadro(t),t);await foto(t)}}
  console.log(id,'sons',r.ev.length,'erros',er.length?er.slice(0,3):0);mau+=er.length;await p.close()}
 const g=await n.newPage({viewport:{width:col*(+larg+6),height:Math.max(1,Math.ceil(im.length/col))*(h+6)}});
 await g.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${col},${larg}px);gap:6px;background:#fff">${im.map(([x,t])=>`<div style="position:relative;height:${h}px"><img width=${larg} src="data:image/jpeg;base64,${x}">${t===''||process.env.BOTAO?`<i style="position:absolute;left:50%;top:62%;width:${.174*larg}px;height:${.174*larg}px;margin:-${.087*larg}px;border-radius:50%;border:3px solid #fff;box-sizing:border-box;background:#b9260fa8"></i>`:''}${t===''?'':`<b style="position:absolute;right:4px;top:2px;font:11px sans-serif;background:#fff;padding:0 3px">${t}</b>`}</div>`).join('')}`);
 await g.screenshot({path:saida,type:'jpeg',quality:86});await n.close();process.exitCode=mau?1:0})();
