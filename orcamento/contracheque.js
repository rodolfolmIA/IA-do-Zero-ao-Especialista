// CONTRACHEQUE: lê o texto do PDF ou da foto, separa vencimento de desconto, prova a conta e entrega só o que a casa precisa.
// Só faz conta: não mexe na tela, não guarda nada e não usa a internet. CPF, PIS, matrícula, número de conta e nome da empresa nunca saem daqui.
// O aplicativo e os testes (kit/contracheque.teste.js) usam este mesmo arquivo.
(raiz=>{
'use strict';
const C=raiz.CONTAS||(typeof require==='function'?require('./contas.js'):null);
const chao=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const MES=['janeiro','fevereiro','marco','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],p2=n=>String(n).padStart(2,'0');
const VAL=/(?:\d{1,3}(?:\.\d{3})+|\d+),\d{2}(?!\d|%)/g,cent=s=>Math.round(parseFloat(s.replace(/\./g,'').replace(',','.'))*100);
const SINAIS=[/contra ?cheque|holerite|(recibo|demonstrativo) de pagamento/,/vencimentos|proventos|descontos/,/liquido|base (?:do |de )?(?:calc\w* )?(?:do )?fgts|fgts do mes|base (?:do )?(?:irrf|imposto)/,/matricula|cargo|admissao|competencia/,/extrato de pagamento|especie|numero do beneficio|n[ºo.]* do beneficio/,/\binss\b[^]*salario|salario[^]*\binss\b/];
// extrato do banco também fala em salário e INSS, mas é uma lista de datas
const lista=B=>B.filter(l=>/^\s*\d{2}\/\d{2}\b/.test(l.t)&&l.n.length).length>3;
// nome da linha: [grupo, lado de nascença, sinais]. A primeira que combinar vale
const GRUPOS=[['info','',/fgts|base (?:de |do |da )?(?:calculo|inss|irrf|fgts|imposto)|faixa irrf|salario contr/],['adiantamento','d',/adiantamento|vale quinzena|(?:1[aªºo°]|primeira) parcela/],['familia','d',/pensao/],['divida','d',/consignad|emprestimo|\bemprest|financiamento/],['imposto','d',/\binss\b|imposto de renda|\birrf\b|\birpf\b|previdencia/],['sindicato','d',/sindica|assistencial|confederativa|negocial|associat|associac/],
  ['beneficio','d',/plano (?:de )?saude|odonto|vale[ -]?(?:transporte|refeicao|alimentacao)|\bv[tra]\b|refeicao|alimentacao|seguro de vida|farmacia|convenio/],['falta','d',/\bfaltas?\b|atraso|saida antecipada/],['varia','v',/horas? extra|h\.? ?extra|comiss|adicional noturno|\bdsr\b|sobreaviso|plantao/],['extra','v',/13[ºo°]?|decimo terceiro|ferias|terco|participacao nos lucros|\bplr\b|premio|bonus|abono/],['fixa','v',/salario|ordenado|gratificac|insalubr|periculos|anuenio|quinquenio|triênio|mensalidade reajustada|valor do beneficio|aposentadoria/]];
const grupo=n=>{const s=chao(n);for(const[g,l,re]of GRUPOS)if(re.test(s))return[g,l];return['outro','']};
// cada linha vira texto e pedaços com lugar. Aceita texto alinhado por espaços ou [{s,x,w}] vindos do PDF
function linha(l){if(typeof l==='string'){const t=l.replace(/\u00a0/g,' ').replace(/[|¦"“”„_=~—–\[\]{}]/g,' ');return{t,n:[...t.matchAll(VAL)].map(m=>({v:cent(m[0]),a:m.index,b:m.index+m[0].length}))}}
  const n=[];let t='';for(const p of l){const ini=t.length;t+=(t?' ':'')+p.s;for(const m of p.s.matchAll(VAL))n.push({v:cent(m[0]),a:p.x+p.w*m.index/p.s.length,b:p.x+p.w*(m.index+m[0].length)/p.s.length,i:ini})}return{t,n,p:l}}
const lugar=(L,re)=>{const c=chao(L.t);if(!L.p){const m=re.exec(c);return m?{a:m.index,b:m.index+m[0].length}:null}for(const p of L.p){const m=re.exec(chao(p.s));if(m)return{a:p.x+p.w*m.index/p.s.length,b:p.x+p.w*(m.index+m[0].length)/p.s.length}}return null};
// a foto troca uma letra ou outra: "Salárovbase" volta a ser "Salário base". Só vale para nome que o aplicativo não reconheceu
const COMUNS=['Salário base','Salário mensal','Salário contratual','Horas extras','Adicional noturno','Insalubridade','Periculosidade','Comissões','Gratificação','INSS 13º','Imposto de renda','Plano de saúde','Plano odontológico','Vale-transporte','Vale-refeição','Vale-alimentação','Seguro de vida','Adiantamento salarial','Adiantamento de salário','Empréstimo consignado','Contribuição sindical','Mensalidade sindical','Pensão alimentícia','Faltas e atrasos','13º salário integral','Desconto 1ª parcela','Valor do benefício'],sohLetra=n=>chao(n).replace(/[^a-z0-9]/g,'');
const longe=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]};
const corrige=n=>{const a=sohLetra(n);if(a.length<8)return n;return COMUNS.find(x=>{const b=sohLetra(x);return Math.abs(a.length-b.length)<3&&longe(a,b)<=Math.min(2,b.length/5)})||n};
const limpa=t=>t.replace(VAL,' ').replace(/\b\d{1,3}(?:[.,]\d+)?\s?%/g,' ').replace(/\b\d+:\d+\b/g,' ').replace(/^[^\p{L}\d]+/u,'').replace(/^\d{1,5}\s+/,'').replace(/[\d./-]{6,}/g,' ').replace(/\s{2,}/g,' ').replace(/[\s:.,;'*-]+$/,'').replace(/\s+(?:a|de|do|da|em|com)$/i,'').trim();
const quando=(B,re)=>{for(const l of B){const c=chao(l.t),m=re.exec(c);if(!m)continue;const d=/(\d{2})\/(\d{2})\/(\d{4})/.exec(c.slice(m.index));if(d&&+d[2]<13&&+d[1]<32)return`${d[3]}-${d[2]}-${d[1]}`}return null};
function mesDe(B){for(const forte of[1,0])for(const l of B){const c=chao(l.t);if(forte&&!/competencia|referen|mes\b|periodo|folha/.test(c))continue;let m=new RegExp(`(${MES.join('|')})\\s*(?:/|de)?\\s*(20\\d\\d)`).exec(c);if(m)return`${m[2]}-${p2(MES.indexOf(m[1])+1)}`;m=/(?:^|[^\d/])(0[1-9]|1[0-2])\/(20\d\d)(?!\d)/.exec(c);if(m)return`${m[2]}-${m[1]}`}return null}
function via(B){
  const tudo=chao(B.map(l=>l.t).join('\n')),r={tipo:'mensal',mes:mesDe(B),dia:quando(B,/(?:data (?:de |do )?)?(?:pagamento|credito|creditad[oa]|depositad[oa]|pago) em|data (?:de |do )?(?:pagamento|credito)/),linhas:[],bruto:0,descontos:0,liquido:null,fgts:null,totais:{v:null,d:null},provas:{},ok:false,perguntas:[]};
  let cab=null;for(const L of B){const v=lugar(L,/vencimentos?|proventos?|creditos?/),d=lugar(L,/descontos?|debitos?/);if(v&&d&&!L.n.length){cab={v,d,r:lugar(L,/referencia|refer\.?|ref\.?|qtd\.?|quantidade/)};break}}
  // número alinhado à direita encosta no fim do título. Alinhado ao meio, encosta no meio
  const col=n=>{if(!cab)return'';let m=['',1e9];for(const k of['v','d','r']){const c=cab[k];if(!c)continue;const q=Math.min(Math.abs(n.b-c.b),Math.abs((n.a+n.b)/2-(c.a+c.b)/2));if(q<m[1])m=[k,q]}return m[0]};
  let depois=!cab;const solta=[];
  for(const L of B){const c=chao(L.t);if(cab&&!depois){if(lugar(L,/vencimentos?|proventos?|creditos?/)&&lugar(L,/descontos?|debitos?/)&&!L.n.length)depois=true;continue}if(!L.n.length)continue;const u=L.n[L.n.length-1];
    if(/liquido/.test(c)&&!/base/.test(c)){r.liquido??=u.v;continue}
    {const m=/fgts (?:do |no )?mes\D{0,24}((?:\d{1,3}(?:\.\d{3})+|\d+),\d{2})/.exec(c);if(m){r.fgts=cent(m[1]);continue}}
    if(/tota(?:l|is)/.test(c)){const v=/venc|provent|credit|bruto/.test(c),d=/descont|debit/.test(c);if(v&&d||!v&&!d){if(L.n.length>1){r.totais.v=L.n[L.n.length-2].v;r.totais.d=u.v}else if(cab)r.totais[col(u)==='d'?'d':'v']=u.v}else r.totais[v?'v':'d']=u.v;continue}
    let nome=limpa(L.t);if(!/[a-zà-ú]{3}/i.test(nome))continue;let[g,nasce]=grupo(nome);if(g==='outro'){nome=corrige(nome);[g,nasce]=grupo(nome)}if(g==='info'){if(/fgts/.test(c)&&!/base/.test(c)&&r.fgts==null)r.fgts=u.v;continue}
    const cs=L.n.map(col),k=cs.lastIndexOf('v'),q=cs.lastIndexOf('d');let lado='',valor=u.v;if(k>=0||q>=0){lado=q>=0&&(k<0||q>k)?'d':'v';valor=L.n[lado==='d'?q:k].v}else if(cab&&cs.every(x=>x==='r'))continue;else lado=nasce;
    const x={nome,grupo:g,lado,valor,nasce,certo:!!(k>=0||q>=0)};r.linhas.push(x);if(!x.certo)solta.push(x)}
  // tipo do papel
  const vs=r.linhas.filter(x=>x.lado!=='d').map(x=>chao(x.nome)).join('|');
  if(/rescis/.test(tudo))return{...r,tipo:'rescisao',linhas:[],le:false};
  if(SINAIS[4].test(tudo)&&/especie|beneficio/.test(tudo))r.tipo='inss';else if(/13[ºo°]? ?salario|decimo terceiro|\b13[ºo°]/.test(vs)||/(recibo|folha|demonstrativo)[^\n]*(?:13[ºo°]|decimo terceiro)/.test(tudo))r.tipo='13';else if(/ferias/.test(vs)&&/terco|1\/3/.test(vs))r.tipo='ferias';else if(/participacao nos lucros|\bplr\b|premio anual/.test(vs))r.tipo='bonus';
  else if(!/salario (?:base|mensal|contratual)|ordenado/.test(vs)&&(/adiantamento/.test(vs)||/(recibo|demonstrativo)[^\n]*adiantamento/.test(tudo)))r.tipo='adiantamento';
  if(r.tipo==='adiantamento')for(const x of solta)if(x.grupo==='adiantamento')x.lado='v';if(r.tipo==='adiantamento')r.linhas.forEach(x=>{if(x.grupo==='adiantamento'&&x.lado==='v')x.grupo='renda'});
  const soma=l=>r.linhas.filter(x=>x.lado===l).reduce((s,x)=>s+x.valor,0),fecha=()=>(r.totais.v==null||soma('v')===r.totais.v)&&(r.totais.d==null||soma('d')===r.totais.d)&&(r.liquido==null||soma('v')-soma('d')===r.liquido);
  // a coluna enganou, como em foto torta: troca pelo lado de nascença de cada linha se assim a conta chega mais perto do que está impresso
  const erro=()=>(r.totais.v==null?0:Math.abs(soma('v')-r.totais.v))+(r.totais.d==null?0:Math.abs(soma('d')-r.totais.d))+(r.liquido==null?0:Math.abs(soma('v')-soma('d')-r.liquido));
  if(!fecha()&&cab&&r.tipo!=='adiantamento'){const antes=r.linhas.map(x=>x.lado),e=erro();r.linhas.forEach(x=>{if(x.nasce)x.lado=x.nasce});if(erro()>=e)r.linhas.forEach((x,i)=>{x.lado=antes[i]});else if(!fecha())for(const x of r.linhas)if(!x.nasce&&!solta.includes(x))solta.push(x)}
  // ainda em dúvida: procura a combinação que fecha com o que está impresso. Mais de uma vira pergunta
  if(!fecha()&&solta.length&&solta.length<=12&&(r.liquido!=null||r.totais.v!=null)){const antes=solta.map(x=>x.lado),bons=[];for(let m=0;m<1<<solta.length&&bons.length<2;m++){solta.forEach((x,i)=>x.lado=m>>i&1?'d':'v');if(fecha())bons.push(solta.map(x=>x.lado))}const b=bons.length===1?bons[0]:antes;solta.forEach((x,i)=>x.lado=b[i]);if(bons.length>1)solta.forEach(x=>{x.duvida=true})}
  else if(solta.some(x=>!x.lado))solta.filter(x=>!x.lado).forEach(x=>{x.duvida=true});
  r.linhas.forEach(x=>{delete x.certo;delete x.nasce});r.le=true;return refaz(r)}
// refaz as contas e as provas. Serve na leitura e depois que a pessoa corrige uma linha
function refaz(r){const soma=l=>r.linhas.filter(x=>x.lado===l).reduce((s,x)=>s+x.valor,0);r.bruto=soma('v');r.descontos=soma('d');
  if(r.liquido==null&&r.totais.v!=null&&r.totais.d!=null)r.liquido=r.totais.v-r.totais.d;
  r.perguntas=r.linhas.filter(x=>x.duvida).map(x=>x.nome);
  r.provas={vencimentos:r.totais.v==null?null:r.bruto-r.totais.v,descontos:r.totais.d==null?null:r.descontos-r.totais.d,liquido:r.liquido==null?null:r.bruto-r.descontos-r.liquido};
  const p=Object.values(r.provas);r.ok=r.liquido>0&&r.linhas.length>0&&!r.perguntas.length&&p.every(x=>x==null||x===0)&&p.some(x=>x===0);return r}
// pessoas: quem usa o orçamento. Diz só quais desses nomes aparecem no papel, para conferir se é da pessoa certa
function le(linhas,pessoas=[]){
  const B=linhas.map(linha),t=chao(B.map(l=>l.t).join('\n')),sinais=SINAIS.filter(re=>re.test(t)).length;if(sinais<3&&!/termo de rescis/.test(t)||lista(B))return{e:false,sinais};
  // a folha costuma ter duas vias. Iguais, contam uma vez só
  const cortes=B.map((l,i)=>/contra ?cheque|holerite|(recibo|demonstrativo) de pagamento|extrato de pagamento|termo de rescisao/.test(chao(l.t))?i:-1).filter(i=>i>=0),pts=cortes.length?cortes:[0],vias=pts.map((a,i)=>via(B.slice(i?a:0,pts[i+1]??B.length))).filter(v=>v.linhas.length||v.tipo==='rescisao'),chave=v=>JSON.stringify([v.tipo,v.mes,v.liquido,v.linhas.map(x=>[x.nome,x.lado,x.valor])]),unicas=[];
  for(const v of vias)if(!unicas.some(u=>chave(u)===chave(v)))unicas.push(v);const l=unicas.length?unicas:[via(B)];const achei=pessoas.filter(p=>primeiro(p.nome).length>2&&new RegExp('\\b'+primeiro(p.nome)+'\\b').test(t)).map(p=>p.id);return{e:true,sinais,achei,vias:vias.length,folhas:l,...l[0]}}
/* ---------- para onde vai ---------- */
const primeiro=n=>chao(n).trim().split(/\s+/)[0].replace(/[^a-z]/g,'');
const TIPOS={mensal:'Salário',adiantamento:'Adiantamento',13:'13º',ferias:'Férias',bonus:'Bônus',inss:'Benefício do INSS'},EXTRA=['13','bonus'];
// os grupos do que saiu antes, na ordem da tela
const GRUPO={imposto:'Imposto e previdência',beneficio:'Benefícios',divida:'Empréstimos',adiantamento:'Adiantamento que já chegou',familia:'Família',falta:'Faltas e atrasos',sindicato:'Entidade de classe',outro:'Outros descontos'};
const grupos=r=>Object.entries(GRUPO).map(([g,nome])=>{const l=r.linhas.filter(x=>x.lado==='d'&&(GRUPO[x.grupo]?x.grupo:'outro')===g);return{g,nome,linhas:l,valor:l.reduce((s,x)=>s+x.valor,0)}}).filter(x=>x.linhas.length);
// o que pode aparecer para a casa, se a pessoa quiser: só totais. Entidade de classe e família entram em Outros, sem nome
function totais(r){const m=new Map();for(const x of grupos(r)){const n=['sindicato','familia','falta'].includes(x.g)?GRUPO.outro:x.nome;m.set(n,(m.get(n)||0)+x.valor)}return[...m]}
// quinto dia útil do mês do pagamento: é só a sugestão da tela, quando o papel não traz a data
function quintoUtil(mes){let d=mes+'-01',n=C.util(d)?1:0;while(n<5){d=C.soma(d,1);if(C.util(d))n++}return d}
function diaDe(r,renda,hoje=C.hoje()){if(r.dia)return r.dia;if(!r.mes)return hoje;if(r.tipo==='adiantamento')return C.noMes(r.mes,20);const m=C.maisMes(r.mes,1);return renda?C.noMes(m,renda.dia||5):quintoUtil(m)}
// a qual renda do plano este papel responde: pelo nome da pessoa, ou pelo valor mais perto. Renda com o nome de outra pessoa nunca é sugerida
function qualRenda(cfg,r,nome){const ps=(cfg.pessoas||[]).map(p=>primeiro(p.nome)).filter(Boolean),dela=primeiro(nome||'');if(ps.length>1&&!dela)return null;const E=(cfg.entradas||[]).filter(e=>e.valor>0&&!ps.some(q=>q!==dela&&chao(e.nome).split(/[^a-z]+/).includes(q))),v=r.liquido+parte(r,'adiantamento'),perto=l=>l.slice().sort((a,b)=>Math.abs(a.valor-v)-Math.abs(b.valor-v))[0],p=dela,meu=p?E.filter(e=>chao(e.nome).split(/[^a-z]+/).includes(p)):[];
  return meu.length?perto(meu):E.length===1?E[0]:perto(E.filter(e=>Math.abs(e.valor-v)<=e.valor*.35))||null}
const parte=(r,g)=>r.linhas.filter(x=>x.lado==='d'&&x.grupo===g).reduce((s,x)=>s+x.valor,0);
const igualNome=x=>chao(x).replace(/\d+/g,'').replace(/\s+/g,' ').trim();
// o último do mesmo tipo e da mesma pessoa, antes deste
const anterior=(H,r,pessoa)=>H.filter(x=>x.tipo===r.tipo&&(x.pessoa||'')===(pessoa||'')&&r.mes&&x.mes<r.mes).sort((a,b)=>a.mes<b.mes?1:-1)[0]||null;
// o que mudou desde o anterior
function compara(antes,agora){const l=[],a=new Set(antes.linhas.filter(x=>x.lado==='d').map(x=>igualNome(x.nome))),varia=r=>r.linhas.some(x=>x.grupo==='varia');for(const x of agora.linhas.filter(x=>x.lado==='d'))if(!a.has(igualNome(x.nome)))l.push({k:'novo',nome:x.nome,valor:x.valor,grupo:x.grupo});
  const d=agora.liquido-antes.liquido;if(d<0)l.push({k:'menor',valor:-d,semVariavel:varia(antes)&&!varia(agora)});if(d>0)l.push({k:'maior',valor:d,comVariavel:varia(agora)&&!varia(antes)});return l.length?l:[{k:'igual'}]}
// o que a pessoa já respondeu sobre um desconto de mesmo nome: a dívida ligada, 'minha' ou 'nao'
function resposta(H,pessoa,nome){for(const h of H.slice().sort((a,b)=>a.mes<b.mes?1:-1))if((h.pessoa||'')===(pessoa||''))for(const x of h.linhas)if(x.d&&igualNome(x.nome)===igualNome(nome))return x.d;return''}
// compara o papel com o que a casa já tem. Não muda nada
function chega(dados,H,r,{pessoa='',renda='',dia}={}){const e=(dados.cfg?.entradas||[]).find(x=>x.id===renda),preso=new Set(H.map(h=>h.lanc)),extra=EXTRA.includes(r.tipo);
  const entradas=(dados.lanc||[]).filter(l=>!l.apagado&&l.tipo==='entrada'&&l.cat!=='fora'&&!preso.has(l.id)&&l.data),dd=l=>Math.abs(C.dias(l.data,dia));
  const ja=entradas.filter(l=>l.valor===r.liquido&&dd(l)<=10).sort((a,b)=>dd(a)-dd(b))[0]||null;
  const dif=ja||extra||r.tipo==='adiantamento'||!e?null:entradas.filter(l=>dd(l)<=10&&(l.renda===e.id||igualNome(l.desc)===igualNome(e.nome))).sort((a,b)=>dd(a)-dd(b))[0]||null;
  const mesmo=H.filter(h=>h.mes===r.mes&&h.tipo===r.tipo&&(h.pessoa||'')===(pessoa||'')),antes=anterior(H,r,pessoa);
  return{rep:mesmo.find(h=>h.liquido===r.liquido)||null,outro:mesmo.find(h=>h.liquido!==r.liquido)||null,ja,dif,antes,muda:antes?compara(antes,r):[],
    dividas:r.linhas.map((x,i)=>({i,nome:x.nome,valor:x.valor,g:x.grupo,lado:x.lado,d:x.d||resposta(H,pessoa,x.nome)})).filter(x=>x.lado==='d'&&x.g==='divida')}}
// guarda: devolve os registros do orçamento (lista) e o que fica só neste aparelho (hol). junto: o lançamento que já era este dinheiro
function guarda(dados,H,r,{pessoa='',nome='',renda='',dia,junto=''}={}){const e=(dados.cfg?.entradas||[]).find(x=>x.id===renda),extra=EXTRA.includes(r.tipo),velho=junto&&dados.lanc.find(l=>l.id===junto),adiant=parte(r,'adiantamento'),id='h'+C.novoId();
  // inteira: esta entrada, mais o adiantamento que chegou antes, é a renda do mês. É ela que vale no plano
  const laco={...(e&&!extra?{renda:e.id}:{}),...(e&&['mensal','inss'].includes(r.tipo)?{inteira:true,...(adiant?{adiant}:{})}:{}),...(extra?{extra:true}:{})};
  const desc=e&&['mensal','inss'].includes(r.tipo)?e.nome:TIPOS[r.tipo]+(nome?` de ${nome}`:'');
  const l=velho?{...velho,...laco,pessoa:velho.pessoa||pessoa}:{id:C.novoId(),t:'lanc',tipo:'entrada',data:dia,valor:r.liquido,desc,cat:r.tipo==='inss'?'beneficio':'salario',forma:'',pessoa,origem:'holerite',...laco};
  let hol={id,pessoa,nome,mes:r.mes,tipo:r.tipo,dia,bruto:r.bruto,liquido:r.liquido,fgts:r.fgts??null,linhas:r.linhas.map(({nome,grupo,lado,valor,d})=>({nome,grupo,lado,valor,...(d?{d}:{})})),lanc:l.id,criou:!velho};const lista=[l];let ds=dados.dividas||[];
  for(const x of chega(dados,H,r,{pessoa,renda,dia}).dividas)if(x.d){const q=responde({...dados,dividas:ds},hol,x.i,x.d);hol=q.hol;for(const y of q.lista){lista.push(y);ds=ds.map(z=>z.id===y.id?y:z)}}
  return{lista,hol}}
// responde o que é um desconto de empréstimo: o id da dívida, 'minha' (só saber) ou 'nao' (não reconhece)
// nova: a dívida acabou de ser anotada, com o saldo de hoje. Ele já vem sem a parcela deste papel: carimba, mas não baixa de novo
function responde(dados,h,i,d,nova){const lista=[],mes=h.dia.slice(0,7),x=h.linhas[i],solta=id=>{const y=(dados.dividas||[]).find(z=>z.id===id&&!z.apagado);return y&&y.pagos?.[mes]?.hol===h.id?C.descarimba(y,mes):y};
  let ds=dados.dividas||[];if(x.d&&x.d!==d&&x.d.length>5){const y=solta(x.d);if(y){lista.push(y);ds=ds.map(z=>z.id===y.id?y:z)}}
  const a=ds.find(z=>z.id===d&&!z.apagado);if(a){const n=a.pagos?.[mes]?a:C.carimba(a,mes,{data:h.dia,valor:x.valor,hol:h.id});if(nova&&n!==a){n.saldo=a.saldo;n.pagos[mes].baixa=0;if(a.quitada)n.quitada=a.quitada;else delete n.quitada}lista.push({...n,folha:true})}
  return{lista,hol:{...h,linhas:h.linhas.map((y,k)=>k===i?{...y,d:d||undefined}:y)}}}
// apagar o contracheque: devolve as dívidas ao que eram e, se a pessoa quiser, tira também a entrada que ele criou
function tira(dados,h,comEntrada){const lista=[],mes=h.dia.slice(0,7);for(const x of h.linhas)if(x.d&&x.d.length>5){const y=(dados.dividas||[]).find(z=>z.id===x.d&&!z.apagado);if(y&&y.pagos?.[mes]?.hol===h.id)lista.push(C.descarimba(y,mes))}
  const l=(dados.lanc||[]).find(z=>z.id===h.lanc&&!z.apagado);if(l){if(comEntrada&&h.criou)lista.push({...l,apagado:true});else if(l.antes){const{antes,...r}=l;lista.push(r)}}return lista}
// o ano de uma pessoa, somado por grupo e por nome de linha
function anual(H,ano,pessoa){const L=H.filter(h=>h.dia.slice(0,4)===ano&&(h.pessoa||'')===(pessoa||'')),m=new Map();for(const h of L)for(const g of grupos(h))if(g.g!=='adiantamento'){const a=m.get(g.g)||{g:g.g,nome:g.nome,valor:0,linhas:new Map()};a.valor+=g.valor;for(const x of g.linhas){const k=igualNome(x.nome),q=a.linhas.get(k)||{nome:x.nome,valor:0};q.valor+=x.valor;a.linhas.set(k,q)}m.set(g.g,a)}
  return{n:L.length,liquido:L.reduce((s,h)=>s+h.liquido,0),grupos:Object.keys(GRUPO).filter(g=>m.has(g)).map(g=>({...m.get(g),linhas:[...m.get(g).linhas.values()]}))}}
// quem tem renda que varia planeja com folga pelo menor mês dos últimos seis
function menor(H,pessoa){const L=H.filter(h=>h.tipo==='mensal'&&(h.pessoa||'')===(pessoa||'')).sort((a,b)=>a.mes<b.mes?1:-1).slice(0,6);if(L.length<2||!L.some(h=>h.linhas.some(x=>x.grupo==='varia')))return null;return Math.min(...L.map(h=>h.liquido+parte(h,'adiantamento')))}
// o que pode voltar de uma cópia de segurança
const valido=h=>!!h&&typeof h==='object'&&/^h[\w-]{5,40}$/.test(h.id)&&/^\d{4}-\d{2}$/.test(h.mes)&&/^\d{4}-\d{2}-\d{2}$/.test(h.dia)&&!!TIPOS[h.tipo]&&[h.bruto,h.liquido].every(Number.isInteger)&&Array.isArray(h.linhas)&&h.linhas.length<80&&h.linhas.every(x=>x&&typeof x.nome==='string'&&x.nome.length<90&&Number.isInteger(x.valor)&&/^[vd]$/.test(x.lado));
// o contracheque de treino da Ana: inventado, com duas vias na mesma folha. O mes é o do papel; cai no dia 5 do mês seguinte
function treino(mes,comExtra=true){const[a,m]=mes.split('-'),cai=C.maisMes(mes,1),v=n=>[`RECIBO DE PAGAMENTO DE SALARIO  ${n}ª via`,'PAPELARIA HORIZONTE LTDA',`Competência: ${MES[m-1].replace('marco','março').replace(/^./,x=>x.toUpperCase())}/${a}   Cargo: Compras`,'ANA EXEMPLO',
  'Cód  Descrição                 Referência   Vencimentos     Descontos','001  Salário base                  220,00      4.600,00',...(comExtra?['020  Horas extras a 50%              6,00        188,18']:[]),`101  INSS                                                     ${comExtra?'471,86':'445,51'}`,'210  Plano de saúde                                            89,90','215  Vale-refeição                                             26,42',
  `     Totais                                    ${comExtra?'4.788,18       588,18':'4.600,00       561,83'}`,`     Líquido a receber                                     ${comExtra?'4.200,00':'4.038,17'}`,`     FGTS do mês  ${comExtra?'383,05':'368,00'}`,`     Pagamento em 05/${cai.slice(5)}/${cai.slice(0,4)}`];return[...v(1),'',...v(2)]}
raiz.CONTRACHEQUE={le,refaz,chega,guarda,responde,tira,anual,menor,valido,treino,grupos,totais,compara,qualRenda,diaDe,quintoUtil,grupo,primeiro,TIPOS,EXTRA};
if(typeof module==='object')module.exports=raiz.CONTRACHEQUE;
})(typeof window==='object'?window:globalThis);
