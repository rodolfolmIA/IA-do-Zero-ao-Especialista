// SW: faz o aplicativo abrir sem internet e recebe o que outros aplicativos compartilham com ele. Não vê nem guarda os dados da família.
'use strict';
const V='f584cd1ddf'; // na publicação, vira a marca do conteúdo: mudou um arquivo, muda a versão
const CASCA='orcamento-casca-'+V,PECAS='orcamento-pecas-1',RECEBIDOS='orcamento-recebidos';
const ARQ=['./','app.css','letra.woff2','ficha.js','contas.js','regua.js','leitor.js','concilia.js','contracheque.js','agenda.js','guarda.js','olho.js','app.js','entrada.js','extrato.js','holerite.js','dividas.js','mais.js','divisao.js','ponte.js','inicio.js','manifest.webmanifest','icones/icone.svg','icones/icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CASCA).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('orcamento-casca-')&&k!==CASCA||k.startsWith('orcamento-pecas-')&&k!==PECAS)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='assume')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),base=new URL('./',self.location).pathname;if(u.origin!==self.location.origin||!u.pathname.startsWith(base))return;const cam=u.pathname.slice(base.length);
  // Android: Compartilhar, Orçamento. O arquivo fica no cache só até a tela abrir e ler
  if(e.request.method==='POST'){if(cam==='receber')e.respondWith((async()=>{try{const f=await e.request.formData(),c=await caches.open(RECEBIDOS);let n=0;for(const a of f.getAll('arquivos'))if(a&&a.size)await c.put(new Request(`${base}recebido-${Date.now()}-${n++}`),new Response(a,{headers:{'Content-Type':a.type||'application/octet-stream','X-Nome':encodeURIComponent(a.name||'arquivo')}}));
      const t=['titulo','texto','endereco'].map(k=>f.get(k)).filter(x=>typeof x==='string'&&x).join('\n');if(!n&&t)await c.put(new Request(`${base}recebido-${Date.now()}-t`),new Response(t,{headers:{'Content-Type':'text/plain','X-Nome':'texto'}}))}catch(x){/* abre o aplicativo mesmo assim */}return Response.redirect(base+'#receber',303)})());return}
  if(e.request.method!=='GET')return;
  if(cam===''||cam==='index.html'){e.respondWith(caches.match(base,{cacheName:CASCA}).then(r=>r||fetch(e.request)));return}
  // leitor de foto e PDF: baixa na primeira vez e fica
  if(cam.startsWith('vendor/')){e.respondWith(caches.open(PECAS).then(async c=>{const r=await c.match(u.pathname);if(r)return r;const n=await fetch(e.request);if(n.ok)await c.put(u.pathname,n.clone()).catch(()=>{});return n}));return}
  if(ARQ.includes(cam))e.respondWith(caches.match(u.pathname,{cacheName:CASCA}).then(r=>r||fetch(e.request)))});
