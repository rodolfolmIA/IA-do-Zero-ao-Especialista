const{cria}=require('../relogio.js');let ok=0;const er=[],ig=(a,b,m)=>JSON.stringify(a)===JSON.stringify(b)?ok++:er.push(`${m}: veio ${JSON.stringify(a)}, esperado ${JSON.stringify(b)}`);
const loja=()=>{const m={};return{m,ler:i=>m[i]??null,gravar:(i,x)=>{x==null?delete m[i]:m[i]=x}}};
const novo=(o={})=>{const l=o.loja||loja(),v=[];return{l,v,r:cria({id:'orcamento',min:22,loja:l,aba:o.aba||'a',marca:i=>v.push(i),...o})}};
// anda de segundo em segundo, com um toque a cada `toque` segundos
const anda=(r,de,ate,toque=60)=>{let e;for(let t=de;t<=ate;t++){if(toque&&(t-de)%toque===0)r.sinal(t);e=r.bate(t)}return e};
let x=novo();anda(x.r,0,660);ig([x.v,x.l.m.orcamento.s],[[],660],'11 minutos exatos não marcam');x.r.sinal(661);x.r.bate(661);ig([x.v,x.l.m],[['orcamento'],{}],'11 minutos e 1 segundo marcam uma vez, e os segundos somem');anda(x.r,662,1500);ig(x.v,['orcamento'],'não marca duas vezes');
x=novo();x.r.bate(0);x.r.visivel(false,0);anda(x.r,1,1800);ig([x.v,x.l.m.orcamento],[[],undefined],'30 minutos escondida não contam');
x=novo();anda(x.r,0,1800,0);ig([x.v,x.l.m.orcamento.s],[[],180],'30 minutos sem sinal contam só três');
x=novo();x.r.bate(0);x.r.video(true,0);anda(x.r,1,300,0);x.r.video(false,300);anda(x.r,301,1800,0);ig(x.l.m.orcamento.s,480,'vídeo de cinco minutos conta cinco, e mais três de silêncio');
{const l=loja(),a=novo({loja:l});anda(a.r,0,480);const b=novo({loja:l,aba:'b'});anda(b.r,90000,90240);ig([a.v,b.v],[[],['orcamento']],'oito minutos hoje e quatro amanhã marcam')}
{const l=loja(),a=novo({loja:l,aba:'a'}),b=novo({loja:l,aba:'b'});for(let t=0;t<=480;t++){for(const q of[a,b]){if(t%30===0)q.r.sinal(t);q.r.bate(t)}}const s=l.m.orcamento.s;ig(s>=478&&s<=482,true,'duas abas por oito minutos somam oito: '+s)}
{const l=loja(),a=novo({loja:l,aba:'a'}),b=novo({loja:l,aba:'b'});anda(a.r,0,100);a.r.visivel(false,100);b.r.visivel(true,100);for(let t=101;t<=200;t++){a.r.bate(t);if(t%30===0)b.r.sinal(t);b.r.bate(t)}ig(l.m.orcamento.s>=185,true,'a outra aba assume em segundos: '+l.m.orcamento.s)}
x=novo({recusou:()=>true});anda(x.r,0,3600);ig(x.v,[],'“não assistida” continua valendo depois de uma hora');x=novo({pronta:()=>true});anda(x.r,0,3600);ig(x.v,[],'aula concluída: o relógio nem começa');
x=novo();anda(x.r,0,60);x.r.sinal(5000);x.r.bate(5000);ig(x.l.m.orcamento.s,65,'celular que dormiu não ganha tempo');x=novo();anda(x.r,0,100);x.r.visivel(false,100);x.r.visivel(true,900);anda(x.r,901,960);ig(x.l.m.orcamento.s>=155&&x.l.m.orcamento.s<=161,true,'saiu e voltou: '+x.l.m.orcamento.s);
x=novo();anda(x.r,0,430);ig(x.r.texto(),'7 de 11 minutos para marcar sozinha','a linha discreta');x=novo({min:10});anda(x.r,0,301);ig(x.v.length,1,'aula de 10 minutos marca depois de 5');x=novo({min:35});anda(x.r,0,1050);ig(x.v.length,0,'aula de 35 minutos: 17min30s ainda não');x.r.sinal(1051);x.r.bate(1051);ig(x.v.length,1,'e um segundo depois, sim');
x=novo({loja:{ler:()=>'lixo',gravar(){}}});anda(x.r,0,10);ig(x.v,[],'dado estragado não quebra');
if(require.main===module){console.log(er.length?`FALHOU ${er.length} de ${ok+er.length}\n${er.join('\n')}`:`relogio: ${ok} provas certas`);process.exitCode=er.length?1:0;}
module.exports={ok:()=>ok,ruim:er};
