// TELAS DO APLICATIVO: as três imagens da aula "O aplicativo da família", a do computador, que fica no cartaz e na página #aplicativo, e a da régua, que fica na página aberta do método 50/30/20.
// Todas saem do aplicativo de verdade, com a Família Moreira.
//   node telas.js      abre ../orcamento/ em um celular e em um computador simulados, fotografa e grava ../orcamento/telas/*.webp, com selo
// Precisa de Node com Playwright. Depois, rode node conferir.js: ele avisa quando o aplicativo muda e as imagens ficam velhas.
const fs=require('fs'),path=require('path'),http=require('http'),b=require('./base.js'),RZ=path.join(b.raiz,'orcamento'),DIA='2027-01-14';
const LARG=390,ALT=780,PC={width:1200,height:750},TELAS=['inicio','conferir','dividas','computador','regua'];
// o cupom é inventado e desenhado aqui: nenhuma nota de verdade entra no curso
const CUPOM=`<body style="margin:0;background:#8a7f70;padding:26px 60px"><div style="width:560px;background:#fffdf6;padding:20px 30px;font:26px/1.42 'DejaVu Sans Mono',monospace;color:#1c1c1c;box-shadow:0 10px 34px #0006;transform:rotate(-1.2deg)"><div style="text-align:center"><b style="font-size:34px">MERCADO AURORA</b><br>Rua das Acácias, 120<br>14/01/2027 18:42</div><hr><pre style="margin:0;font:inherit">ARROZ 5KG         28,90
CAFÉ 500G         21,50
FRANGO KG         31,15</pre><hr><b style="font-size:32px"><pre style="margin:0;font:inherit">TOTAL R$     81,55</pre></b><pre style="margin:0;font:inherit">DÉBITO            81,55</pre></div></body>`;
const FONTE=['index.html','app.css','ficha.js','app.js','inicio.js','entrada.js','extrato.js','dividas.js','mais.js','olho.js','contas.js','leitor.js','concilia.js','contracheque.js','holerite.js','regua.js','divisao.js'];
const fonte=()=>b.resumo([b.le('kit/telas.js'),...FONTE.map(f=>b.le('orcamento/'+f))]);
const saida=()=>b.resumo(TELAS.map(t=>b.arquivo(`orcamento/telas/${t}.webp`)));
// abre ../orcamento/ em um endereço só desta máquina. Também serve ao filme.js
const TIPO={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',wasm:'application/wasm',gz:'application/gzip',woff2:'font/woff2',png:'image/png',svg:'image/svg+xml',webmanifest:'application/manifest+json'};
const serve=async()=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(RZ,u);if(!f.startsWith(RZ)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':TIPO[path.extname(f).slice(1)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
  await new Promise(s=>sv.listen(0,'127.0.0.1',s));return{U:`http://127.0.0.1:${sv.address().port}/`,fecha:()=>sv.close()}};
module.exports={fonte,saida,TELAS,CUPOM,FONTE,DIA,serve};
if(require.main===module)(async()=>{const{chromium}=require('playwright'),sv=await serve(),U=sv.U+'?demo=1',n=await chromium.launch({args:['--lang=pt-BR'],env:{...process.env,LANGUAGE:'pt_BR',LANG:'pt_BR.UTF-8'}}),erros=[];
  const c=await n.newContext({viewport:{width:LARG,height:ALT},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'pt-BR',timezoneId:'America/Sao_Paulo',serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage();p.on('pageerror',e=>erros.push(e.message));
  const o=await n.newPage({viewport:{width:740,height:440},deviceScaleFactor:2});await o.setContent(CUPOM);const cupom=await o.screenshot({type:'jpeg',quality:88});
  const grava=async(nome,pg=p)=>{const png=(await pg.screenshot()).toString('base64'),w=await o.evaluate(async x=>{const i=new Image;i.src='data:image/png;base64,'+x;await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;k.getContext('2d').drawImage(i,0,0);return k.toDataURL('image/webp',.86).split(',')[1]},png);const f=path.join(RZ,'telas',nome+'.webp');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(w,'base64'));console.log(`${nome}.webp: ${Math.round(fs.statSync(f).size/1024)} KB`)};
  const vai=r=>p.evaluate(x=>new Promise(s=>{if(location.hash==='#'+x)return s();addEventListener('hashchange',()=>setTimeout(s,60),{once:true});location.hash=x}),r);
  await p.addInitScript(h=>{window.HOJE_TESTE=h},DIA);await p.goto(U);await p.waitForFunction(()=>window.PRONTO);await p.evaluate(()=>PRONTO);await p.waitForTimeout(300);await grava('inicio');
  await vai('lancar');await p.setInputFiles('input[type=file][multiple]',{name:'cupom.jpg',mimeType:'image/jpeg',buffer:cupom});await p.waitForFunction(()=>location.hash==='#conferir'&&!document.querySelector('#folha').open,null,{timeout:60000});await p.waitForTimeout(400);
  const lido=await p.evaluate(()=>APP.E.fila[0]?.itens[0]);if(lido?.valor!==8155)erros.push('o cupom não foi lido como 81,55: '+JSON.stringify(lido));await grava('conferir'); // o --lang acima é para o campo de data sair como 14/01/2027
  await vai('dividas');await p.evaluate(()=>{const e=[...document.querySelectorAll('#tela p')].find(x=>/^Contra pagar só as parcelas/.test(x.textContent.trim()));if(!e)throw new Error('não achei o resultado do plano na tela Dívidas');scrollTo(0,e.getBoundingClientRect().top+scrollY-34)});await p.waitForTimeout(300);await grava('dividas');
  await vai('regua');await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);await grava('regua'); // a da página aberta do método 50/30/20
  // no computador, a tela de início cabe inteira: menu do lado e duas colunas
  const c2=await n.newContext({viewport:PC,deviceScaleFactor:1,locale:'pt-BR',timezoneId:'America/Sao_Paulo',serviceWorkers:'block',reducedMotion:'reduce',colorScheme:'light'}),q=await c2.newPage();q.on('pageerror',e=>erros.push(e.message));await q.addInitScript(h=>{window.HOJE_TESTE=h},DIA);await q.goto(U);await q.waitForFunction(()=>window.PRONTO);await q.evaluate(()=>PRONTO);await q.addStyleTag({content:'.faixa{display:none!important}'});await q.waitForTimeout(300);await grava('computador',q);await n.close();sv.fecha();
  if(erros.length){console.log('NÃO REGISTRADO:\n  '+erros.join('\n  '));process.exit(1)}
  const S=b.SELOS();S.telas={em:b.hoje(),fonte:fonte(),saida:saida()};b.gravaSelos(S);console.log('Telas prontas, com selo.')})();
