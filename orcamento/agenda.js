// AGENDA: transforma conta em aviso no calendário do celular. Gera o arquivo .ics (iPhone, Outlook e outros) e o endereço do Google Agenda.
// Não envia nada: quem guarda na agenda é a pessoa, no aplicativo dela.
(raiz=>{
'use strict';
const C=raiz.CONTAS||(typeof require==='function'?require('./contas.js'):null),p2=n=>String(n).padStart(2,'0');
const txt=s=>String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
// cada linha do arquivo tem no máximo 75 bytes; o resto desce com um espaço na frente
function dobra(l){const enc=new TextEncoder();if(enc.encode(l).length<=75)return l;const p=[];let a='',n=0;for(const ch of l){const b=enc.encode(ch).length;if(n+b>(p.length?74:75)){p.push(a);a='';n=0}a+=ch;n+=b}p.push(a);return p.join('\r\n ')}
// repetição de todo mês que respeita mês curto (dia 31 vira o último dia) e dia que recua para o mês anterior (dia 1 menos 2 dias)
function regra(dia,menos=0){const d=dia-menos;if(d<1)return`FREQ=MONTHLY;BYMONTHDAY=${d-1}`;if(d<=28||menos)return`FREQ=MONTHLY;BYMONTHDAY=${Math.min(d,28)}`;
  const l=[];for(let i=28;i<=d;i++)l.push(i);return`FREQ=MONTHLY;BYMONTHDAY=${l.join(',')};BYSETPOS=-1`}
const hora=(data,h)=>data.replace(/-/g,'')+'T'+h.replace(':','')+'00';
const maisMin=(h,m)=>{const[a,b]=h.split(':').map(Number),t=a*60+b+m;return`${p2(Math.floor(t/60)%24)}:${p2(t%60)}`};
// evento: {id, titulo, data, hora:'09:00', notas, mensal:true, dia, vezes, avisos:[dias antes]}
function ics(eventos,agora=new Date()){
  const carimbo=agora.toISOString().replace(/[-:]|\.\d{3}/g,''),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Orcamento da Familia//pt-BR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Contas da casa'];
  for(const e of eventos){const h=e.hora||'09:00';L.push('BEGIN:VEVENT',`UID:${txt(e.id)}@orcamento-da-familia`,`DTSTAMP:${carimbo}`,`DTSTART:${hora(e.data,h)}`,`DTEND:${hora(e.data,maisMin(h,15))}`,`SUMMARY:${txt(e.titulo)}`);
    if(e.notas)L.push(`DESCRIPTION:${txt(e.notas)}`);if(e.mensal)L.push(`RRULE:${regra(e.dia||+e.data.slice(8))}${e.vezes?';COUNT='+e.vezes:''}`);L.push('TRANSP:TRANSPARENT');
    for(const n of e.avisos||[0,2])L.push('BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${txt(e.titulo)}`,`TRIGGER:${n?`-P${n}D`:'PT0S'}`,'END:VALARM');
    L.push('END:VEVENT')}
  L.push('END:VCALENDAR');return L.map(dobra).join('\r\n')+'\r\n'}
// o endereço do Google Agenda não aceita alarme: por isso o evento já nasce no dia do aviso (antes = quantos dias antes do vencimento)
function google(e,antes=0){const h=e.hora||'09:00',data=antes?C.soma(e.data,-antes):e.data,dia=e.dia||+e.data.slice(8),q=new URLSearchParams({action:'TEMPLATE',text:e.titulo,dates:`${hora(data,h)}/${hora(data,maisMin(h,15))}`,details:e.notas||''});
  if(e.mensal)q.set('recur',`RRULE:${regra(dia,antes)}${e.vezes?';COUNT='+e.vezes:''}`);return'https://calendar.google.com/calendar/render?'+q.toString()}
// conta do mês (como sai de CONTAS.contasDoMes) vira evento
function evento(c){const mensal=c.repete==='mensal',v=c.valor?` de ${C.reais(c.valor).replace(/\u00a0/g,' ')}`:'';return{id:c.id+(mensal?'':'-'+c.data),titulo:`Pagar ${c.nome}${v}`,data:c.data,mensal,dia:c.dia||+c.data.slice(8),vezes:c.vezes||0,notas:`Vence dia ${C.dataBr(c.data)}${mensal?', todo mês':''}. Anotado no Orçamento da Família. Confira o valor e quem recebe antes de pagar.`}}
raiz.AGENDA={ics,google,evento,regra,dobra};
if(typeof module==='object')module.exports=raiz.AGENDA;
})(typeof window==='object'?window:globalThis);
