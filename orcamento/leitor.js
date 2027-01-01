// LEITOR: transforma fala, foto, PDF, extrato, aviso do banco, boleto e Pix em lançamentos para a pessoa conferir.
// Só lê texto e devolve dados: não guarda nada, não usa a internet e não decide sozinho. Quem aprova é a pessoa.
// O aplicativo, o laboratório "Fale com o app" do curso e os testes (kit/orcamento.teste.js) usam este mesmo arquivo.
(raiz=>{
'use strict';
const C=raiz.CONTAS||(typeof require==='function'?require('./contas.js'):null);
const{centavos,chao,soma,semana,existe,noMes,maisMes,dias,categoria,parecido,bonito}=C,p2=n=>String(n).padStart(2,'0');
const VAL='(?:\\d{1,3}(?:\\.\\d{3})+(?:,\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';

/* ---------- números falados ---------- */
const UN={zero:0,um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19};
const DZ={vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90};
const CE={cem:100,cento:100,duzentos:200,duzentas:200,trezentos:300,trezentas:300,quatrocentos:400,quatrocentas:400,quinhentos:500,quinhentas:500,seiscentos:600,seiscentas:600,setecentos:700,setecentas:700,oitocentos:800,oitocentas:800,novecentos:900,novecentas:900};
const numPal=p=>p in UN?UN[p]:p in DZ?DZ[p]:p in CE?CE[p]:null;
// "quarenta e cinco reais e noventa" vira "45 reais e 90". "3 mil" vira "3000". "uma pizza" continua "uma pizza"
function emDigitos(texto){
  const t=String(texto||'').replace(/[\u00a0]/g,' ').replace(/([a-zà-ú])[,;](?=\s)/gi,'$1 ,').split(/\s+/).filter(Boolean),s=[];
  for(let i=0;i<t.length;){
    const w=chao(t[i]).replace(/[^a-z0-9.,]/g,'');let v=numPal(w),dig=/^\d{1,3}$/.test(w)&&/^mil(h|$)/.test(chao(t[i+1]||''));
    const artigo=/^(um|uma)$/.test(w)&&!/^(real|reais|mil|milhao|centavos?|e)$/.test(chao(t[i+1]||''));
    if((v===null||artigo)&&!dig&&w!=='mil'){s.push(t[i]);i++;continue}
    // total: já fechado por "mil". cur: o grupo aberto. piso: só entra número menor que o último
    let total=0,cur=0,piso=1000,j=i,algum=false,mil=false;
    for(;j<t.length;){let x=chao(t[j]).replace(/[^a-z0-9]/g,''),k=j;
      if(x==='e'&&algum){k=j+1;x=chao(t[k]||'').replace(/[^a-z0-9]/g,'')}
      if(x==='mil'&&!mil){total=(cur||1)*1000;cur=0;piso=1000;mil=true;algum=true;j=k+1;continue}
      if(/^milh(ao|oes)$/.test(x)&&algum&&!mil&&total===0){total=cur*1e6;cur=0;piso=1000;j=k+1;continue}
      let n=numPal(x);if(n===null&&/^\d{1,3}$/.test(x)&&(!algum||mil&&piso===1000))n=+x;
      if(n===null||n>=piso)break;
      cur+=n;algum=true;piso=n>=100?100:n>=20&&n%10===0&&x in DZ?10:0;j=k+1;if(!piso){
        // depois da unidade só "mil" continua o mesmo número
        if(/^mil(h(ao|oes))?$/.test(chao(t[j]||''))&&!mil)continue;break}}
    s.push(String(total+cur));i=j}
  return s.join(' ').replace(/ ,/g,',')}

/* ---------- datas faladas e escritas ---------- */
const MES={jan:1,fev:2,mar:3,abr:4,mai:5,jun:6,jul:7,ago:8,set:9,out:10,nov:11,dez:12},MESRE='(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*';
const DIAS={domingo:0,segunda:1,terca:2,quarta:3,quinta:4,sexta:5,sabado:6};
const monta=(a,m,d)=>{const s=`${a}-${p2(m)}-${p2(d)}`;return existe(s)?s:null};
// sem ano escrito, vale o ano que deixa a data mais perto da referência, sem passar muito dela
function comAno(d,m,ref,folga=20){const a=+ref.slice(0,4);for(const x of[a+1,a,a-1]){const s=monta(x,m,d);if(s&&dias(ref,s)<=folga)return s}return monta(a,m,d)}
const ano4=a=>a==null?null:+a<100?2000+ +a:+a;
// texto já sem acento. futuro:true procura a próxima data (contas); sem isso, a última que passou (gastos)
function achaData(t,h,futuro){let m;
  if(m=/\b(\d{4})-(\d{2})-(\d{2})\b/.exec(t))return{data:monta(m[1],+m[2],+m[3]),tira:m[0]};
  if(m=/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?\b/.exec(t)){const s=m[3]?monta(ano4(m[3]),+m[2],+m[1]):comAno(+m[1],+m[2],h,futuro?330:20);if(s)return{data:s,tira:m[0]}}
  if(m=new RegExp('\\b(?:dia )?(\\d{1,2}) (?:de )?'+MESRE+'(?: (?:de )?(\\d{4}))?\\b').exec(t)){const s=m[3]?monta(+m[3],MES[m[2]],+m[1]):comAno(+m[1],MES[m[2]],h,futuro?330:20);if(s)return{data:s,tira:m[0]}}
  if(m=/\bante ?ontem\b/.exec(t))return{data:soma(h,-2),tira:m[0]};
  if(m=/\bontem\b/.exec(t))return{data:soma(h,-1),tira:m[0]};
  if(m=/\b(?:depois de amanha)\b/.exec(t))return{data:soma(h,2),tira:m[0]};
  if(m=/\bamanha\b/.exec(t))return{data:soma(h,1),tira:m[0]};
  if(m=/\bhoje\b/.exec(t))return{data:h,tira:m[0]};
  if(m=/\b(?:todo )?dia (\d{1,2})\b/.exec(t)){const d=+m[1];if(d>=1&&d<=31){const mm=h.slice(0,7);let s=noMes(mm,d);if(futuro&&s<h)s=noMes(maisMes(mm,1),d);if(!futuro&&s>h)s=noMes(maisMes(mm,-1),d);return{data:s,tira:m[0],dia:d}}}
  if(m=/\b(?:n[ao] |nesta |neste )?(domingo|segunda|terca|quarta|quinta|sexta|sabado)(?:[- ]feira)?(?: passad[ao])?\b/.exec(t)){const a=DIAS[m[1]],b=semana(h);let n=futuro?(a-b+7)%7:-((b-a+7)%7);if(!futuro&&n===0&&/passad/.test(m[0]))n=-7;return{data:soma(h,n),tira:m[0]}}
  return null}

/* ---------- frase falada ou escrita ---------- */
// acha o valor e a parcela. Devolve centavos e o pedaço que saiu do texto
function achaValor(t){let m;const R='(?:r\\$ ?)?',U='(?: ?(?:reais|real|contos?|pilas?|mangos?))';
  // "10 vezes de 30 reais", "10x de R$ 30"
  if(m=new RegExp(`(?:\\bem )?\\b(\\d{1,2}) ?(?:x|vezes|parcelas|prestacoes) (?:iguais )?de ${R}(${VAL})(?:${U}(?: e (\\d{1,2})(?: centavos)?)?| e (\\d{2})\\b)?`).exec(t)){const v=centavos(m[2])+(+(m[3]||m[4]||0));return{parcela:v,de:+m[1],tira:m[0]}}
  let de=0,resto=t,corte=[];if(m=/\b(?:em )?(\d{1,2}) ?(?:x|vezes|parcelas|prestacoes)(?: sem juros| iguais)?\b/.exec(t)){de=+m[1];resto=t.replace(m[0],' | ');corte.push(m[0])}
  const tenta=[
    [new RegExp(`(?:r\\$ ?)(${VAL})(?:${U})?(?: e (\\d{1,2}) centavos)?`),1],
    [new RegExp(`\\b(${VAL})${U}(?: e (\\d{1,2})(?: centavos)?\\b)?`),1],
    [/\b(\d{1,2}) centavos\b/,2],
    [/\b(\d{1,5}) e (\d{2})\b(?! ?(?:x|vezes|parcelas|\/))/,3]];
  for(const[re,k]of tenta)if(m=re.exec(resto)){const v=k===2?+m[1]:centavos(m[1])+(+(m[2]||0));if(v>0)return{valor:v,de,tira:m[0],corte}}
  // sem "reais": o maior número que não é dia, data nem quantidade
  const s=resto.replace(/\b(?:dia|vence|vencimento)\s+\d{1,2}\b/g,' ').replace(/\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/g,' ').replace(new RegExp('\\b\\d{1,2} (?:de )?'+MESRE+'\\b','g'),' ').replace(/\b\d{1,2} (?:horas?|h|kg|quilos?|litros?|itens|unidades|pessoas|anos|dias|meses|gramas)\b/g,' ');
  const n=[...s.matchAll(new RegExp(`(?:^|[^\\d.,/])(${VAL})(?=$|[^\\d/.,]|[.,](?:\\s|$))`,'g'))].map(x=>[centavos(x[1]),x[1]]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0])[0];
  return n?{valor:n[0],de,tira:n[1],corte}:{valor:0,de,corte}}

function forma(t,formas){
  // o nome que a família deu ao cartão vale mais que a palavra solta
  for(const f of formas||[]){const k=chao(f.nome);if(k.length>2&&!/^(pix|dinheiro|debito|credito|cartao)$/.test(k)&&t.includes(k))return{id:f.id,tira:k}}
  const de=tipo=>((formas||[]).find(f=>f.tipo===tipo)||{}).id||tipo;let m;
  if(m=/\b(?:n[oa] |pel[oa] |com |de )?(?:cartao de |cartao )?debito\b/.exec(t))return{id:de('debito'),tira:m[0]};
  if(m=/\b(?:n[oa] |pel[oa] |com |de |via |por )?(?:um )?pix\b/.exec(t))return{id:de('pix'),tira:m[0]};
  if(m=/\b(?:em |no |com )?(?:dinheiro|especie)\b/.exec(t))return{id:de('dinheiro'),tira:m[0]};
  if(m=/\b(?:n[oa] |pel[oa] |com |de )?(?:cartao de credito|credito|cartao)\b/.exec(t))return{id:de('cartao'),tira:m[0]};
  if(m=/\b(?:n[oa] |com |por )?boleto\b/.exec(t))return{id:de('debito'),tira:m[0]};
  return null}
const maiusc=s=>s?s[0].toUpperCase()+s.slice(1):s;
// tira do texto original (com acento) os pedaços que já foram entendidos no texto sem acento
function tiraPartes(orig,partes){let t=orig;for(const p of partes.filter(Boolean).sort((a,b)=>b.length-a.length)){const i=chao(t).indexOf(p);if(i>=0&&chao(t).length===t.length)t=t.slice(0,i)+' '+t.slice(i+p.length)}return t}
const PONTAS=/^(?:(?:e|a|o|as|os|um|uma|no|na|nos|nas|em|de|do|da|dos|das|com|num|numa|pro|pra|para|ao|ate|por|pelo|pela|que|la|ali|foi|foram|deu|la no|la na)\s+)+|(?:\s+(?:e|a|o|no|na|em|de|do|da|com|pra|para|por|que|foi|vence|vencendo|todo|toda|mes|meses))+$/gi;
function descricao(orig,partes){let t=tiraPartes(orig,partes).replace(/[|,;:!?]+/g,' ').replace(/\s+\.|\.(?=\s|$)/g,' ').replace(/\s+/g,' ').trim(),a;
  do{a=t;t=t.replace(PONTAS,'').trim()}while(t!==a);return maiusc(t).slice(0,60)}

// ctx: {hoje, formas:[{id,nome,tipo}], pessoas:[{id,nome}], regras, contas:[{id,nome}], dividas:[{id,nome}]}
// tipos: gasto, entrada, conta (a pagar), pago (conta que já estava na agenda), pergunta
// "devo 2.400 no cartão, juros de 12% ao mês, parcela de 320": vira a ficha da dívida, e nunca um gasto
const DEVE=/\b(?:(?:eu |a gente |nos )?(?:devo|devemos|deve)|(?:estou|to|tou|estamos) devendo|(?:tenho|temos|fiz) (?:uma )?divida)\b/;
function divida(orig,t,r){const partes=[DEVE.exec(t)[0]],tira=re=>{const m=re.exec(t);if(m){partes.push(m[0]);t=t.replace(m[0],' | ')}return m};let m;
  const d={...r,tipo:'divida',juros:null,parcela:0,restam:0};
  if(m=tira(/\b(?:(?:com|a|e) )?(?:juros?|taxa)?(?: de| a)? ?(\d{1,3}(?:[.,]\d{1,2})?) ?(?:%|por cento)(?: (?:ao|por|a cada) (mes|ano))?(?: de juros?)?/)){const j=parseFloat(m[1].replace(',','.'));d.juros=m[2]==='ano'?Math.round((Math.pow(1+j/100,1/12)-1)*1e4)/100:j}
  if(m=tira(new RegExp(`\\b(?:(?:em|faltam?|restam?|sao|mais) )*(\\d{1,3}) ?(?:x|vezes|parcelas|prestacoes) (?:iguais )?de (?:r\\$ ?)?(${VAL})(?: reais)?(?: e (\\d{2}))?`)))d.restam=+m[1],d.parcela=centavos(m[2])+(+(m[3]||0));
  else{if(m=tira(new RegExp(`\\b(?:(?:com|a|e|pago|pagando) )*(?:parcelas?|prestac(?:ao|oes)) (?:mensal |mensais )?(?:de |e )?(?:r\\$ ?)?(${VAL})(?: reais)?(?: e (\\d{2}))?`))||(m=tira(new RegExp(`\\b(?:pago|pagando|pagamos) (?:r\\$ ?)?(${VAL})(?: reais)?(?: e (\\d{2}))? (?:por|ao|todo) mes`))))d.parcela=centavos(m[1])+(+(m[2]||0));
    if(m=tira(/\b(?:(?:em|faltam?|restam?|mais) )+(\d{1,3}) ?(?:x|vezes|parcelas|prestacoes)\b/))d.restam=+m[1]}
  if(m=tira(/\b(?:vence |vencendo )?(?:todo )?dia (\d{1,2})\b/))if(+m[1]>=1&&+m[1]<=31)d.dia=+m[1];
  const v=achaValor(t);if(v.tira)partes.push(v.tira);d.valor=v.valor||0;const resto=v.tira?t.replace(v.tira,' | '):t;
  if(achaValor(resto.replace(/\b\d{4}\b/g,' ')).valor)d.falta.push('uma');
  d.desc=descricao(orig,partes).replace(/^(?:reais|real)\s+/i,'').replace(/\s+(?:juros?|ao mes|por mes)$/i,'').replace(/^[a-zà-ú]/,x=>x.toUpperCase());
  if(!d.valor)d.falta.push('valor');if(!d.desc)d.falta.push('desc');return d}
const LEMBRA=/\b(?:(?:me )?lembr(?:a|e|ar|ete)(?: me)?|nao (?:me )?(?:deix[ae] |posso |vou )?(?:eu )?esquecer|anota (?:ai )?que)(?: de| que| para| pra)*(?: eu)?(?: tenho que| preciso)?(?: pagar| do pagamento| o pagamento)?(?: d[aeo])?\b/;
function frase(texto,ctx={}){
  const h=ctx.hoje||C.hoje(),limpo=String(texto||'').replace(/\s+/g,' ').trim().replace(/[.!]+$/,''),orig=emDigitos(limpo),t=chao(orig);
  const r={tipo:'gasto',valor:0,data:h,desc:'',cat:'',forma:'',pessoa:'',texto:limpo,falta:[]};if(!t)return{...r,falta:['valor']};
  const p=pergunta(t,h);if(p)return{...r,tipo:'pergunta',...p};
  if(DEVE.test(t)&&!/\bdeve (?:ser|ter|dar|custar|vir|estar)\b/.test(t))return divida(orig,t,r);
  const partes=[];
  let entrada=/\b(recebi|recebemos|recebeu|caiu o|caiu na conta|entrou|ganhei|ganhamos|salario caiu|depositaram|me pagaram|me pagou|vendi)\b/.exec(t);
  const vence=LEMBRA.exec(t)||/\b(vence|vencendo|vencimento|a pagar|pra pagar|para pagar|tenho que pagar|preciso pagar|todo mes|todo dia \d+|mensal)\b/.exec(t),pagou=/\b(paguei|pagamos|pagou|quitei|ja paguei)\b/.test(t);
  const v=achaValor(t);if(v.tira)partes.push(v.tira);(v.corte||[]).forEach(x=>partes.push(x));
  if(entrada&&!vence)r.tipo='entrada',partes.push(entrada[0]);else if(vence&&!pagou)r.tipo='conta',partes.push(vence[0]);
  const semValor=v.tira?t.replace(v.tira,' | '):t,d=achaData(semValor,h,r.tipo==='conta');if(d&&d.data){r.data=d.data;partes.push(d.tira);if(d.dia)r.dia=d.dia}
  if(r.tipo==='conta'){r.repete=/\b(todo mes|todos os meses|mensal|todo dia)\b/.test(t)?'mensal':'unica';r.dia=+r.data.slice(8);for(const x of['todo mes','todos os meses','mensal','vence','vencendo','vencimento','todo'])if(t.includes(x))partes.push(x)}
  const f=forma(t,ctx.formas);if(f&&r.tipo!=='entrada'){r.forma=f.id;partes.push(f.tira)}
  // quem gastou: "a Ana gastou", "para o Pedro". O nome só sai da descrição quando vem colado em um desses jeitos
  for(const pe of ctx.pessoas||[]){const n=chao(pe.nome).trim();if(n.length<2)continue;const e=n.replace(/[^a-z0-9 ]/g,'');if(new RegExp(`\\b${e}\\b`).test(t)){r.pessoa=pe.id;const m=new RegExp(`\\b(?:(?:para|pra|pro|com|do|da) )?(?:[oa] )?${e}\\b`).exec(t);if(m)partes.push(m[0]);break}}
  const vb=/\b(?:eu |a gente |nos )?(gastei|gastou|gastamos|paguei|pagou|pagamos|quitei|comprei|comprou|compramos|usei|usou|custou|anotar?|lancar?|colocar?|poe|bota|registrar?|foram|foi|deu)\b/.exec(t);if(vb)partes.push(vb[0]);
  if(v.parcela){r.valor=v.parcela;r.parc={n:1,de:v.de};r.total=v.parcela*v.de}
  else if(v.de>1&&v.valor){r.total=v.valor;r.valor=Math.round(v.valor/v.de);r.parc={n:1,de:v.de}}
  else r.valor=v.valor||0;
  r.desc=descricao(orig,partes);
  // "paguei a luz": conta ou dívida que já está na agenda
  if(pagou&&!r.parc){let m=null,n=0;for(const c of[...(ctx.contas||[]),...(ctx.dividas||[])]){const s=parecido(c.nome,limpo);if(s>n)m=c,n=s}if(m&&n>=.5)return{...r,tipo:'pago',conta:m.id,desc:m.nome,falta:[]}}
  if(r.tipo==='conta')r.desc=r.desc.replace(/^conta (?:de |do |da )/i,'').replace(/^[a-zà-ú]/,x=>x.toUpperCase());
  r.cat=r.tipo==='entrada'?'':categoria(limpo,ctx.regras)||'';
  if(r.cat==='fora')r.cat='';
  if(!r.desc)r.desc=r.tipo==='entrada'?'Entrada':r.cat?C.nomeCat(r.cat):'';
  if(r.tipo==='gasto'&&!r.forma&&r.parc)r.forma=((ctx.formas||[]).find(x=>x.tipo==='cartao')||{}).id||'cartao';
  if(!r.valor)r.falta.push('valor');if(!r.desc)r.falta.push('desc');if(r.tipo==='gasto'&&!r.cat)r.falta.push('cat');
  return r}

// "gastei 50 no mercado e 30 na farmácia" são dois gastos. "45 e 90 na farmácia" é um só, de 45,90
function frases(texto,ctx={}){
  if(DEVE.test(chao(texto)))return[frase(texto,ctx)];
  const o=emDigitos(String(texto||'').replace(/\s+/g,' ').trim()),t=chao(o),corte=[0],re=new RegExp(`(?: e| mais|,|;)(?: mais| depois| tambem)* (?=(?:gastei |paguei |comprei )?(?:r\\$ ?)?${VAL}(?: ?(?:reais|real))?(?: e \\d{1,2}(?: centavos)?)? (?:de|do|da|no|na|nos|nas|em|com|pro|pra|para|num|numa)\\b(?! ?\\d))`,'g');let m;
  if(t.length===o.length)while(m=re.exec(t)){const antes=t.slice(corte[corte.length-1],m.index),c=/^\d{2} (.+)$/.exec(t.slice(m.index+m[0].length));
    // "189 e 90 no cartão": depois do número vem o jeito de pagar, e não outro lugar. São centavos
    if(c&&/(?:^|[^\d.,])\d{1,5}$/.test(antes)){const f=forma(c[1],ctx.formas);if(f&&c[1].indexOf(f.tira)<=5)continue}
    // o pedaço de antes precisa ter valor e lugar, senão é "45 e 90"
    if(new RegExp(`${VAL}(?: ?(?:reais|real))?(?: e \\d{1,2}(?: centavos)?)? (?:de|do|da|no|na|nos|nas|em|com|pro|pra|para|num|numa) [a-z]`).test(antes)||new RegExp(`[a-z]{3,}.* (?:r\\$ ?)?${VAL}(?: ?(?:reais|real))?$`).test(antes)&&!/^(?:ontem |hoje |eu )?(?:gastei|paguei|comprei|foi|deu)(?: r\$)? ?[\d.,]+$/.test(antes.trim()))corte.push(m.index+m[0].length)}
  // "mercado 80 e farmácia 25": o nome vem antes do valor nas duas pontas
  if(corte.length===1&&t.length===o.length){const q=new RegExp(`(?: e|,|;) (?=[a-z][a-z ]{2,30} (?:r\\$ ?)?${VAL}(?: ?(?:reais|real))?(?= e |,|;| (?:hoje|ontem|tudo|n[oa]) |$))`,'g');
    while(m=q.exec(t))if(new RegExp(`[a-z]{3,} (?:r\\$ ?)?${VAL}(?: ?(?:reais|real))?(?: e \\d{1,2}(?: centavos)?)?$`).test(t.slice(corte[corte.length-1],m.index)))corte.push(m.index+m[0].length)}
  if(corte.length===1)return[frase(texto,ctx)];
  const p=corte.map((c,i)=>o.slice(c,corte[i+1]??o.length).replace(/(?:\s+e|\s+mais|[,;])+\s*$/,'').trim()),r=p.map(x=>frase(x,ctx)),h=ctx.hoje||C.hoje(),com=p.filter(x=>achaData(chao(x).replace(/r\$ ?[\d.,]+/g,' '),h));
  if(com.length===1){const d=r[p.indexOf(com[0])].data;r.forEach(x=>{x.data=d})}
  if(/\btudo\b/.test(t)){const f=r.map(x=>x.forma).filter(Boolean).pop();if(f)r.forEach(x=>{x.forma=x.forma||f;x.desc=x.desc.replace(/\s*\btudo\b\s*/i,' ').trim()})}
  const dono=r.find(x=>x.pessoa);if(dono)r.forEach(x=>{x.pessoa=x.pessoa||dono.pessoa});
  return r.every(x=>x.valor)?r:[frase(texto,ctx)]}

/* ---------- perguntas por voz ---------- */
function pergunta(t,h){
  if(!/^(?:e |oi |ola |me (?:diz|fala|mostra) |mostra |qual|quais|quanto|quando|o que|como|tem )/.test(t))return null;
  if(/^quanto custou|^quanto foi/.test(t))return null;
  const mes=/mes passado/.test(t)?maisMes(h.slice(0,7),-1):(()=>{const m=new RegExp('\\bem '+MESRE+'\\b').exec(t);if(!m)return h.slice(0,7);const x=MES[m[1]];let s=`${h.slice(0,4)}-${p2(x)}`;return s>h.slice(0,7)?maisMes(s,-12):s})();
  if(/\b(ainda|posso gastar|da para gastar|sobra|sobrou|resta|falta gastar)\b/.test(t)){const c=categoria(t.replace(/.*(?:com|de|em|no|na) /,''))||'';return{pergunta:'livre',mes,cat:c&&c!=='fora'?c:''}}
  if(/\b(vence|vencem|vencer|pagar|contas)\b/.test(t))return{pergunta:'contas',mes};
  if(/\b(divida|dividas|devo|devendo)\b/.test(t))return{pergunta:'dividas',mes};
  if(/\b(gastei|gastamos|gasto|gastos|gastou|foi)\b/.test(t)){const c=categoria(t);return{pergunta:'gasto',mes,cat:c&&c!=='fora'?c:''}}
  return null}

/* ---------- nota fiscal e comprovante (texto que veio da foto) ---------- */
// a leitura troca letra por número: conserta só dentro de pedaços que já são quase um número
const conserta=l=>l.replace(/[\u00a0\t]/g,' ').replace(/(\d)\s*([.,])\s+(\d{2})(?!\d)/g,'$1$2$3').replace(/(^|[^A-Za-z])([\dOoIl|SB]*\d[\dOoIl|SB]*[.,][\dOoIl|SB]{2})(?![A-Za-z])/g,(m,a,x)=>a+x.replace(/[Oo]/g,'0').replace(/[Il|]/g,'1').replace(/S/g,'5').replace(/B/g,'8'));
const valores=l=>[...l.matchAll(/(?:^|[^\d.,])(\d{1,3}(?:[.,]\d{3})*[.,]\d{2}|\d+[.,]\d{2})(?![\d.,]*\d)/g)].map(m=>centavos(m[1].replace(/[.,](?=\d{3}(?:\D|$))/g,'')));
const CABECA=/cnpj|c\.n\.p\.j|cpf|inscr|documento auxiliar|nota fiscal|nfc-?e|nf-?e|cupom|danfe|extrato n|sat\b|consumidor|via cliente|via do cliente|comprovante|estabelecimento|^\W*$|\brua\b|\bav\b|avenida|rodovia|bairro ?:|\bcep\b|fone|telefone|\bie\b|\bim\b|www|http|codigo|descri|qtd|^\d/;
function cupom(texto,ctx={}){
  const h=ctx.hoje||C.hoje(),linhas=String(texto||'').split(/\r?\n/).map(conserta).map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean),b=linhas.map(l=>chao(l).replace(/\bt0ta[l1i]\b|\btota[1i]\b|\biotal\b|\brotal\b/g,'total'));
  const PESO=[[/valor a pagar|total a pagar/,9],[/valor pago|total pago/,8],[/valor total|total geral|total r\$|total da compra|total do pedido/,7],[/^\W*total\b/,6],[/\bvalor\b.*r?\$?/,4],[/\btotal\b/,3]],NAO=/tribut|imposto|desconto|troco|subtotal|sub-total|sub total|\bitens\b|qtd|quantidade|acrescimo|aprox|economi|fonte|lei 12/;
  let melhor=null;b.forEach((l,i)=>{if(NAO.test(l)&&!/valor a pagar|total a pagar/.test(l))return;const p=PESO.find(x=>x[0].test(l));if(!p)return;let v=valores(linhas[i]);if(!v.length&&i+1<linhas.length&&!NAO.test(b[i+1]))v=valores(linhas[i+1]);if(v.length){const x=v[v.length-1];if(x>0&&(!melhor||p[1]>melhor.p))melhor={v:x,p:p[1]}}});
  // cartão, pix ou dinheiro com valor ao lado confirma o total
  const pagos=[];b.forEach((l,i)=>{if(/credito|debito|pix|dinheiro|cartao/.test(l)&&!NAO.test(l))valores(linhas[i]).forEach(v=>pagos.push(v))});
  const troco=(()=>{const i=b.findIndex(l=>/\btroco\b/.test(l));return i<0?0:valores(linhas[i]).pop()||0})(),todos=[...new Set(linhas.flatMap(valores))].filter(v=>v>0).sort((x,y)=>y-x),valor=melhor?melhor.v:pagos[0]||todos[0]||0;
  // duas leituras do mesmo número: o total e o que foi pago (menos o troco). Se combinam, é certo. Se não, quem decide é a pessoa
  const confirma=pagos.some(v=>v===valor||troco&&v-troco===valor),briga=!confirma&&pagos.length>0&&melhor;
  let data=null;for(let i=0;i<linhas.length&&!data;i++)for(const m of linhas[i].matchAll(/\b(\d{2})[\/.-](\d{2})[\/.-](\d{4}|\d{2})\b/g)){const s=monta(ano4(m[3]),+m[2],+m[1]);if(s&&s<=soma(h,1)&&dias(s,h)<=400){data=s;break}}
  let desc='';for(let i=0;i<Math.min(8,b.length);i++){const l=linhas[i];if(CABECA.test(b[i])||(l.match(/[A-Za-zÀ-ú]/g)||[]).length<4||valores(l).length)continue;desc=l.replace(/[^A-Za-zÀ-ú0-9&' .-]/g,'').replace(/\b(?:ltda|eireli|me|epp|s\/?a|comercio de alimentos)\b\.?/gi,'').replace(/\s+/g,' ').trim();if(desc.length>=3)break}
  const tudo=b.join(' '),f=/\bpix\b/.test(tudo)?'pix':/debito/.test(tudo)?'debito':/credito/.test(tudo)?'cartao':/\bdinheiro\b/.test(tudo)?'dinheiro':'';
  const par=/(?:parcelad\w*|parc\w*|em)\D{0,12}(\d{1,2}) ?x\b/.exec(tudo),chave=(linhas.join(' ').replace(/[^\d]/g,' ').replace(/(\d) (?=\d)/g,'$1').match(/\d{44}/g)||[]).find(chaveOk)||'';
  const nome=desc?bonito(desc,1):'';
  const r={tipo:'gasto',valor,data:data||h,desc:nome.slice(0,60),forma:f?((ctx.formas||[]).find(x=>x.tipo===f)||{}).id||f:'',cat:'',origem:'foto',outros:[...new Set([...(briga?pagos:[]),...todos])].filter(v=>v!==valor).slice(0,6),certeza:!melhor||briga?'baixa':confirma?'alta':melhor.p>=6?'boa':'baixa',falta:[]};
  if(chave)r.ref='nfe:'+chave;if(par&&+par[1]>1){r.total=valor;r.parc={n:1,de:+par[1]};r.valor=Math.round(valor/+par[1])}
  // a lista de itens ajuda a escolher a categoria quando o nome da loja não diz nada
  r.cat=categoria(desc,ctx.regras)||(/\b(arroz|feijao|leite|oleo|acucar|banana|tomate|frango|carne|pao|sabao|detergente)\b/.test(tudo)?'mercado':/\b(gasolina|etanol|diesel|litros?|bomba)\b/.test(tudo)?'transporte':/\b(comprimidos?|mg|capsulas?|generico)\b/.test(tudo)?'saude':'');if(r.cat==='fora')r.cat='';
  if(!valor)r.falta.push('valor');if(!data)r.falta.push('data');if(!r.desc)r.falta.push('desc');if(!r.cat)r.falta.push('cat');return r}
// a chave da nota tem 44 números, e o último confere os outros
function chaveOk(k){let p=2,s=0;for(let i=42;i>=0;i--){s+=+k[i]*p;p=p===9?2:p+1}const r=s%11;return+k[43]===(r<2?0:11-r)}
// texto do QR code da nota (NFC-e): traz a chave e, em nota emitida sem internet, também o dia e o valor
function qrNota(t){const m=/[?&](?:p|chNFe)=([^&\s]+)/i.exec(t||'');if(!m)return null;const x=decodeURIComponent(m[1]).split('|'),k=(x[0]||'').replace(/\D/g,'');if(k.length!==44||!chaveOk(k))return null;
  const r={ref:'nfe:'+k,mes:`20${k.slice(2,4)}-${k.slice(4,6)}`,cnpj:k.slice(6,20),link:/^https?:/i.test(t)?t:''};if(x.length>=8&&/^\d{1,2}$/.test(x[3])&&/^\d+\.\d{2}$/.test(x[4])){r.data=monta(+r.mes.slice(0,4),+r.mes.slice(5),+x[3]);r.valor=centavos(x[4])}return r}

// uma compra só, ou uma lista de lançamentos? Na nota, os itens ficam todos embaixo de uma data e há um total. No extrato, há várias datas ou as palavras do banco
// q = o que cupom() entendeu do texto; r = o que extrato() entendeu do mesmo texto
function umaCompra(texto,q,r){const t=chao(texto),nota=/cupom fiscal|\bnfc-?e\b|danfe|documento auxiliar|consumidor|\bcf-?e\b|\bsat\b|via (?:do )?cliente/.test(t);
  if(nota&&q.valor)return true;
  if(r.bate||/fatura|saldo (?:anterior|do dia|inicial|final|em conta|disponivel)|extrato (?:de|da|do|por|mensal|conta|bancario)|pagamento minimo|limite (?:total|disponivel|de credito)|total de (?:entradas|saidas)/.test(t))return false;
  return new Set(r.itens.map(x=>x.data)).size<2&&(q.certeza!=='baixa'||/cnpj|\btotal\b|\btroco\b|\bqtd\b/.test(t))}

/* ---------- extrato e fatura em PDF (linhas de texto) ---------- */
const NUM='-?\\+?\\s?(?:R\\$\\s?)?-?\\s?\\d{1,3}(?:\\.\\d{3})*,\\d{2}(?:\\s?(?:[DC](?![A-Za-zÀ-ú])|[-+](?!\\s?\\d)))?';
const ENTRA=/recebid|salario|deposito|estorno|rendimento|devolucao|credito em conta|reembolso|beneficio|inss|provento|cashback|resgate/,SAI=/compra|pagamento|pgto|pagto|enviad|debito|saque|tarifa|boleto|transferencia para|iof|juros|aplicacao/;
const RECEBIDO=/pagamento (?:recebido|efetuado|de fatura|da fatura|fatura|em \d|on ?line)|pagto (?:recebido|fatura)|pgto (?:fatura|recebido)|credito de pagamento|obrigad[oa] pelo pagamento/;
// linhas: textos na ordem da página. Colunas separadas por dois espaços ou mais ajudam, mas não são obrigatórias
function extrato(linhas,ctx={}){
  const h=ctx.hoje||C.hoje(),L=linhas.map(l=>String(l).replace(/[\u00a0\u202f]/g,' ').replace(/[\u2212\u2013]/g,'-').trimEnd()).filter(l=>l.trim()),B=L.map(chao),tudo=B.join('\n');
  const ponto=(re)=>(tudo.match(re)||[]).length,fat=ponto(/fatura/g)*2+ponto(/pagamento minimo|limite (?:total|disponivel|de credito)|rotativo|melhor dia/g)*2+ponto(/vencimento/g),ext=ponto(/extrato/g)*3+ponto(/saldo (?:anterior|do dia|inicial|final|em conta|disponivel)/g)*3+ponto(/\bagencia\b/g);
  const doc=fat>ext?'fatura':'extrato',r={doc,itens:[],futuras:[],total:null,minimo:null,vence:null,saldoIni:null,saldoFim:null,soma:0,bate:null,dif:null};
  const valLinha=l=>[...l.matchAll(new RegExp(NUM,'g'))].map(m=>({t:m[0],i:m.index,v:centavos(m[0].replace(/\+/g,'')),dc:/\d\s?([DC])$/.exec(m[0])?.[1]||(/^\s?\+|\+$/.test(m[0].trim())?'C':/-/.test(m[0])?'D':'')}));
  const procura=(re,pega)=>{for(let i=0;i<B.length;i++){const m=re.exec(B[i]);if(!m)continue;const x=pega(L[i].slice(m.index+m[0].length),L[i])??(i+1<L.length?pega(L[i+1],L[i+1]):null);if(x!=null)return x}return null},v1=s=>{const v=valLinha(s);return v.length?Math.abs(v[0].v):null},d1=s=>{const m=/(\d{2})\/(\d{2})(?:\/(\d{4}|\d{2}))?/.exec(s);if(m)return m[3]?monta(ano4(m[3]),+m[2],+m[1]):comAno(+m[1],+m[2],h,60);const n=new RegExp('(\\d{1,2}) (?:de )?'+MESRE+'(?: (?:de )?(\\d{4}))?').exec(chao(s));return n?n[3]?monta(+n[3],MES[n[2]],+n[1]):comAno(+n[1],MES[n[2]],h,60):null};
  if(doc==='fatura'){r.total=procura(/total (?:desta|da|dessa|d[ea] sua) fatura|valor (?:total )?(?:da|desta) fatura|total a pagar|valor a pagar|(?:^|\s)fatura (?:atual|de [a-z]+)(?=\s+r\$)/,v1);r.minimo=procura(/pagamento minimo|valor minimo/,v1);r.vence=procura(/data (?:de|do) vencimento|vencimento|vence em/,d1)||procura(/^\s*(?:sua )?fatura (?=\d{1,2}[ \/])/,d1)}
  // sem ano na linha, vale o ano do vencimento, do período ou da última data completa do documento
  const cheias=[...tudo.matchAll(/\b(\d{2})\/(\d{2})\/(\d{4})\b/g)].map(m=>monta(+m[3],+m[2],+m[1])).filter(s=>s&&Math.abs(dias(s,h))<1500).sort(),comNome=[...tudo.matchAll(new RegExp('\\b(\\d{1,2}) (?:de )?'+MESRE+' (?:de )?(20\\d\\d)\\b','g'))].map(m=>monta(+m[3],MES[m[2]],+m[1])).filter(Boolean).sort();
  const ref=r.vence||(doc==='extrato'?[...cheias,...comNome].sort().pop():null)||h;
  // o período escrito no extrato. Nunca passa de hoje: o que ainda vai acontecer não está conferido
  if(doc==='extrato'){const p=/\b(\d{2})\/(\d{2})\/(\d{4})\s*(?:a|ate|-)\s*(\d{2})\/(\d{2})\/(\d{4})\b/.exec(tudo),a=p&&monta(+p[3],+p[2],+p[1]),b=p&&monta(+p[6],+p[5],+p[4]);if(a&&b&&a<=b&&dias(a,b)<=370)Object.assign(r,{ini:a,fim:b>h?h:b})}
  r.pista=Math.max(fat,ext);
  let grupo=null,sinalGrupo=0,futuro=false,saldoAntes=null;const comSaldo=[];
  for(let i=0;i<L.length;i++){let l=L[i],b=B[i];
    if(/(?:parcelas?|compras|lancamentos|proximas?) .{0,24}(?:futur|proxima|a vencer|vincend)|proximas faturas|compromissos futuros/.test(b)&&!new RegExp('^\\s*\\d{2}[/ ]').test(b)){futuro=true;grupo=null;continue}
    if(futuro&&/^(?:\s*)(?:lancamentos|transacoes|compras|despesas|movimentacoes)\b(?!.*(?:futur|proxim|vencer))/.test(b)&&!valLinha(l).length)futuro=false;
    let data=null,resto=l,m;
    if(m=/^\s*(\d{2})[\/.](\d{2})(?:[\/.](\d{4}|\d{2}))?(?=\s|$)/.exec(l)){data=m[3]?monta(ano4(m[3]),+m[2],+m[1]):comAno(+m[1],+m[2],ref,doc==='fatura'?5:3);resto=l.slice(m[0].length)}
    else if(m=new RegExp('^\\s*(\\d{1,2}) (?:de )?'+MESRE+'\\.?(?: (?:de )?(20\\d\\d))?(?=\\s|$)').exec(b)){data=m[3]?monta(+m[3],MES[m[2]],+m[1]):comAno(+m[1],MES[m[2]],ref,doc==='fatura'?5:3);resto=l.slice(m[0].length)}
    else if(m=/^\s*(20\d\d)-(\d\d)-(\d\d)(?=\s|$)/.exec(l)){data=monta(+m[1],+m[2],+m[3]);resto=l.slice(m[0].length)}
    // segunda data da linha (dia em que o banco processou)
    if(data)resto=resto.replace(/^\s+\d{2}\/\d{2}(?:\/\d{2,4})?(?=\s+\D)/,'');
    const vs=valLinha(resto),rb=chao(resto);
    if(/total de entradas|entradas\b.*\+/.test(rb)&&!/saida/.test(rb)){sinalGrupo=1;if(data)grupo=data;continue}
    if(/total de saidas|saidas\b/.test(rb)&&vs.length<2){sinalGrupo=-1;if(data)grupo=data;continue}
    if(/saldo/.test(rb)&&vs.length){const x=vs[vs.length-1],s=x.dc==='D'?-Math.abs(x.v):x.v;if(/anterior|inicial/.test(rb)){if(r.saldoIni===null)r.saldoIni=s;saldoAntes=s}else if(!/bloquead|limite|cheque/.test(rb))r.saldoFim=s;if(data)grupo=data;continue}
    if(data&&!vs.length){// linha só com a data abre o grupo; com texto, o valor pode estar na linha de baixo
      grupo=data;sinalGrupo=0;if(resto.trim().length<4||i+1>=L.length||/^\s*\d{2}[\/ ]/.test(L[i+1]))continue;const w=valLinha(L[i+1]);if(w.length&&chao(L[i+1]).replace(/[^a-z]/g,'').length<3){vs.push(...w);i++}else continue}
    if(!vs.length||!(data||grupo))continue;
    if(/^\s*(?:sub)?total|limite|pagamento minimo|encargos (?:do|para)|cet\b|valor (?:total|da fatura|minimo)|resumo|taxa (?:de juros|ao)|^\s*vencimento/.test(rb))continue;
    const val=vs[0].v!=null&&vs.length>1&&doc==='extrato'?vs[vs.length-2]:vs[vs.length-1],saldo=doc==='extrato'&&vs.length>1?vs[vs.length-1]:null;
    let desc=resto.slice(0,doc==='fatura'?val.i:vs[0].i).trim();if(!/[A-Za-zÀ-ú]{2}/.test(desc))desc=resto.replace(new RegExp(NUM,'g'),' ').trim();if(!/[A-Za-zÀ-ú]{2}/.test(desc))continue;
    let parc=null;const pm=/(?:parc(?:ela)?\.?\s*)?\(?(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})\)?\s*$/i.exec(desc)||/parc(?:ela)?\.?\s*(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})/i.exec(desc)||/(?:^|\s)(\d{2})\/(\d{2})(?=\s)/.exec(desc);
    if(pm&&+pm[1]>=1&&+pm[2]>=2&&+pm[1]<=+pm[2]&&+pm[2]<=60){parc={n:+pm[1],de:+pm[2]};desc=(desc.slice(0,pm.index)+' '+desc.slice(pm.index+pm[0].length)).trim()}
    desc=desc.replace(/\s*(?:final|\*{2,}|\u2022{2,})\s*\d{4}\b/gi,'').replace(/\bR\$\s*$/,'').replace(/[-–\s]+$/,'').replace(/^[-–\s]+/,'').replace(/\s+/g,' ').trim().slice(0,80);
    const x={data:data||grupo,desc,valor:Math.abs(val.v),parc,db:chao(desc)};let s=0;
    if(doc==='fatura')s=val.v<0||val.dc==='D'&&/-/.test(val.t)||val.dc==='C'||RECEBIDO.test(x.db)||/estorno|credito de/.test(x.db)?1:-1;
    else s=val.v<0||val.dc==='D'?-1:val.dc==='C'?1:0;
    if(saldo){const y=saldo.dc==='D'?-Math.abs(saldo.v):saldo.v;x.saldo=y;if(!s&&saldoAntes!==null)s=Math.abs(y-saldoAntes-x.valor)<=1?1:Math.abs(saldoAntes-y-x.valor)<=1?-1:0;saldoAntes=y;comSaldo.push(x)}
    if(!s)s=sinalGrupo||(ENTRA.test(x.db)?1:SAI.test(x.db)?-1:-1);
    x.s=s;(futuro?r.futuras:r.itens).push(x)}
  if(doc==='extrato'&&r.saldoIni!==null&&r.saldoFim===null&&comSaldo.length)r.saldoFim=comSaldo[comSaldo.length-1].saldo;
  const arruma=x=>{
    // parcela com a data da compra original: conta no mês dela, e não no mês em que a compra foi feita
    if(doc==='fatura'&&x.parc&&x.parc.n>1){if(x.data>ref)x.data=noMes(maisMes(x.data.slice(0,7),-12),+x.data.slice(8));if(dias(x.data,ref)>45){const y=noMes(maisMes(x.data.slice(0,7),x.parc.n-1),+x.data.slice(8));if(y<=ref)x.data=y}}
    const o={tipo:x.s>0?'entrada':'gasto',data:x.data,valor:x.valor,desc:x.desc,forma:'',cat:'',origem:'pdf',falta:[]};if(x.parc)o.parc=x.parc;
    if(doc==='fatura'&&x.s>0&&RECEBIDO.test(x.db)||doc==='extrato'&&/pagamento (?:de |da )?fatura|pagto fatura|pgto fatura|fatura (?:do )?cartao|aplicacao automatica|resgate automatico|mesma titularidade/.test(x.db))o.cat='fora';
    else if(x.s<0)o.cat=categoria(x.desc,ctx.regras)||'';if(o.tipo==='gasto'&&!o.cat)o.falta.push('cat');return o};
  const pagFat=x=>doc==='fatura'&&x.s>0&&RECEBIDO.test(x.db);
  // a prova: a soma dos itens tem que dar o total da fatura, ou levar do saldo inicial ao final
  if(doc==='fatura'){r.soma=r.itens.filter(x=>!pagFat(x)).reduce((a,x)=>a-x.s*x.valor,0);if(r.total!==null&&r.itens.length){r.dif=r.total-r.soma;r.bate=Math.abs(r.dif)<=1}}
  else{r.soma=r.itens.reduce((a,x)=>a+x.s*x.valor,0);if(r.saldoIni!==null&&r.saldoFim!==null&&r.itens.length){r.dif=r.saldoFim-r.saldoIni-r.soma;r.bate=Math.abs(r.dif)<=1}}
  r.itens=r.itens.map(arruma);r.futuras=r.futuras.map(arruma);return r}

/* ---------- arquivos do banco: OFX e CSV ---------- */
function ofx(t,ctx={}){const um=(b,k)=>{const m=new RegExp('<'+k+'>([^<\\r\\n]*)','i').exec(b);return m?m[1].trim().replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>'):''},cart=/<CREDITCARDMSGSRSV1>|<CCSTMTRS>/i.test(t),conta=um(t,'ACCTID').slice(-6),itens=[];
  for(const b of t.split(/<STMTTRN>/i).slice(1)){const d=um(b,'DTPOSTED'),v=centavos(um(b,'TRNAMT').replace(/^\+/,''));if(!/^\d{8}/.test(d)||!v)continue;const data=monta(+d.slice(0,4),+d.slice(4,6),+d.slice(6,8));if(!data)continue;let desc=(um(b,'MEMO')||um(b,'NAME')).replace(/\s+/g,' ').slice(0,80);
    const o={tipo:v>0?'entrada':'gasto',data,valor:Math.abs(v),desc,forma:'',cat:'',origem:'ofx',falta:[]},id=um(b,'FITID');if(id)o.ref=`ofx:${conta}:${id}`;
    const p=/(?:parc(?:ela)?\.?\s*)?(\d{1,2})\s*\/\s*(\d{1,2})\s*$/i.exec(desc);if(p&&+p[2]>=2&&+p[1]<=+p[2]&&+p[1]>0){o.parc={n:+p[1],de:+p[2]};o.desc=desc.slice(0,p.index).replace(/[-\s]+$/,'')}
    const x=chao(desc);if(cart&&v>0&&RECEBIDO.test(x)||!cart&&/pagamento (?:de |da )?fatura|pagto fatura|pgto fatura|aplicacao automatica|resgate automatico/.test(x))o.cat='fora';else if(v<0)o.cat=categoria(desc,ctx.regras)||'';if(o.tipo==='gasto'&&!o.cat)o.falta.push('cat');itens.push(o)}
  const s=um(t.split(/<LEDGERBAL>/i)[1]||'','BALAMT'),dia=k=>{const d=um(t,k);return/^\d{8}/.test(d)?monta(+d.slice(0,4),+d.slice(4,6),+d.slice(6,8)):null},hj=ctx.hoje||C.hoje(),fim=dia('DTEND');
  return{doc:cart?'fatura':'extrato',itens,futuras:[],ini:dia('DTSTART'),fim:fim&&fim>hj?hj:fim,banco:cart?'':BANCOS[um(t,'BANKID').padStart(3,'0').slice(-3)]||um(t,'ORG').slice(0,30),fim4:um(t,'ACCTID').replace(/\D/g,'').slice(-4),saldoFim:s?centavos(s):null,bate:null,soma:itens.reduce((a,x)=>a+(x.tipo==='entrada'?1:-1)*x.valor,0)}}
function linhasCsv(t){t=t.replace(/^\uFEFF/,'');const p=t.split(/\r?\n/).slice(0,12).join('\n'),n=c=>p.split(c).length,sep=[';','\t',','].sort((a,b)=>n(b)-n(a))[0],s=[];let l=[],c='',q=false;
  for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===sep){l.push(c);c=''}else if(x==='\n'){l.push(c.replace(/\r$/,''));s.push(l);l=[];c=''}else c+=x}
  if(c||l.length){l.push(c);s.push(l)}return s.map(x=>x.map(y=>y.trim())).filter(x=>x.some(Boolean))}
