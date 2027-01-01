// Google simulado para testar a planilha de acesso: abas, cache, propriedades, e-mail e trava. Executa o Codigo.gs de verdade,
// e nada sai do computador. Quem usa: servico.teste.js. Para testar outra versão: GS=<arquivo> node servico.teste.js
const vm=require('vm'),fs=require('fs'),cr=require('crypto');
module.exports=(dono='dona@example.com')=>{
class Range{constructor(s,r,c,n,m){Object.assign(this,{s,r,c,n,m})}
 getValues(){const o=[];for(let i=0;i<this.n;i++){const l=[];for(let j=0;j<this.m;j++)l.push(this.s.d[this.r-1+i]?.[this.c-1+j]??'');o.push(l)}return o}
 setValues(v){if(v.length!==this.n||v.some(l=>l.length!==this.m))throw Error('dimensões');v.forEach((l,i)=>l.forEach((x,j)=>{if(typeof x==='string'&&/^[=+]/.test(x))throw Error('virou fórmula: '+x);if(typeof x==='string'&&/^\d+([.,:\/ -]\d+)*$/.test(x))throw Error('viraria número ou data: '+x);const dv=this.s.dv?.find(q=>q.c<=this.c+j&&this.c+j<=q.c2&&q.r<=this.r+i&&this.r+i<=q.r2);if(dv&&dv.rigida&&x!==''&&!dv.l.includes(x))throw Error('validação recusou: '+x);if(x===undefined||x===null)x='';const R=this.r-1+i;while(this.s.d.length<=R)this.s.d.push([]);this.s.d[R][this.c-1+j]=x}));return this}
 setValue(x){return this.setValues([[x]])}
 setFontWeight(){return this}setBackground(){return this}setNumberFormat(){return this}setNote(t){(this.s.notas=this.s.notas||{})[this.r+','+this.c]=t;return this}
 setDataValidation(v){(this.s.dv=this.s.dv||[]).push({r:this.r,r2:this.r+this.n-1,c:this.c,c2:this.c+this.m-1,l:v.l,rigida:v.rigida});return this}}
class Sheet{constructor(n){this.n=n;this.d=[];this.max=1000}getName(){return this.n}
 getLastRow(){for(let i=this.d.length;i>0;i--)if(this.d[i-1].some(x=>x!==''&&x!=null))return i;return 0}
 getRange(a,c,n=1,m=1){if(typeof a==='string'){const q=/^([A-Z])(\d+)(?::([A-Z])(\d+)?)?$/.exec(a);if(!q)throw Error('intervalo '+a);const l=x=>x.charCodeAt()-64;const r1=+q[2],c1=l(q[1]),r2=q[3]?(q[4]?+q[4]:this.max):r1,c2=q[3]?l(q[3]):c1;return new Range(this,r1,c1,r2-r1+1,c2-c1+1)}
  if(![a,c,n,m].every(x=>Number.isInteger(x)&&x>0)||a+n-1>this.max||c+m-1>26)throw Error(`fora da aba ${this.n}: ${[a,c,n,m]}`);return new Range(this,a,c,n,m)}
 setFrozenRows(){}setColumnWidth(){return this}hideColumns(){}
 appendRow(l){this.max=Math.max(this.max,this.getLastRow()+1);this.getRange(this.getLastRow()+1,1,1,l.length).setValues([l])}
 deleteRow(i){if(!Number.isInteger(i)||i<2||i>this.d.length)throw Error('linha '+i);this.d.splice(i-1,1)}}
const S={abas:{},props:{},cache:{},emails:[],cota:100,agora:0,lock:0};
const pl={getId:()=>'FALSA',getSheetByName:n=>S.abas[n]||null,insertSheet:n=>{if(S.abas[n])throw Error('já existe a aba '+n);return S.abas[n]=new Sheet(n)},getSpreadsheetTimeZone:()=>'America/Sao_Paulo',toast(){},getUrl:()=>'https://docs.google.com/spreadsheets/d/FALSA/edit'};
const b=x=>[...x].map(v=>v>127?v-256:v),ub=x=>Buffer.from(x.map(v=>v&255));
const D=class extends Date{constructor(...a){a.length?super(...a):super(Date.now()+S.agora)}static now(){return Date.now()+S.agora}};S.dia=iso=>{S.agora=new Date(iso).getTime()-Date.now()};
const dv=()=>{const o={l:[],rigida:false},q={requireValueInList(l){o.l=l;return q},setAllowInvalid(v){o.rigida=!v;return q},build(){return o}};return q};
const ctx=vm.createContext({console:{error:(...a)=>{S.erros=(S.erros||[]);S.erros.push(a.join(' '))},log(){}},Date:D,
 ScriptApp:{AuthMode:{FULL:'FULL'},requireAllScopes(m){if(m!=='FULL')throw Error('modo');if(S.desmarcada)throw Error('Authorization is required')}},
 SpreadsheetApp:{getActiveSpreadsheet:()=>S.web&&(process.env.SEMATIVA||S.semAtiva)?null:(S.copia||pl),openById:id=>{S.porId=(S.porId||0)+1;if(id!=='FALSA')throw Error('planilha errada '+id);return pl},flush(){},newDataValidation:()=>dv(),getUi:()=>({})},
 Session:{getEffectiveUser:()=>({getEmail:()=>dono})},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>S.props[k]??null,getProperties:()=>({...S.props}),setProperty:(k,v)=>{S.props[k]=v},deleteProperty:k=>{delete S.props[k]}})},
 CacheService:{getScriptCache:()=>({get:k=>{const x=S.cache[k];return x&&x.t>D.now()?x.v:null},put:(k,v,t=600)=>{if(typeof v!=='string'||k.length>250)throw Error('cache');S.cache[k]={v,t:D.now()+t*1000}},remove:k=>{delete S.cache[k]}})},
 LockService:{getScriptLock:()=>({tryLock(){if(S.lock)throw Error('trava dentro de trava');S.lock=1;return true},releaseLock(){S.lock=0}})},
 MailApp:{getRemainingDailyQuota:()=>S.cota,sendEmail:m=>{const para=String(m.to).split(',');if(S.semEnvio||S.cota<para.length)throw Error('Service invoked too many times for one day: email.');if(para.some(e=>!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)))throw Error('Invalid email: '+m.to);for(const k in m)if(!['to','name','subject','body','htmlBody','replyTo'].includes(k))throw Error('opção '+k);if(S.lock)S.avisos=(S.avisos||[]).concat('e-mail dentro da trava: '+m.subject);S.cota-=para.length;S.emails.push(m)}},
 ContentService:{MimeType:{JSON:'json'},createTextOutput:t=>({t,setMimeType(){return this}})},
 Utilities:{Charset:{UTF_8:'utf8'},DigestAlgorithm:{SHA_256:'sha256'},sleep(){},formatDate:(d,tz,f)=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).map(x=>[x.type,x.value]));if(/[^yMdHm\/ :-]/.test(f))throw Error('formato '+f);return f.replace('yyyy',p.year).replace('MM',p.month).replace('dd',p.day).replace('HH',p.hour).replace('mm',p.minute)},getUuid:()=>cr.randomUUID(),
  base64EncodeWebSafe:x=>(typeof x==='string'?Buffer.from(x,'utf8'):ub(x)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_'),
  base64DecodeWebSafe:x=>b(Buffer.from(x.replace(/-/g,'+').replace(/_/g,'/'),'base64')),
  newBlob:x=>({getDataAsString:()=>ub(x).toString('utf8')}),
  computeHmacSha256Signature:(t,k)=>b(cr.createHmac('sha256',k).update(t,'utf8').digest()),computeDigest:(a,t)=>b(cr.createHash('sha256').update(t).digest())}});
vm.runInContext(fs.readFileSync(process.env.GS||require('path').join(__dirname,'Codigo.gs'),'utf8'),ctx);
S.ctx=ctx;S.run=f=>vm.runInContext(f,ctx);S.zera=()=>vm.runInContext('typeof aberta!=="undefined"&&(aberta=null)',ctx);S.naWeb=f=>{S.zera();S.web=1;try{return f()}finally{S.web=0;S.zera()}};S.get=()=>S.naWeb(()=>ctx.doGet().t);S.nova=n=>new Sheet(n);S.post=o=>JSON.parse(S.naWeb(()=>ctx.doPost({postData:{contents:typeof o==='string'?o:JSON.stringify(o)}})).t);return S};
