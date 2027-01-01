// GUARDA: onde os dados moram. Tudo fica no banco do próprio navegador (IndexedDB), neste aparelho. Nada sai daqui sozinho.
// Cada registro tem id, t (tipo), mudado (hora da última mudança) e, se saiu, apagado. É isso que permite juntar dois celulares sem perder nada.
(raiz=>{
'use strict';
const BANCO='orcamento-familia',APP='orcamento-da-familia',VOLTAS=600000;
let db=null,mem=null; // mem: navegador sem banco (aba anônima antiga). Funciona, mas some ao fechar, e a tela avisa
const promete=r=>new Promise((s,n)=>{r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error)});
function abre(){if(db||mem)return Promise.resolve();return new Promise(s=>{let r;const falha=()=>{mem={itens:new Map(),arquivos:new Map()};s()};try{r=indexedDB.open(BANCO,1)}catch(e){return falha()}
  r.onupgradeneeded=()=>{const d=r.result;for(const n of['itens','arquivos'])if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})};
  r.onsuccess=()=>{db=r.result;db.onversionchange=()=>{db.close();db=null};s()};r.onerror=falha;r.onblocked=falha})}
async function mexe(loja,modo,f){await abre();if(mem)return f(null,mem[loja]);const tx=db.transaction(loja,modo),fim=new Promise((s,n)=>{tx.oncomplete=s;tx.onerror=()=>n(tx.error);tx.onabort=()=>n(tx.error||new Error('sem espaço'))}),v=await f(tx.objectStore(loja));await fim;return v}
const todos=()=>mexe('itens','readonly',(l,m)=>m?[...m.values()]:promete(l.getAll()));
// grava um ou vários registros de uma vez: ou entram todos, ou não entra nenhum
const grava=lista=>mexe('itens','readwrite',(l,m)=>{for(const x of[].concat(lista))m?m.set(x.id,x):l.put(x)});
const zera=()=>Promise.all(['itens','arquivos'].map(n=>mexe(n,'readwrite',(l,m)=>{m?m.clear():l.clear()})));
const arquivos={grava:x=>mexe('arquivos','readwrite',(l,m)=>{m?m.set(x.id,x):l.put(x)}),le:id=>mexe('arquivos','readonly',(l,m)=>m?m.get(id):promete(l.get(id))),tira:id=>mexe('arquivos','readwrite',(l,m)=>{m?m.delete(id):l.delete(id)}),lista:()=>mexe('arquivos','readonly',(l,m)=>m?[...m.keys()]:promete(l.getAllKeys()))};
// pede ao navegador para não apagar os dados quando faltar espaço
const firma=async()=>{try{return await(navigator.storage?.persisted?.())||await navigator.storage?.persist?.()||false}catch(e){return false}};

/* ---------- cópia de segurança ---------- */
const b64=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},de64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function chave(senha,sal,voltas){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(senha.normalize('NFC')),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:sal,iterations:voltas,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
// sem senha, o arquivo é legível. Com senha, vira um cofre: sem ela, ninguém abre, nem o curso
// mais: o que só vai se a pessoa marcar, como os contracheques. Versão antiga do aplicativo ignora
async function fazCopia(itens,senha,mais){const p={app:APP,versao:1,feito:new Date().toISOString(),itens,...mais};if(!senha)return JSON.stringify(p,null,1);
  const sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await chave(senha,sal,VOLTAS),c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(p)));
  return JSON.stringify({app:APP,versao:1,feito:p.feito,cofre:true,voltas:VOLTAS,sal:b64(sal),iv:b64(iv),dados:b64(c)})}
// extrato e mov: o arquivo do banco e cada linha dele. Versão antiga do aplicativo não conhece os dois e pula, sem apagar
const TIPOS=['cfg','lanc','conta','divida','extrato','mov'],LIM=60000;
const valido=x=>x&&typeof x==='object'&&typeof x.id==='string'&&x.id.length<60&&TIPOS.includes(x.t)&&Number.isFinite(x.mudado)&&JSON.stringify(x).length<20000;
async function leCopia(texto,senha){let p;try{p=JSON.parse(texto)}catch(e){throw new Error('Este arquivo não é uma cópia do Orçamento da Família.')}if(!p||p.app!==APP)throw new Error('Este arquivo não é uma cópia do Orçamento da Família.');
  if(p.cofre){if(!senha){const e=new Error('Esta cópia tem senha.');e.senha=true;throw e}
    try{const v=Math.min(Math.max(+p.voltas||0,1e5),5e6),k=await chave(senha,de64(p.sal),v);p=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:de64(p.iv)},k,de64(p.dados))))}catch(e){const x=new Error('A senha não abre esta cópia. Confira e tente de novo.');x.senha=true;throw x}}
  if(!Array.isArray(p.itens)||p.itens.length>LIM)throw new Error('A cópia está incompleta.');return{feito:p.feito,itens:p.itens.filter(valido),fora:p.itens.filter(x=>!valido(x)).length,holerites:Array.isArray(p.holerites)?p.holerites.slice(0,600):[]}}
// junta duas listas: em cada registro vale a mudança mais nova. Devolve só o que precisa ser gravado
function junta(aqui,chega){const m=new Map(aqui.map(x=>[x.id,x])),grava=[];let novos=0,mudados=0;for(const x of chega){const a=m.get(x.id);if(!a){novos++;grava.push(x)}else if(x.mudado>a.mudado){mudados++;grava.push(x)}}return{grava,novos,mudados}}
raiz.GUARDA={abre,todos,grava,zera,arquivos,firma,fazCopia,leCopia,junta,valido,semBanco:()=>!!mem};
if(typeof module==='object')module.exports=raiz.GUARDA;
})(typeof window==='object'?window:globalThis);