function csv(t,ctx={}){const h=ctx.hoje||C.hoje(),L=linhasCsv(t);let cab=-1,k={};const acha=(l,re,nao)=>l.findIndex(x=>re.test(chao(x))&&!(nao&&nao.test(chao(x))));
  for(let i=0;i<Math.min(L.length,15);i++){const d=acha(L[i],/^data|^date|^dt\b/),v=acha(L[i],/^valor|amount|^quantia|^montante|^vlr/,/saldo|dolar|usd/),e=acha(L[i],/^entrada|^credito/),s=acha(L[i],/^saida|^debito/);if(d>=0&&(v>=0||e>=0&&s>=0)){cab=i;k={d,v,e,s,x:acha(L[i],/descri|historico|title|estabelecimento|lancamento|detalhe|memo/,/^data/),x2:-1,p:acha(L[i],/parcela/),id:acha(L[i],/identificador|^id$|documento/)};const hi=acha(L[i],/descri|detalhe/);if(hi>=0&&hi!==k.x)k.x2=hi;break}}
  if(cab<0)return{doc:'extrato',itens:[],futuras:[],bate:null,soma:0,erro:'Não achei as colunas de data e valor neste arquivo.'};
  const dt=s=>{let m;if(m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s))return monta(+m[1],+m[2],+m[3]);if(m=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?/.exec(s))return m[3]?monta(ano4(m[3]),+m[2],+m[1]):comAno(+m[1],+m[2],h);return null};
  const cru=[];for(const l of L.slice(cab+1)){const data=dt(l[k.d]||'');if(!data)continue;let v=k.v>=0?centavos((l[k.v]||'').replace(/^\+/,'')):(centavos(l[k.e]||'')||0)-Math.abs(centavos(l[k.s]||'')||0);if(!v)continue;let desc=(l[k.x]||'').replace(/\s+/g,' ');if(k.x2>=0&&l[k.x2]&&!parecido(desc,l[k.x2]))desc=(desc+' '+l[k.x2]).trim();cru.push({data,v,desc:desc.slice(0,80),p:k.p>=0?l[k.p]:'',id:k.id>=0?l[k.id]:''})}
  // fatura em CSV costuma trazer a compra positiva; extrato traz a saída negativa
  const neg=cru.filter(x=>x.v<0).length,fatura=neg===0||/amount|title|estabelecimento|parcela/.test(chao(L[cab].join(' ')))&&neg<cru.length/2,itens=cru.map(x=>{const s=fatura?-Math.sign(x.v):Math.sign(x.v),b=chao(x.desc),o={tipo:s>0?'entrada':'gasto',data:x.data,valor:Math.abs(x.v),desc:x.desc,forma:'',cat:'',origem:'csv',falta:[]};if(x.id&&x.id.length>5)o.ref='csv:'+x.id.slice(0,60);
    const p=/(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})/.exec(x.p||'')||/(?:parc(?:ela)?\.?\s*)(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})/i.exec(x.desc)||/\s(\d{1,2})\/(\d{1,2})$/.exec(x.desc);if(p&&+p[2]>=2&&+p[1]>0&&+p[1]<=+p[2]){o.parc={n:+p[1],de:+p[2]};o.desc=x.desc.replace(/[-\s]*(?:parc(?:ela)?\.?\s*)?\d{1,2}\s*(?:\/|de)\s*\d{1,2}\s*$/i,'').trim()||x.desc}
    if(fatura&&s>0&&RECEBIDO.test(b)||!fatura&&/pagamento (?:de |da )?fatura|pagto fatura|pgto fatura|aplicacao automatica|resgate automatico/.test(b))o.cat='fora';else if(s<0)o.cat=categoria(x.desc,ctx.regras)||'';if(o.tipo==='gasto'&&!o.cat)o.falta.push('cat');return o});
  return{doc:fatura?'fatura':'extrato',itens,futuras:[],bate:null,soma:itens.reduce((a,x)=>a+(x.tipo==='entrada'?1:-1)*x.valor,0)}}

