// Google de mentira para testar a ponte do aplicativo da família. Executa o ../orcamento/ponte/Codigo.gs de verdade, com
// o contas.js no fim, como o guia manda copiar. Planilha, Gmail, Agenda e o endereço publicado são imitados aqui: nada sai
// do computador. Quem usa: ponte.teste.js
const vm=require('vm'),fs=require('fs'),cr=require('crypto');
const PASTA=require('path').join(__dirname,'..','orcamento')+'/';
module.exports=(o={})=>{const dono=o.dono||'dona@exemplo.com';
const b=x=>[...x].map(v=>v>127?v-256:v),ub=x=>Buffer.from([...x].map(v=>v&255)),erroApi=(cod,m)=>{const e=new Error(`API call failed with error: ${m}`);e.details={code:cod,message:m};return e};
const S={abas:{},props:{},cache:{},emails:[],agora:0,lock:0,erros:[],gatilhos:[],ui:[],avisos:[],pedidos:[],web:0,labels:[],msgs:[],agendas:{},claude:null,custo:{ler:0,grava:0}};
class Range{constructor(s,r,c,n,m){Object.assign(this,{s,r,c,n,m})}
 getValues(){S.custo.ler++;const o=[];for(let i=0;i<this.n;i++){const l=[];for(let j=0;j<this.m;j++)l.push(this.s.d[this.r-1+i]?.[this.c-1+j]??'');o.push(l)}return o}
 fmt(l,c){let f='';for(const q of this.s.fmts)if(q.r<=l&&l<=q.r2&&q.c<=c&&c<=q.c2)f=q.f;return f}
 setValues(v){S.custo.grava++;if(v.length!==this.n||v.some(l=>l.length!==this.m))throw Error('dimensões');v.forEach((l,i)=>l.forEach((x,j)=>{const f=this.fmt(this.r+i,this.c+j);if(typeof x==='string'&&/^[=+]/.test(x))throw Error('virou fórmula: '+x);if(typeof x==='string'&&f!=='@'&&/^[\d.,:\/ eE%-]*\d[\d.,:\/ eE%-]*$/.test(x))throw Error('viraria número ou data: '+x);if(typeof x==='string'&&x.length>50000)throw Error('célula cheia');if(typeof x==='number'&&!Number.isFinite(x))throw Error('número ruim');const R=this.r-1+i;while(this.s.d.length<=R)this.s.d.push([]);this.s.d[R][this.c-1+j]=x===undefined||x===null?'':x}));return this}
 setFontWeight(){return this}setNote(){return this}setNumberFormat(f){this.s.fmts.push({r:this.r,r2:this.r+this.n-1,c:this.c,c2:this.c+this.m-1,f});return this}}
class Sheet{constructor(n){this.n=n;this.d=[];this.max=o.linhas||1000;this.fmts=[]}getName(){return this.n}getMaxRows(){return this.max}
 getLastRow(){for(let i=this.d.length;i>0;i--)if(this.d[i-1].some(x=>x!==''&&x!=null))return i;return 0}
 insertRowsAfter(d,n){if(d!==this.max)throw Error('linha');const u=this.max;this.max+=n;for(const f of this.fmts)if(f.r2===u)f.r2=this.max}
 getRange(a,c,n=1,m=1){if(typeof a==='string'){const q=/^([A-Z])(\d+):([A-Z])(\d+)?$/.exec(a);if(!q)throw Error('intervalo '+a);const l=x=>x.charCodeAt()-64;return new Range(this,+q[2],l(q[1]),(q[4]?+q[4]:this.max)-q[2]+1,l(q[3])-l(q[1])+1)}
  if(![a,c,n,m].every(x=>Number.isInteger(x)&&x>0)||a+n-1>this.max||c+m-1>26)throw Error(`fora da aba ${this.n}: ${[a,c,n,m]} de ${this.max}`);return new Range(this,a,c,n,m)}
 clearContents(){this.d=[];return this}setFrozenRows(){}setColumnWidth(){}hideColumns(c,n){this.escondidas=[c,n]}protect(){const p={setDescription(){return p},setWarningOnly:v=>{this.aviso=v;return p}};return p}}
const pl={getId:()=>'FALSA',getName:()=>'Orçamento da casa',getSheetByName:n=>S.abas[n]||null,insertSheet:n=>{if(S.abas[n])throw Error('já existe');return S.abas[n]=new Sheet(n)},getSpreadsheetTimeZone:()=>'America/Sao_Paulo',toast(t){S.avisos.push(t)}};
const D=class extends Date{constructor(...a){a.length?super(...a):super(Date.now()+S.agora)}static now(){return Date.now()+S.agora}};S.dia=iso=>{S.agora=new Date(iso).getTime()-Date.now()};
const botao={OK:'OK',CANCEL:'CANCEL'},ui={Button:botao,ButtonSet:{OK:1,OK_CANCEL:2},createMenu:()=>{const m={addItem(t,f){(S.menu=S.menu||[]).push([t,f]);return m},addSeparator(){return m},addToUi(){}};return m},
 alert(a,b2){S.avisos.push(a+' | '+b2);return botao.OK},prompt(a,b2){const r=S.ui.shift();S.avisos.push('? '+a+' | '+b2);return{getSelectedButton:()=>r===undefined||r===null?botao.CANCEL:botao.OK,getResponseText:()=>r||''}}};
const URLPONTE=S.URL='https://script.google.com/macros/s/AKfycbTESTEdaFamilia1234567890/exec';
const resposta=(c,t)=>({getResponseCode:()=>c,getContentText:()=>t});
const acha=id=>{const m=S.msgs.find(x=>x.id===id);if(!m)throw erroApi(404,'Not Found');return m};
const semMail=()=>{if(S.negaGmail)throw erroApi(403,'Insufficient Permission')};
const ctx=vm.createContext({console:{error:(...a)=>S.erros.push(a.join(' ')),log(){}},Date:D,
 ScriptApp:{AuthMode:{FULL:'FULL'},WeekDay:{MONDAY:'MONDAY'},requireAllScopes(){if(S.desmarcada)throw Error('Authorization is required')},getProjectTriggers:()=>S.gatilhos.slice(),deleteTrigger:t=>{S.gatilhos=S.gatilhos.filter(x=>x!==t)},
  newTrigger:f=>{const t={f,getHandlerFunction:()=>f},q={timeBased:()=>q,onWeekDay(d){t.dia=d;return q},atHour(h){t.hora=h;return q},create(){S.gatilhos.push(t);return t}};return q}},
 SpreadsheetApp:{getActiveSpreadsheet:()=>S.web?null:pl,openById:id=>{if(id!=='FALSA')throw Error('planilha errada');return pl},flush(){},getUi:()=>{if(S.web)throw Error('Cannot call SpreadsheetApp.getUi() from this context.');return ui}},
 Session:{getEffectiveUser:()=>({getEmail:()=>dono})},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>S.props[k]??null,setProperty:(k,v)=>{if(typeof v!=='string'||v.length>9000)throw Error('propriedade');S.props[k]=v},deleteProperty:k=>{delete S.props[k]}})},
 CacheService:{getScriptCache:()=>({get:k=>{const x=S.cache[k];return x&&x.t>D.now()?x.v:null},put:(k,v,t=600)=>{if(typeof v!=='string')throw Error('cache');S.cache[k]={v,t:D.now()+t*1000}}})},
 LockService:{getScriptLock:()=>({tryLock(){if(S.ocupado)return false;if(S.lock)throw Error('trava dentro de trava');S.lock=1;return true},releaseLock(){S.lock=0}})},
 MailApp:{sendEmail:m=>{for(const k in m)if(!['to','name','subject','body','htmlBody'].includes(k))throw Error('opção '+k);S.emails.push(m)}},
 ContentService:{MimeType:{JSON:'json'},createTextOutput:t=>({t,setMimeType(){return this}})},
 UrlFetchApp:{fetch:(u,q={})=>{S.pedidos.push([u,q]);if(u===URLPONTE)return resposta(200,S.semPublicar?'<html>Sign in':S.naWeb(()=>ctx.doGet().t));if(u==='https://api.anthropic.com/v1/messages'){const r=S.claude(JSON.parse(q.payload),q);return resposta(r[0],JSON.stringify(r[1]))}throw Error('endereço fora do combinado: '+u)}},
 Utilities:{Charset:{UTF_8:'utf8'},DigestAlgorithm:{SHA_256:'sha256'},sleep(){},getUuid:()=>cr.randomUUID(),
  formatDate:(d,tz,f)=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d).map(x=>[x.type,x.value]));if(f!=='yyyy-MM-dd')throw Error('formato '+f);return`${p.year}-${p.month}-${p.day}`},
  base64Encode:x=>(typeof x==='string'?Buffer.from(x,'utf8'):ub(x)).toString('base64'),base64EncodeWebSafe:x=>ub(x).toString('base64').replace(/\+/g,'-').replace(/\//g,'_'),base64DecodeWebSafe:x=>b(Buffer.from(x.replace(/-/g,'+').replace(/_/g,'/'),'base64')),
  newBlob:x=>({getDataAsString:c=>ub(x).toString(c==='ISO-8859-1'?'latin1':'utf8')}),computeDigest:(a,t)=>b(cr.createHash('sha256').update(t,'utf8').digest())},
 ...(o.semGmail?{}:{Gmail:{Users:{Labels:{list:()=>{semMail();return{labels:S.labels}}},Messages:{list:(eu,q)=>{semMail();if(!q.labelIds?.length)throw Error('pediu a caixa inteira');const l=S.msgs.filter(m=>m.labelIds.includes(q.labelIds[0])).slice(0,q.maxResults).map(m=>({id:m.id}));return l.length?{messages:l}:{}},get:(eu,id)=>{semMail();return acha(id)},Attachments:{get:(eu,m,a)=>{const x=acha(m).guardados?.[a];if(!x)throw erroApi(404,'Not Found');return{data:b(x)}}}}}}}),
 ...(o.semAgenda?{}:{Calendar:{Calendars:{get:id=>{if(!S.agendas[id])throw erroApi(404,'Not Found');return{id}},insert:c=>{if(S.negaAgenda)throw erroApi(403,'Insufficient Permission');const id='c'+Object.keys(S.agendas).length+'@group.calendar.google.com';S.agendas[id]={...c,ev:{}};return{id}}},
  Events:{insert:(e,c)=>{if(!/^[a-v0-9]{5,1024}$/.test(e.id))throw erroApi(400,'Invalid resource id value.');if(S.agendas[c].ev[e.id])throw erroApi(409,'The requested identifier already exists.');S.agendas[c].ev[e.id]=JSON.parse(JSON.stringify(e));return e},update:(e,c,id)=>{if(!S.agendas[c].ev[id])throw erroApi(404,'Not Found');S.agendas[c].ev[id]=JSON.parse(JSON.stringify(e));return e}}}})});
vm.runInContext(fs.readFileSync(process.env.GS||PASTA+'ponte/Codigo.gs','utf8')+'\n\n'+(o.semContas||process.env.INTEIRO?'':fs.readFileSync(PASTA+'contas.js','utf8')),ctx);
S.ctx=ctx;S.run=f=>{vm.runInContext('aberta=null',ctx);return vm.runInContext(f,ctx)};S.naWeb=f=>{const w=S.web;vm.runInContext('aberta=null',ctx);S.web=1;try{return f()}finally{S.web=w;vm.runInContext('aberta=null',ctx)}};
S.post=o2=>JSON.parse(S.naWeb(()=>ctx.doPost({postData:{contents:typeof o2==='string'?o2:JSON.stringify(o2)}})).t);
// liga um celular como a pessoa faz: menu, endereço, nome. Devolve o link que chegou no e-mail
S.liga=(nome='Celular da cozinha')=>{S.ui=S.props.ENDERECO?[nome]:[URLPONTE,nome];S.run('ligarCelular()');const l=/https:\S+#ponte=\S+/.exec(S.emails.at(-1).body)[0];return{link:l,chave:/chave=([\w-]+)/.exec(l)[1]}};
return S};