/* ---------- aviso do banco colado (SMS ou notificação) ---------- */
function aviso(t,ctx={}){const h=ctx.hoje||C.hoje(),s=String(t).replace(/\s+/g,' ').trim(),b=chao(s),m=/r\$ ?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2}|\d+)/.exec(b);if(!m||!/compra|pagamento|pix|transfer|debito|saque|recebeu|recebid|aprovad|credito/.test(b))return null;
  const entra=/\b(recebeu|recebid|voce recebeu|deposito|estorno)/.test(b),rc=b.replace(m[0],' | '),d=achaData(rc.replace(/\bfinal \d+/g,' '),h,false),q=/\b(\d{1,2}) ?x\b|\bem (\d{1,2}) (?:vezes|parcelas)/.exec(rc),v=centavos(m[1]);
  let desc='';const i=chao(s)===b&&b.length===s.length;const a=/(?:\bem|\bno estabelecimento|\blocal:?|\bpara|\bde) (?!r\$|\d{1,2}[\/x ]|sua\b|seu\b|credito|debito|\d+ ?x)([a-z0-9][a-z0-9 .*&'\/-]{2,48}?)(?= (?:em \d|dia|as \d|\d{2}\/\d{2}|no valor|valor|aprovad|foi|na funcao|com|-|no cartao|\|)|[.,;!|]|$)/g;let x,ach=null;while(x=a.exec(rc))if(!/^(?:r\$|cartao|final|compra|pagamento|pix|conta|valor)/.test(x[1])){ach=x[1].trim();if(!/\bpara\b|\bde\b/.test(x[0].slice(0,5)))break}
  if(!ach){const y=/^[\s:|]*([a-z][a-z .&'-]{3,48}?)(?= \d|[.,;]|$)/.exec(b.slice(m.index+m[0].length));if(y&&!/^(?:em|no|na|de|as|dia)\b/.test(y[1]))ach=y[1].trim()}
  if(ach){const k=b.indexOf(ach);desc=i&&k>=0?s.slice(k,k+ach.length):ach}
  const nome=desc&&desc===desc.toUpperCase()?bonito(desc):maiusc(desc);
  const f=/pix/.test(b)?'pix':/debito/.test(b)?'debito':/cartao|credito|compra/.test(b)?'cartao':'',o={tipo:entra?'entrada':'gasto',valor:v,data:d&&d.data?d.data:h,desc:nome.slice(0,60),forma:f&&!entra?((ctx.formas||[]).find(y=>y.tipo===f)||{}).id||f:'',cat:'',origem:'aviso',falta:[]};
  const n=q?+(q[1]||q[2]):0;if(n>1){o.total=v;o.valor=Math.round(v/n);o.parc={n:1,de:n}}if(!entra)o.cat=categoria(nome,ctx.regras)||'';if(!o.desc)o.falta.push('desc');if(!entra&&!o.cat)o.falta.push('cat');return o}

/* ---------- resposta do Claude no formato do aplicativo ---------- */
// uma linha por item: data;descrição;valor;categoria;forma;parcela. Também aceita JSON com os mesmos nomes
function doClaude(t,ctx={}){const h=ctx.hoje||C.hoje(),s=String(t||''),itens=[],contas=[],porNome=x=>{const k=chao(x).trim();return(C.CATS.find(c=>c.id===k||chao(c.nome)===k)||{}).id||''},pf=x=>{const k=chao(x);if(!k)return'';const a=(ctx.formas||[]).find(f=>chao(f.nome)===k);return a?a.id:(forma(k,ctx.formas)||{}).id||''};
  const poe=o=>{const data=(achaData(chao(o.data||''),h,true)||{}).data,v=centavos(o.valor);if(!data||!v)return;const entra=/^(entrada|receita|credito)/.test(chao(o.categoria||o.tipo||'')),conta=/^(conta|a pagar|vencimento)/.test(chao(o.tipo||'')),p=/(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})/.exec(o.parcela||'');
    const i={tipo:conta?'conta':entra?'entrada':'gasto',data,valor:Math.abs(v),desc:String(o.descricao||o['descrição']||o.nome||'').trim().slice(0,80),cat:entra?'':porNome(o.categoria)||categoria(o.descricao||o['descrição']||'',ctx.regras)||'',forma:pf(o.forma||''),origem:'claude',falta:[]};if(p&&+p[2]>1&&+p[1]<=+p[2]&&+p[1]>0)i.parc={n:+p[1],de:+p[2]};if(conta){i.repete='unica';i.dia=+data.slice(8)}if(!i.desc)i.falta.push('desc');if(i.tipo==='gasto'&&!i.cat)i.falta.push('cat');itens.push(i)};
  const j=/[\[{][\s\S]*[\]}]/.exec(s);if(j){try{const x=JSON.parse(j[0]),a=Array.isArray(x)?x:x.itens||x.lancamentos||x.contas||[];if(a.length&&typeof a[0]==='object'){a.forEach(poe);if(itens.length)return itens}}catch(e){/* não era JSON: segue pelas linhas */}}
  for(const l of s.split(/\r?\n/)){const c=l.replace(/^[\s|`*-]+|[\s|`]+$/g,'').split(/\s*[;|]\s*/);if(c.length<3)continue;if(/^data$/i.test(c[0]))continue;const conta=/^conta$/i.test(c[0]);if(conta)c.shift();poe({tipo:conta?'conta':'',data:c[0],descricao:c[1],valor:c[2],categoria:c[3]||'',forma:c[4]||'',parcela:c[5]||''})}
  return itens}

/* ---------- boleto ---------- */
const BANCOS={'001':'Banco do Brasil','004':'Banco do Nordeste','033':'Santander','041':'Banrisul','070':'BRB','077':'Inter','102':'XP','104':'Caixa','208':'BTG Pactual','212':'Banco Original','237':'Bradesco','260':'Nubank','290':'PagBank','318':'BMG','323':'Mercado Pago','336':'C6 Bank','341':'Itaú','380':'PicPay','422':'Safra','623':'Banco Pan','655':'Banco BV','707':'Daycoval','748':'Sicredi','756':'Sicoob'};
const m10=s=>{let p=2,t=0;for(let i=s.length-1;i>=0;i--){let x=+s[i]*p;t+=x>9?x-9:x;p=p===2?1:2}return(10-t%10)%10},m11=(s,lim=9)=>{let p=2,t=0;for(let i=s.length-1;i>=0;i--){t+=+s[i]*p;p=p===lim?2:p+1}return t%11};
const SEG={1:['Prefeitura','casa'],2:['Água e esgoto','casa'],3:['Luz ou gás','casa'],4:['Telefone ou internet','casa'],5:['Governo','casa'],6:['Carnê ou empresa',''],7:['Multa de trânsito','transporte'],9:['Banco','']};
// linha digitável: 47 números no boleto de banco, 48 na conta de consumo. Os dígitos verificadores acusam erro de digitação
function boleto(t,h=C.hoje()){const s=String(t||'').replace(/\D/g,'');
  if(s.length===48&&s[0]==='8'){const b=[0,1,2,3].map(i=>s.slice(i*12,i*12+12)),mod=/[67]/.test(s[2])?'10':'11',dv=x=>{if(mod==='10')return m10(x);const r=m11(x);return r===0||r===1?0:r===10?1:11-r},cod=b.map(x=>x.slice(0,11)).join(''),ok=b.every(x=>dv(x.slice(0,11))===+x[11])&&dv(cod.slice(0,3)+cod.slice(4))===+cod[3],v=/[68]/.test(cod[2])?+cod.slice(4,15):0,g=SEG[cod[1]]||['Conta',''];
    return{tipo:'consumo',ok,valor:v,vence:null,quem:g[0],cat:g[1],codigo:s}}
  if(s.length!==47)return null;
  const c1=s.slice(0,10),c2=s.slice(10,21),c3=s.slice(21,32),campos=m10(c1.slice(0,9))===+c1[9]&&m10(c2.slice(0,10))===+c2[10]&&m10(c3.slice(0,10))===+c3[10],fim=s.slice(33),cod43=s.slice(0,4)+fim+s.slice(4,9)+s.slice(10,20)+s.slice(21,31),r=11-m11(cod43),k=r===0||r>9?1:r;
  // o contador de dias voltou ao 1000 em 22/02/2025: das duas datas possíveis, vale a mais perto de hoje
  const f=+fim.slice(0,4);let vence=null;if(f>=1000){const a=soma('1997-10-07',f),b=soma('2022-05-29',f);vence=Math.abs(dias(h,a))<Math.abs(dias(h,b))?a:b}
  return{tipo:'banco',ok:campos&&k===+s[32],valor:+fim.slice(4),vence,quem:BANCOS[s.slice(0,3)]||`Banco ${s.slice(0,3)}`,banco:s.slice(0,3),cat:'',codigo:s}}

// os 44 números lidos pela câmera nas barras viram a linha digitável que a pessoa vê no papel
function deBarras(t,h){const s=String(t||'').replace(/\D/g,'');if(s.length!==44)return null;
  if(s[0]==='8'){const mod=/[67]/.test(s[2])?'10':'11';return boleto([0,1,2,3].map(i=>{const x=s.slice(i*11,i*11+11);if(mod==='10')return x+m10(x);const r=m11(x);return x+(r<2?0:11-r)}).join(''),h)}
  const l=s.slice(19),a=s.slice(0,4)+l.slice(0,5),b=l.slice(5,15),c=l.slice(15);return boleto(a+m10(a)+b+m10(b)+c+m10(c)+s[4]+s.slice(5,19),h)}
// acha a linha digitável no meio do texto de um PDF, de um e-mail ou de uma foto. Só aceita se os dígitos verificadores confirmarem
function achaBoleto(t,h){const s=String(t||'').replace(/[\u00a0\t]/g,' '),re=/(?:\d[ .\-]{0,4}){46,}\d/g;let m,duvida=null;
  while(m=re.exec(s)){const n=m[0].replace(/\D/g,'');for(const k of[48,47])for(let i=0;i+k<=n.length;i++){const b=boleto(n.slice(i,i+k),h);if(b&&b.ok&&(b.tipo==='banco'||n[i]==='8'))return b;if(b&&!duvida&&n.length===k)duvida=b}}
  return duvida}
// conta a pagar que chegou em PDF ou por e-mail: junta o que está escrito com o que está no código, e avisa quando os dois discordam
function conta(texto,ctx={}){const h=ctx.hoje||C.hoje(),L=String(texto||'').split(/\r?\n/).map(l=>l.replace(/[\u00a0\t]/g,' ').replace(/ {3,}/g,'  ').trim()).filter(Boolean),B=L.map(chao),bol=achaBoleto(texto,h);
  const depois=(re,pega)=>{for(let i=0;i<L.length;i++){const m=re.exec(B[i]);if(!m||B[i].length!==L[i].length)continue;for(const s of[L[i].slice(m.index+m[0].length),L[i+1]||'',L[i+2]||'']){const x=pega(s);if(x)return x}}return null};
  const dinheiro=s=>{const m=/(?:R\$ ?)?(\d{1,3}(?:\.\d{3})*,\d{2})(?!\d)/.exec(s);return m?centavos(m[1]):null},dia=s=>{const m=achaData(chao(s),h,true);return m&&m.data&&/[\/-]|[a-z]{3}/.test(m.tira)?m.data:null};
  const valor=depois(/valor (?:do documento|a pagar|total a pagar|total da (?:conta|fatura)|da (?:conta|fatura|mensalidade|parcela)|do boleto|cobrado|devido)|total a pagar|total da (?:conta|fatura)|(?:^|\s)valor(?: total)?\s*:/,dinheiro)||depois(/r\$ ?(?=\d)/,dinheiro);
  const vence=depois(/(?:data (?:de|do) )?vencimento|vence (?:em|no dia|dia|hoje)|venc\.?:|pag(?:ar|avel|amento) ate(?: o dia| dia)?/,dia);
  let nome=depois(/(?:nome do )?(?:beneficiario|cedente|favorecido)(?: final)?\s*:?/,s=>{const x=s.replace(/^[\s:.-]+/,'').split(/ {2,}|\s-\s|CNPJ|CPF|Ag[eê]ncia/i)[0].replace(/[\d.\/-]{11,}/g,'').trim();return/[A-Za-zÀ-ú]{3}/.test(x)&&!/^(?:vencimento|valor|ag[eê]ncia|pagador|nosso|c[oó]digo|endere)/i.test(x)?x:null});
  if(nome)nome=(nome===nome.toUpperCase()?bonito(nome):nome).replace(/\s+(?:ltda|s\/?a|eireli|me|epp)\.?$/i,'').slice(0,60);
  const v=valor||(bol&&bol.valor)||0,d=vence||(bol&&bol.vence)||null;if(!v&&!bol)return null;if(!d&&!bol)return null;
  const alerta=[];if(bol&&!bol.ok)alerta.push('Um número do código de barras não confere. Digite ou copie de novo.');
  if(bol&&bol.ok&&bol.valor&&valor&&bol.valor!==valor)alerta.push(`O papel diz ${C.reais(valor)}, e o código de barras cobra ${C.reais(bol.valor)}.`);
  if(bol&&bol.ok&&bol.vence&&vence&&bol.vence!==vence)alerta.push(`O papel vence em ${C.dataBr(vence,true)}, e o código de barras diz ${C.dataBr(bol.vence,true)}.`);
  const desc=nome||ctx.remetente||(bol?bol.quem:''),r={tipo:'conta',repete:'unica',data:d||h,valor:v,desc,cat:categoria(desc+' '+(ctx.assunto||''),ctx.regras)||(bol&&bol.cat)||'casa',forma:'',origem:'conta',codigo:bol?bol.codigo:'',certo:!!(bol&&bol.ok&&!alerta.length),alerta,falta:[]};
  if(r.cat==='fora')r.cat='casa';r.dia=+r.data.slice(8);if(!v)r.falta.push('valor');if(!d)r.falta.push('data');if(!desc)r.falta.push('desc');return r}

// boleto lido direto do código, sem o papel: o nome de quem recebe só aparece no aplicativo do banco
const contaDoBoleto=(b,h=C.hoje())=>({tipo:'conta',repete:'unica',data:b.vence||h,valor:b.valor,desc:b.tipo==='consumo'?b.quem:'',cat:b.cat||'casa',forma:'',origem:'conta',codigo:b.codigo,certo:b.ok,banco:b.tipo==='banco'?b.quem:'',alerta:b.ok?[]:['Um número do código de barras não confere. Digite ou copie de novo.'],dia:+(b.vence||h).slice(8),falta:[!b.valor&&'valor',!b.vence&&'data',b.tipo!=='consumo'&&'desc'].filter(Boolean)});

// documento do PDF: lê em colunas e, se a página estava dividida em duas, procura o total e o vencimento também nas linhas inteiras
function documento(linhas,inteiras,ctx={}){const r=extrato(linhas,ctx);if(inteiras&&(r.total===null||r.vence===null||r.bate===false)){const q=extrato(inteiras,ctx);if(r.doc==='fatura'){if(q.total!==null&&(r.total===null||Math.abs(q.total-r.soma)<=1))r.total=q.total;r.vence=r.vence||q.vence;r.minimo=r.minimo||q.minimo;if(r.total!==null&&r.itens.length){r.dif=r.total-r.soma;r.bate=Math.abs(r.dif)<=1}}
    if(!r.bate&&q.bate&&q.itens.length>=r.itens.length)return q}return r}

/* ---------- Pix copia e cola ---------- */
const crc=s=>{let c=0xFFFF;for(const b of new TextEncoder().encode(s)){c^=b<<8;for(let i=0;i<8;i++)c=c&0x8000?(c<<1^0x1021)&0xFFFF:c<<1&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')};
const tlv=s=>{const o={};let i=0;while(i+4<=s.length){const k=s.slice(i,i+2),n=+s.slice(i+2,i+4);if(!/^\d\d$/.test(k)||!Number.isInteger(n)||i+4+n>s.length)return null;o[k]=s.slice(i+4,i+4+n);i+=4+n}return o};
function pix(t){const s=String(t||'').trim();if(!/^0002(?:01|01)/.test(s)||!/br\.gov\.bcb\.pix/i.test(s))return null;const o=tlv(s);if(!o)return{ok:false,nome:'',cidade:'',valor:0,chave:'',codigo:s};
  let c=null;for(let k=26;k<=51;k++){const x=o[k]&&tlv(o[k]);if(x&&/br\.gov\.bcb\.pix/i.test(x['00']||''))c=x}
  return{ok:crc(s.slice(0,-4))===s.slice(-4).toUpperCase(),nome:o['59']||'',cidade:o['60']||'',valor:o['54']?centavos(o['54']):0,chave:c?c['01']||(c['25']?'cobrança do recebedor':''):'',codigo:s}}

/* ---------- porta única: descobre o que a pessoa colou ---------- */
function entende(t,ctx={}){const s=String(t||'').trim();if(!s)return null;const x=pix(s);if(x)return{oque:'pix',pix:x};
  const n=s.replace(/[\s.\-]/g,'');if(/^\d{47,48}$/.test(n)){const b=boleto(n,ctx.hoje);if(b)return{oque:'boleto',boleto:b}}
  if(/<OFX>|<STMTTRN>/i.test(s))return{oque:'extrato',...ofx(s,ctx)};
  const c=doClaude(s,ctx);if(c.length&&(/;|\|/.test(s)||/[\[{]/.test(s)))return{oque:'lista',itens:c};
  if(/r\$/i.test(s)&&s.length>28){const v=s.split(/\n+/).map(l=>aviso(l,ctx)).filter(Boolean);if(v.length)return{oque:'lista',itens:v}}
  // várias frases, uma por linha
  const l=s.split(/\n+|;\s*/).map(y=>y.trim()).filter(Boolean);if(l.length>1){const f=l.map(y=>frase(y,ctx)).filter(y=>y.valor&&y.tipo!=='pergunta');if(f.length>1)return{oque:'lista',itens:f}}
  const u=frases(s,ctx);return u.length>1?{oque:'lista',itens:u}:{oque:'frase',frase:u[0]}}

raiz.LEITOR={bonito,emDigitos,achaData,achaValor,frase,frases,cupom,umaCompra,qrNota,chaveOk,extrato,ofx,csv,aviso,doClaude,boleto,deBarras,contaDoBoleto,achaBoleto,conta,documento,pix,crc,BANCOS,entende};
if(typeof module==='object')module.exports=raiz.LEITOR;
})(typeof window==='object'?window:globalThis);
