// CONCILIA: compara o que o banco mandou com o que a casa anotou. Diz o que combina, o que é novo e o que só a pessoa responde.
// Só faz conta: não mexe na tela, não guarda nada e não usa a internet. Cada resposta devolve a lista do que deve ser guardado.
// Nunca muda um valor sozinho, nunca apaga, nunca escolhe entre dois candidatos e nunca fecha o período com a soma errada.
// O aplicativo e os testes (kit/concilia.teste.js) usam este mesmo arquivo.
(raiz=>{
'use strict';
const C=raiz.CONTAS||(typeof require==='function'?require('./contas.js'):null);
const{chao,parecido,palavras,dias,soma,categoria,receita,regraDe,limpa,maisMes,entreMeses,contasDoMes,carimba,descarimba,chaveRegra,nomeCat,bonito}=C,PARECE=.5;

/* ---------- a linha do banco ---------- */
// palavras da operação, e não de quem recebeu: "PIX ENVIADO MARIA" e "Pix do João" não se parecem por causa do Pix
const OPERACAO=/^(?:pix|compra|debito|deb|credito|cartao|visa|master|mastercard|elo|pagto|pagamento|pgto|pag|transf|transferencia|ted|doc|enviado|enviada|recebido|recebida|aut|automatico|boleto|qrcode|code|ltda|eireli|comercio|parcela|conta|banco|loja|para|com|dos|das)$/;
const nome=d=>palavras(d).filter(p=>!OPERACAO.test(p)).join(' ');
// "COMPRA DEBITO MERCADO DO BAIRRO" vira "MERCADO DO BAIRRO" quando a linha vira um lançamento
const semOperacao=d=>{const s=String(d||'').replace(/^(?:\s*(?:compra|pix|pagto|pagamento|pgto|transf(?:er[eê]ncia)?|ted|doc|deb(?:ito)?|cr[eé]dito|cart[aã]o|visa|master(?:card)?|elo|enviad[oa]|recebid[oa]|aut(?:om[aá]tico)?|qr ?code|boleto|no|com|de|para|-)(?=\s|$))+/i,'').trim();return bonito(/[a-zà-ú]{3}/i.test(s)?s:String(d||'').trim())};
const forma=d=>{const c=chao(d);return/\bpix\b/.test(c)?'pix':/deb(?:ito)? aut/.test(c)?'conta':/debito|\bdeb\b/.test(c)?'debito':/boleto|pagto|pgto|pagamento/.test(c)?'conta':''};
// código que sai do conteúdo: dois aparelhos com o mesmo arquivo geram o mesmo código, e dois cafés iguais continuam dois
const mexe=s=>{let a=0x811c9dc5,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=(Math.imul(b,33)^c)>>>0}return a.toString(36)+b.toString(36)};
// o código que o banco dá à linha entra junto com data e valor: há banco que recomeça a contagem em cada arquivo
function prepara(itens,conta='banco'){const vez={};
  return itens.map((x,i)=>{const desc=limpa(x.desc)||'Sem nome',e=x.tipo==='entrada',b=[conta,x.data,e?'E':'S',x.valor,x.ref||palavras(desc).join(' ')+(x.parc?'|'+x.parc.n+'/'+x.parc.de:'')].join('|'),n=vez[b]=(vez[b]||0)+1;
    const m={t:'mov',id:(x.ref?'b':'m')+mexe(b+'|'+n),conta,o:i,data:x.data,valor:x.valor,sentido:e?'entrada':'saida',desc,forma:forma(x.desc),estado:'',motivo:'',cat:'',liga:[],opcoes:[]};
    if(x.parc)m.parc={n:x.parc.n,de:x.parc.de};return m})}
// dinheiro que só trocou de lugar: não é gasto nem renda
function interna(m,tipo){const c=chao(m.desc),e=m.sentido==='entrada';
  if(tipo==='cartao')return e&&/pagamento|pagto|\bpgto\b/.test(c)?'pagou':'';
  if(/rendimento|\brend\b|juros|remunera|correcao|tarifa|\biof\b/.test(c))return'';
  if(!e&&/\bsaques?\b/.test(c))return'saque';
  const vai=/poupanca|\bpoup\b|\baplic|investimento|\bcdb\b|\brdb\b|tesouro direto|cofrinho|caixinha|dinheiro guardado/.test(c),vem=/resgate|resgatad|\bresg\b|\brsg\b/.test(c);
  // o banco aplica e resgata sozinho o dinheiro parado: isso não é guardar
  if((vai||vem)&&/\baut(?:om|omatic[oa])?\b/.test(c))return'nossa';
  if(vem||vai&&e)return e?'volta':'nossa';
  return vai?'guardar':/mesma titularidade|entre contas/.test(c)?'nossa':''}
const ESTORNO=/estorno|reembolso|devoluc|devolvid|cancelament|chargeback/,FATURA=/fatura|cartao de credito/;

/* ---------- pontos do par ---------- */
// mesmo nome, ou nome que a família já ligou a esta conta ("IMOBILIARIA CEDRO" é o aluguel)
const nomeBate=(m,a,liga)=>parecido(nome(m.desc),nome(a.desc))>=PARECE||!!liga&&regraDe(m.desc,liga)===a.id.split('@')[0];
const JANELA={lanc:3,renda:10},janela=a=>JANELA[a.oque]||15;
// o valor já é igual quando chega aqui. Cinco pontos combinam sozinhos; três ou quatro viram pergunta; menos que isso não é par
function pontos(m,a,{regras,liga}={}){const bate=nomeBate(m,a,liga);
  // parcela: vale o número dela. A fatura mostra o dia da compra, e o aplicativo, o dia da parcela
  if(m.parc&&a.parc)return m.parc.n===a.parc.n&&m.parc.de===a.parc.de&&Math.abs(entreMeses(a.data.slice(0,7),m.data.slice(0,7)))<=1?(bate?7:4):0;
  const d=Math.abs(dias(m.data,a.data));if(d>janela(a))return 0;
  const cat=!bate&&a.oque==='lanc'&&a.cat&&a.cat===categoria(m.desc,regras)?1:0;
  return(d===0?3:d===1?2:1)+(bate?3:0)+cat+(m.forma&&a.forma===m.forma?1:0)-(a.outra?2:0)}

/* ---------- a comparação ---------- */
// anotado: o que o aplicativo já sabe, no formato de anotados(). compras: onde procurar a compra de um estorno
function concilia({itens,movs,conta='banco',tipo='banco',anotado=[],compras=anotado,regras={},regrasE={},liga={},jaTem=[]}){
  const M=movs?movs.map(m=>({...m,estado:'',motivo:'',cat:'',liga:[],opcoes:[]})):prepara(itens,conta),tem=new Set(jaTem),usado=new Set(),pares=[],Q={regras,liga};
  for(const m of M){const nega=new Set(m.nega||[]);
    if(tem.has(m.id)){m.estado='ja';continue}
    const i=nega.has('interna')?'':interna(m,tipo);
    if(i){m.estado='interna';m.motivo=i;if(i==='guardar'){m.cat='guardar';const g=anotado.find(a=>a.cat==='guardar'&&a.valor===m.valor&&!usado.has(a.id)&&Math.abs(dias(a.data,m.data))<=3);if(g){usado.add(g.id);m.liga=[g.id]}}continue}
    if(m.sentido==='entrada'&&!nega.has('estorno')&&(tipo==='cartao'||ESTORNO.test(chao(m.desc)))){m.estado='pergunta';m.motivo='estorno';
      m.opcoes=compras.filter(a=>a.oque==='lanc'&&a.sentido==='saida'&&a.valor>=m.valor&&!nega.has(a.id)&&dias(a.data,m.data)>=0&&dias(a.data,m.data)<=60&&parecido(nome(m.desc),nome(a.desc))>=PARECE).sort((a,b)=>a.data<b.data?1:-1).slice(0,4).map(a=>a.id);continue}
    for(const a of anotado)if(a.valor===m.valor&&a.sentido===m.sentido&&!nega.has(a.id)){const p=pontos(m,a,Q);if(p>=3)pares.push({m,a,p})}}
  // os melhores pares primeiro. Empate de verdade só existe quando os dois anotados são diferentes
  const longe=x=>Math.abs(dias(x.m.data,x.a.data)),igual=(a,b)=>a.data===b.data&&a.valor===b.valor&&chao(a.desc)===chao(b.desc);
  pares.sort((x,y)=>y.p-x.p||longe(x)-longe(y)||x.m.o-y.m.o);
  for(const{m,a,p}of pares){if(m.estado||usado.has(a.id))continue;
    const perto=pares.filter(q=>q.m===m&&q.a!==a&&!usado.has(q.a.id)&&p-q.p<2&&!igual(q.a,a)).filter(q=>!pares.some(z=>z.a===q.a&&z.m!==m&&!z.m.estado&&z.p>q.p));
    if(perto.length){m.estado='pergunta';m.motivo='qual';m.opcoes=[a.id,...perto.map(q=>q.a.id)];continue}
    usado.add(a.id);if(p>=5){m.estado='combinado';m.motivo=a.oque;m.cat=a.cat||'';m.liga=[a.id]}else{m.estado='pergunta';m.motivo='este';m.opcoes=[a.id]}}
  // o nome é o mesmo e o valor mudou um pouco: qual vale? E a compra anotada inteira que veio em parcelas
  const quase=[];
  for(const m of M)if(!m.estado)for(const a of anotado){if(usado.has(a.id)||a.sentido!==m.sentido||a.valor===m.valor||(m.nega||[]).includes(a.id))continue;
    const d=Math.abs(dias(m.data,a.data)),inteira=m.parc&&!a.parc&&Math.abs(a.valor-m.valor*m.parc.de)<=m.parc.de,dif=Math.abs(a.valor-m.valor)/Math.max(a.valor,m.valor);
    if(d>(a.oque==='lanc'?5:janela(a))||!inteira&&(dif>.35||!!m.parc!==!!a.parc)||!nomeBate(m,a,liga))continue;quase.push({m,a,q:inteira?0:dif+d*.02,motivo:inteira?'parcela':'valor'})}
  for(const{m,a,motivo}of quase.sort((x,y)=>x.q-y.q)){if(m.estado||usado.has(a.id))continue;usado.add(a.id);m.estado='pergunta';m.motivo=motivo;m.opcoes=[a.id];m.dif=m.valor-a.valor}
  for(const m of M)if(!m.estado){m.estado='nova';
    if(tipo!=='cartao'&&m.sentido==='saida'&&FATURA.test(chao(m.desc))){m.cat='fora';m.motivo='fatura'}
    else m.cat=m.sentido==='entrada'?receita(m.desc,regrasE):categoria(m.desc,regras)}
  return{movs:M,conta,...quantas(M)}}
const quantas=M=>{const q=e=>M.filter(m=>m.estado===e).length;return{combinadas:q('combinado'),perguntas:q('pergunta'),novas:q('nova'),internas:q('interna'),ja:q('ja')}};

/* ---------- o que o aplicativo já sabe ---------- */
const tipoForma=(cfg,id)=>((cfg.formas||[]).find(f=>f.id===id)||{}).tipo||(/^(?:pix|debito|dinheiro)$/.test(id||'')?id:'');
const idForma=(cfg,tipo)=>((cfg.formas||[]).find(f=>f.tipo===tipo)||{}).id||tipo;
const deLanc=(l,cfg)=>({id:l.id,oque:'lanc',desc:l.desc||nomeCat(l.cat),valor:l.valor,data:l.data,forma:tipoForma(cfg,l.forma),sentido:l.tipo==='entrada'?'entrada':'saida',cat:l.cat||'',...(l.parc?{parc:l.parc}:{})});
// conta, dívida e fatura levam o mês no código, porque a mesma conta volta todo mês: "agua@2027-01"
const deConta=(c,mes)=>({id:c.id+'@'+mes,oque:c.tipo==='fatura'?'fatura':c.tipo==='divida'?'divida':'conta',desc:c.nome,valor:c.valor,data:c.pago&&c.pago.data||c.data,forma:'conta',sentido:'saida',cat:c.cat||'',pago:!!c.pago});
const deRenda=(e,mes)=>({id:`renda:${e.id}@${mes}`,oque:'renda',desc:e.nome||'Renda',valor:e.valor,data:C.noMes(mes,e.dia||1),forma:'',sentido:'entrada',cat:receita(e.nome)});
// tudo o que pode explicar uma linha entre ini e fim e ainda não explica outra
function anotados(dados,ini,fim,{tipo='banco',cartao='',movs=dados.movs||[]}={}){
  const cfg=dados.cfg||{},usado=new Set(movs.flatMap(m=>m.estado==='estorno'?[]:m.liga||[])),L=[],m0=ini.slice(0,7),meses=Array.from({length:entreMeses(m0,fim.slice(0,7))+3},(_,i)=>maisMes(m0,i-1));
  for(const l of dados.lanc||[]){const parcela=tipo==='cartao'&&l.parc;
    if(l.apagado||usado.has(l.id)||l.conta||l.cat==='fora'||!(l.valor>0)||!l.data||l.data<soma(ini,parcela?-35:-5)||l.data>soma(fim,parcela?35:5))continue;
    const a=deLanc(l,cfg);if(tipo==='cartao'){if(a.sentido==='entrada')continue;a.outra=l.forma!==cartao}else a.outra=a.forma==='cartao'||a.forma==='dinheiro';L.push(a)}
  if(tipo==='cartao')return L;
  const cabe=(a,n)=>!usado.has(a.id)&&dias(a.data,ini)<=n&&dias(fim,a.data)<=n;
  for(const mes of meses){for(const c of contasDoMes(dados,mes)){if(c.folha)continue;const a=deConta(c,mes);if(cabe(a,15))L.push(a)}
    // a renda que alguém já anotou à mão é aquele lançamento, e não mais uma
    for(const e of cfg.entradas||[]){const a=deRenda(e,mes);if(e.valor>0&&cabe(a,10)&&!(dados.lanc||[]).some(l=>!l.apagado&&l.tipo==='entrada'&&(l.valor===a.valor||l.renda===e.id)&&Math.abs(dias(l.data,a.data))<=10))L.push(a)}}
  return L}
// o que está por trás de um código guardado em uma linha
function quem(dados,id){const cfg=dados.cfg||{};
  if(id.startsWith('renda:')){const[r,mes]=id.slice(6).split('@'),e=(cfg.entradas||[]).find(x=>x.id===r);return e?deRenda(e,mes):null}
  if(id.includes('@')){const[c,mes]=id.split('@'),x=contasDoMes(dados,mes).find(y=>y.id===c);return x?deConta(x,mes):null}
  const l=(dados.lanc||[]).find(x=>x.id===id);return l?deLanc(l,cfg):null}

/* ---------- guardar ---------- */
// a mesa: junta tudo o que uma resposta muda, para guardar de uma vez só e poder desfazer
function mesa(dados){const I=new Map(),T=new Map();for(const k of['lanc','contas','dividas','extratos','movs'])for(const x of dados[k]||[])I.set(x.id,x);if(dados.cfg)I.set('cfg',{id:'cfg',t:'cfg',...dados.cfg});
  return{cfg:()=>T.get('cfg')||I.get('cfg')||{id:'cfg',t:'cfg'},le:id=>T.get(id)||I.get(id)||null,poe(x){T.set(x.id,x);return x},lista:()=>[...T.values()]}}
const CAMPOS=['id','t','conta','ex','o','data','valor','sentido','desc','forma','parc','estado','motivo','liga','cat','criou','carimbou','antes','aceito','nega'];
// pergunta e linha nova são refeitas a cada vez: se alguém anotar o gasto depois, a linha encontra o par sozinha
const enxuga=m=>{const aberta=['pergunta','nova','aberta',''].includes(m.estado),o={};for(const k of CAMPOS){const v=m[k];if(v===undefined||v===''||Array.isArray(v)&&!v.length||aberta&&['motivo','liga','cat'].includes(k))continue;o[k]=v}o.estado=aberta?'aberta':m.estado;return o};
const origem=(M,m)=>{const x=M.le(m.ex);return x&&x.tipo==='cartao'?'cartao':'banco'};
function novo(M,m,x){const cartao=origem(M,m)==='cartao',cfg=M.cfg(),l={id:'l'+m.id,t:'lanc',tipo:'gasto',data:m.data,valor:m.valor,desc:semOperacao(m.desc),cat:'outros',forma:cartao?m.conta:['pix','debito'].includes(m.forma)?idForma(cfg,m.forma):'',pessoa:'',origem:cartao?'fatura':'extrato',criado:m.data,...x};
  if(m.parc&&l.valor>0)l.parc={...m.parc,...(m.parc.n===1?{g:l.id}:{})};if(l.tipo==='entrada')l.forma='';return M.poe(l)}
const previsto=(c,mes)=>c.t==='divida'?Math.min(c.parcela,c.saldo||c.parcela):(c.valores||{})[mes]??c.valor??0;
// liga a linha ao que ela explica: marca a conta como paga, anota a renda que chegou ou acerta o lançamento. meu: fica o valor anotado
function une(M,m,ids,meu){const n={...m,estado:'combinado',motivo:'',liga:ids},so=ids.length===1,cfg=M.cfg();
  for(const id of ids){
    if(id.startsWith('renda:')){const e=(cfg.entradas||[]).find(x=>x.id===id.slice(6).split('@')[0]),c=receita(m.desc,cfg.regrasE);n.motivo='renda';n.cat=c==='receita'?receita(e?.nome):c;n.criou=novo(M,m,{tipo:'entrada',desc:e?.nome||semOperacao(m.desc),cat:n.cat}).id;continue}
    if(id.includes('@')){const[cid,mes]=id.split('@'),c=M.le(cid);if(!c)continue;const pg=(c.pagos||{})[mes],v=so&&!meu?m.valor:pg?pg.valor:previsto(c,mes);n.motivo=c.tipo==='fatura'?'fatura':c.t;n.cat=c.cat||'';
      if(!pg){M.poe(carimba(c,mes,{data:m.data,valor:v}));n.carimbou=[...(n.carimbou||[]),id]}else if(pg.valor!==v){n.antes={valor:pg.valor};M.poe(carimba(descarimba(c,mes),mes,{data:pg.data,valor:v}))}
      if(so&&v!==m.valor)n.aceito=v;continue}
    const l=M.le(id);if(!l)continue;const t=tipoForma(cfg,l.forma),cartao=origem(M,m)==='cartao',f={};n.motivo='lanc';n.cat=l.cat||'';
    if(so&&!meu&&l.valor!==m.valor)f.valor=m.valor;if(m.parc&&!l.parc)f.parc={...m.parc,g:m.parc.n===1?l.id:undefined};
    if(l.tipo!=='entrada'&&(cartao?l.forma!==m.conta:t==='cartao'||t==='dinheiro'))f.forma=cartao?m.conta:idForma(cfg,m.forma==='pix'?'pix':'debito');
    if(Object.keys(f).length){n.antes={valor:l.valor,forma:l.forma||'',...(l.parc?{parc:l.parc}:{})};M.poe({...l,...f})}
    if(so&&meu&&l.valor!==m.valor)n.aceito=l.valor}
  return M.poe(enxuga(n))}
// a família ensina uma vez: o nome de quem recebeu passa a valer para a categoria ou para a conta
function aprende(M,campo,desc,valor){const k=chaveRegra(desc),c=M.cfg();if(k&&(c[campo]||{})[k]!==valor)M.poe({...c,[campo]:{...c[campo],[k]:valor}})}
/* as respostas: {liga:id,meu} é este; {varias:[ids]} uma linha paga várias; {cat,ensina} linha nova; {nossa} só trocou de lugar; {compra:id} estorno; {nao} não é */
function responde(dados,m,r){const M=mesa(dados);
  if(r.liga){const a=quem(dados,r.liga);if(a&&a.oque!=='lanc'&&parecido(nome(m.desc),nome(a.desc))<PARECE)aprende(M,'liga',m.desc,r.liga.split('@')[0]);une(M,m,[r.liga],r.meu)}
  else if(r.varias){const s=r.varias.reduce((t,id)=>t+(quem(dados,id)?.valor||0),0);if(r.varias.length>1&&s!==m.valor)return{falta:m.valor-s,lista:[]};une(M,m,r.varias)}
  else if(r.compra){const l=M.le(r.compra);M.poe(enxuga({...m,estado:'estorno',motivo:'',liga:[l.id],cat:l.cat,criou:novo(M,m,{valor:-m.valor,cat:l.cat,desc:'Estorno: '+(l.desc||nomeCat(l.cat)),forma:l.forma||'',estorno:l.id}).id}))}
  else if(r.nao){const nega=new Set(m.nega||[]);(m.opcoes||[]).forEach(x=>nega.add(x));if(['estorno'].includes(m.motivo))nega.add('estorno');if(m.estado==='interna')nega.add('interna');const s=m.criou&&M.le(m.criou);if(s)M.poe({...s,apagado:true});M.poe(enxuga({...m,estado:'aberta',criou:'',nega:[...nega]}))}
  else if(r.nossa||r.cat==='fora'){if(r.ensina)aprende(M,m.sentido==='entrada'?'regrasE':'regras',m.desc,'fora');M.poe(enxuga({...m,estado:'interna',motivo:'nossa',liga:[],cat:'fora'}))}
  // "-mercado": devolveram um gasto e a compra não está anotada. Desconta da categoria
  else if(r.cat&&r.cat[0]==='-'){const cat=r.cat.slice(1);M.poe(enxuga({...m,estado:'estorno',motivo:'',liga:[],cat,criou:novo(M,m,{valor:-m.valor,cat,estorno:''}).id}))}
  else if(r.cat){const e=m.sentido==='entrada';if(r.ensina)aprende(M,e?'regrasE':'regras',m.desc,r.cat);const l=novo(M,m,{tipo:e?'entrada':'gasto',cat:r.cat});M.poe(enxuga({...m,estado:'combinado',motivo:'nova',liga:[l.id],cat:r.cat,criou:l.id}))}
  return{lista:M.lista(),falta:0}}
// desfaz uma resposta: o que a linha criou sai, o que ela mudou volta, e a linha pergunta de novo
function solta(dados,m,M=mesa(dados)){
  if(m.criou){const l=M.le(m.criou);if(l)M.poe({...l,apagado:true})}
  for(const id of m.carimbou||[]){const[c,mes]=id.split('@'),x=M.le(c);if(x)M.poe(descarimba(x,mes))}
  if(m.antes&&m.liga?.length===1){const id=m.liga[0];if(id.includes('@')){const[c,mes]=id.split('@'),x=M.le(c),pg=x&&(x.pagos||{})[mes];if(pg)M.poe(carimba(descarimba(x,mes),mes,{data:pg.data,valor:m.antes.valor}))}else{const l=M.le(id);if(l){const v={...l,valor:m.antes.valor,forma:m.antes.forma};if(m.antes.parc)v.parc=m.antes.parc;else delete v.parc;M.poe(v)}}}
  M.poe(enxuga({...m,estado:'aberta',criou:'',carimbou:[],antes:undefined,aceito:undefined}));return{lista:M.lista()}}

/* ---------- o arquivo que chegou ---------- */
const contaId=n=>'c-'+(chao(n).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,24)||'banco');
// g: {itens,tipo:'banco'|'cartao',conta,nome,fim4,ini,fim,saldoIni,saldoFim,total,vence,repete}. Não guarda: mostra o que vai acontecer
function chega(dados,g){const cfg=dados.cfg||{},tipo=g.tipo||'banco',conta=g.conta||contaId(g.nome||''),B=prepara(g.itens,conta),ds=B.map(m=>m.data).sort(),ult=ds[ds.length-1],ini=g.ini&&g.ini<=ds[0]?g.ini:ds[0],fim=g.fim&&g.fim>=ult?g.fim:ult,movs=dados.movs||[];
  const ids=new Set(B.map(m=>m.id)),tem=new Set(movs.filter(m=>ids.has(m.id)).map(m=>m.id)),k=m=>[m.data,m.valor,m.sentido].join('|'),livres=new Map();
  // outro código, mas mesmo dia, valor e sentido: é o mesmo período em outro formato? Em outra conta, só vale se for quase tudo igual
  const acha=so=>{livres.clear();for(const m of movs)if(!ids.has(m.id)&&(m.conta===conta)===so)livres.set(k(m),(livres.get(k(m))||0)+1);return B.filter(m=>{if(tem.has(m.id)||!(livres.get(k(m))>0))return false;livres.set(k(m),livres.get(k(m))-1);return true})};
  let rep=acha(true),deOutra='';if(!rep.length&&!tem.size){const o=acha(false);if(o.length>=3&&o.length>=B.length*.8){rep=o;deOutra=movs.find(m=>m.conta!==conta&&k(m)===k(o[0]))?.conta||''}}
  const pula=new Set(g.repete?[]:rep.map(m=>m.id)),novas=B.filter(m=>!pula.has(m.id)),
    r=concilia({movs:novas,conta,tipo,anotado:anotados(dados,ini,fim,{tipo,cartao:conta}),compras:comprasDe(dados,ini,fim),regras:cfg.regras,regrasE:cfg.regrasE,liga:cfg.liga,jaTem:tem});
  const s=e=>B.filter(m=>m.sentido===e&&interna(m,tipo)!=='pagou').reduce((t,m)=>t+m.valor,0),entra=s('entrada'),sai=s('saida'),x={id:'x'+mexe([conta,tipo,ini,fim,B.length,entra,sai].join('|')),t:'extrato',tipo,conta,nome:g.nome||conta,ini,fim,n:B.length,entra,sai};
  for(const c of['fim4','saldoIni','saldoFim','total','vence'])if(g[c]!==null&&g[c]!==undefined&&g[c]!=='')x[c]=g[c];
  x.bate=prova(x);
  // um período que cabe inteiro dentro do novo sai da lista: as linhas dele continuam
  const dentro=(dados.extratos||[]).filter(y=>y.id!==x.id&&y.conta===conta&&linhas(dados,y).every(m=>ids.has(m.id))&&linhas(dados,y).length);
  return{x,movs:r.movs,...quantas(r.movs),repetidas:rep.length,deOutra,mesmo:(dados.extratos||[]).some(y=>y.id===x.id)&&tem.size===B.length,dentro}}
const comprasDe=(dados,ini,fim)=>(dados.lanc||[]).filter(l=>!l.apagado&&l.valor>0&&l.tipo!=='entrada'&&l.cat!=='fora'&&l.data&&l.data>=soma(ini,-60)&&l.data<=fim).map(l=>deLanc(l,dados.cfg||{}));
// a soma do arquivo: leva do saldo inicial ao final, ou dá o total da fatura. null: o arquivo não trouxe os números
const prova=x=>x.tipo==='cartao'?x.total===undefined?null:x.sai-x.entra===x.total:x.saldoIni===undefined||x.saldoFim===undefined?null:x.saldoIni+x.entra-x.sai===x.saldoFim;
// guarda o extrato e as linhas. O que combinou já produz efeito: conta paga, renda que entrou, dinheiro que foi para a poupança
function grava(dados,lido){const M=mesa(dados),x=M.poe({...lido.x});
  for(const m of lido.movs){
    if(m.estado==='ja'){const v=M.le(m.id);if(x.tipo==='cartao'&&v&&v.ex!==x.id)M.poe({...v,ex:x.id});continue}
    const n={...m,ex:x.id};
    if(n.estado==='combinado')une(M,n,n.liga);
    else{if(n.estado==='interna'&&n.motivo==='guardar'&&!n.liga.length)n.criou=novo(M,n,{cat:'guardar',desc:'Guardado'}).id;M.poe(enxuga(n))}}
  for(const y of lido.dentro){if(y.depois)x.depois=[...new Set([...(x.depois||[]),...y.depois])];M.poe({...y,apagado:true})}
  return{lista:M.lista()}}
// as linhas de um extrato: no banco, as da conta naquele período; na fatura, as que vieram com ela
const linhas=(dados,x)=>(dados.movs||[]).filter(m=>x.tipo==='cartao'?m.ex===x.id:m.conta===x.conta&&m.data>=x.ini&&m.data<=x.fim).sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:(a.o||0)-(b.o||0));

/* ---------- como está agora ---------- */
// o par continua de pé? Lançamento apagado ou com outro valor reabre só aquela linha, neste aparelho e no outro
function firme(m,I){if(m.estado==='interna')return true;const vale=m.aceito??m.valor,vivo=id=>{const l=I.get(id);return l&&!l.apagado?l:null};
  if(m.criou&&!vivo(m.criou))return false;if(m.estado==='estorno')return true;
  const v=(m.liga||[]).map(id=>{if(id.startsWith('renda:'))return vivo(m.criou)?.valor;if(!id.includes('@'))return vivo(id)?.valor;const[c,mes]=id.split('@'),x=vivo(c);return x?(x.pagos||{})[mes]?.valor:undefined});
  return v.length>0&&v.every(y=>y!==undefined)&&v.reduce((s,y)=>s+y,0)===vale}
// todas as linhas com o estado de agora, e as perguntas refeitas com o que está anotado neste momento
function quadro(dados){const I=new Map();for(const k of['lanc','contas','dividas'])for(const x of dados[k]||[])I.set(x.id,x);const cfg=dados.cfg||{},X=dados.extratos||[];
  const movs=(dados.movs||[]).map(m=>({liga:[],opcoes:[],...m})),soltas=[];
  for(const m of movs)if(m.estado!=='aberta'&&!firme(m,I)){const id=m.liga[0],a=id&&!m.criou&&m.liga.length===1?quem(dados,id):m.criou&&I.get(m.criou)&&!I.get(m.criou).apagado?quem(dados,m.criou):null;m.reaberta=1;
    if(a&&a.valor>0&&(!id.includes('@')||a.pago||id.startsWith('renda:'))){m.estado='pergunta';m.motivo='valor';m.opcoes=[a.id];m.dif=m.valor-a.valor}else m.estado='aberta'}
  const firmes=movs.filter(m=>m.estado!=='aberta').map(m=>m.estado==='pergunta'?{liga:m.opcoes}:m.criou?{liga:[...m.liga,m.criou]}:m),por=new Map();
  for(const m of movs)if(m.estado==='aberta'){if(!por.has(m.conta))por.set(m.conta,[]);por.get(m.conta).push(m)}
  for(const[conta,l]of por){const ds=l.map(m=>m.data).sort(),ini=ds[0],fim=ds[ds.length-1],tipo=(X.find(x=>x.conta===conta)||{}).tipo||'banco';
    const r=concilia({movs:l,conta,tipo,anotado:anotados(dados,ini,fim,{tipo,cartao:conta,movs:firmes}),compras:comprasDe(dados,ini,fim),regras:cfg.regras,regrasE:cfg.regrasE,liga:cfg.liga});
    r.movs.forEach((n,i)=>{
      // depois de guardado o extrato, nada combina sozinho: o par novo aparece como pergunta
      if(n.estado==='combinado'){n.estado='pergunta';n.motivo='este';n.opcoes=n.liga;n.liga=[]}else if(n.estado==='interna'){n.estado='nova';n.cat=n.motivo==='guardar'?'guardar':'fora'}
      Object.assign(l[i],n)})}
  return{movs,pendentes:movs.filter(espera).length,porId:new Map(movs.map(m=>[m.id,m]))}}
const espera=m=>m.estado==='pergunta'||m.estado==='nova';
// um extrato com as suas linhas. Fecha quando a soma bate e nenhuma linha espera resposta
function folha(dados,x,Q=quadro(dados)){const l=linhas({movs:Q.movs},x),q=quantas(l),pendentes=l.filter(espera).length;
  return{x,linhas:l,...q,estornos:l.filter(m=>m.estado==='estorno').length,pendentes,bate:prova(x),fechado:prova(x)===true&&!pendentes}}
// anotado no débito ou no Pix (ou naquele cartão), dentro do período, que nenhuma linha explica
function naoApareceu(dados,x,Q=quadro(dados)){const cfg=dados.cfg||{},usa=new Set(Q.movs.flatMap(m=>m.estado==='estorno'||m.motivo==='estorno'?[]:[...m.liga,...m.opcoes,m.criou||''])),antes=new Set((dados.extratos||[]).filter(y=>y.conta===x.conta&&y.id!==x.id&&y.fim<=x.fim).flatMap(y=>y.depois||[])),depois=new Set(x.depois||[]);
  return(dados.lanc||[]).filter(l=>!l.apagado&&!l.conta&&l.valor>0&&l.cat!=='fora'&&l.data&&!usa.has(l.id)&&!depois.has(l.id)&&l.data<=x.fim&&(l.data>=x.ini||antes.has(l.id))&&(x.tipo==='cartao'?l.forma===x.conta&&!l.parc:l.tipo!=='entrada'&&['debito','pix'].includes(tipoForma(cfg,l.forma)))).sort((a,b)=>a.data<b.data?-1:1)}
// uma conta ou um cartão por vez: até que dia está conferido, o que espera resposta e se falta um período no meio
function situacao(dados,Q=quadro(dados)){const G=new Map();for(const x of dados.extratos||[]){if(!G.has(x.conta))G.set(x.conta,[]);G.get(x.conta).push(x)}
  return[...G.entries()].map(([conta,l])=>{const f=l.sort((a,b)=>a.fim<b.fim?-1:a.fim>b.fim?1:0).map(x=>folha(dados,x,Q)),ult=f[f.length-1].x;let ate='',falta=null,ant=null;
    for(const y of f){if(ant&&!falta&&y.x.tipo!=='cartao'&&dias(ant.fim,y.x.ini)>1&&!(ant.saldoFim!==undefined&&ant.saldoFim===y.x.saldoIni))falta=[soma(ant.fim,1),soma(y.x.ini,-1)];ant=y.x}
    for(const y of f){if(!y.fechado)break;ate=y.x.vence||y.x.fim}
    return{conta,nome:ult.nome,tipo:ult.tipo,fim4:ult.fim4||'',ate,pendentes:new Set(f.flatMap(y=>y.linhas.filter(espera).map(m=>m.id))).size,falta,folhas:f.reverse()}}).sort((a,b)=>a.nome.localeCompare(b.nome))}
// o que fazer com o anotado que não apareceu: trocar a forma de pagamento ou esperar o próximo extrato
function falta(dados,x,l,r){const M=mesa(dados);if(r.forma)M.poe({...l,forma:r.forma});if(r.depois)M.poe({...x,depois:[...new Set([...(x.depois||[]),l.id])]});return{lista:M.lista()}}
// tira o extrato. leva: saem também os lançamentos e os carimbos que ele criou. Linha que está em outro extrato da mesma conta fica
function apaga(dados,x,leva){const M=mesa(dados),outros=(dados.extratos||[]).filter(y=>y.id!==x.id&&y.conta===x.conta),fica=m=>x.tipo!=='cartao'&&outros.some(y=>m.data>=y.ini&&m.data<=y.fim);
  for(const m of linhas(dados,x)){if(fica(m))continue;if(leva)solta(dados,m,M);M.poe({...M.le(m.id),apagado:true})}M.poe({...x,apagado:true});return{lista:M.lista()}}
// dois valores com os mesmos algarismos em outra ordem: quase sempre é troca na hora de digitar
const trocou=(a,b)=>a!==b&&[...String(a)].sort().join('')===[...String(b)].sort().join('');
// contas em aberto perto do dia da linha: para quando um pagamento só cobre várias
const contasAbertas=(dados,m)=>{const mes=m.data.slice(0,7),usado=new Set((dados.movs||[]).flatMap(x=>x.liga||[]));return[maisMes(mes,-2),maisMes(mes,-1),mes,maisMes(mes,1)].flatMap(x=>contasDoMes(dados,x).filter(c=>!c.pago).map(c=>deConta(c,x))).filter(a=>!usado.has(a.id)&&dias(m.data,a.data)<=25).sort((a,b)=>(a.valor!==m.valor)-(b.valor!==m.valor)||Math.abs(dias(a.data,m.data))-Math.abs(dias(b.data,m.data)))};

/* ---------- o treino ---------- */
// a Família Moreira, inventada, de 5 a 20 do mês pedido. A aula, o botão do exemplo e os testes usam as mesmas linhas
function treino(mes='2027-01'){const[,m]=mes.split('-'),d=n=>`${String(n).padStart(2,'0')}/${m}`;
  const linhas=['Banco Jequitibá, extrato de conta corrente',`Período de ${d(5)}/${mes.slice(0,4)} a ${d(20)}/${mes.slice(0,4)}`,'Saldo anterior 842,10',...[[5,'SALARIO ANA','4.200,00 C'],[5,'PIX ENVIADO IMOBILIARIA CEDRO','1.450,00 D'],[7,'DEB AUT EMPRESTIMO','374,03 D'],[8,'PIX TRANSPORTE ESCOLAR','260,00 D'],[9,'COMPRA DEBITO MERCADO DO BAIRRO','187,40 D'],[10,'PIX RECEBIDO DAVI MOREIRA','2.350,00 C'],[10,'PAGTO INTERNET','104,90 D'],[12,'PAGAMENTO FATURA CARTAO IPE','1.123,70 D'],[13,'PIX PADARIA SOL NASCENTE','23,50 D'],[14,'PIX PADARIA SOL NASCENTE','23,50 D'],[15,'PAGTO AGUA','94,10 D'],[15,'TRANSF POUPANCA MESMA TITULARIDADE','200,00 D'],[16,'SAQUE','150,00 D'],[18,'TARIFA PACOTE SERVICOS','32,90 D'],[19,'COMPRA DEBITO FARMACIA DA VILA','64,80 D'],[20,'ESTORNO MERCADO DO BAIRRO','21,50 C']].map(([n,t,v])=>`${d(n)} ${t} ${v}`),'Saldo final 3.324,77'];
  const a=(id,desc,valor,dia,forma,cat)=>({id,t:'lanc',tipo:'gasto',data:`${mes}-${String(dia).padStart(2,'0')}`,valor,desc,cat,forma,pessoa:'',origem:'mao'});
  // a fatura do mesmo mês: oito compras, R$ 795,70. O pagamento da anterior aparece nela e não é gasto
  const fatura=['Fatura do Cartão Ipê',`Vencimento ${C.dataBr(C.noMes(maisMes(mes,1),5),1)}`,'Total desta fatura R$ 795,70','Lançamentos',...[[5,'PAGAMENTO RECEBIDO','-1.123,70'],[6,'SUPERMERCADO BOM DIA','212,45'],[8,'POSTO DA SERRA','150,00'],[9,'SOFA FILMES ASSINATURA','27,90'],[11,'GELADEIRA CASA CLARA 03/10','189,90'],[12,'RESTAURANTE QUINTAL','68,30'],[15,'DROGARIA SAO BENTO','41,25'],[17,'PAPELARIA CADERNO AZUL','57,40'],[19,'PET SHOP PATINHAS','48,50']].map(([n,t,v])=>`${d(n)} ${t} ${v}`)];
  return{banco:'Banco Jequitibá',linhas,fatura,anotadoNoCartao:[a('treino5','Supermercado Bom Dia',21245,6,'ipe','mercado'),{...a('treino6','Geladeira',18990,11,'ipe','casa'),parc:{n:3,de:10}},a('treino7','Restaurante',6830,13,'ipe','comer')],anotado:[a('treino1','Mercado do Bairro',18740,9,'debito','mercado'),a('treino2','Padaria',2350,13,'pix','comer'),a('treino3','Farmácia',6840,19,'debito','saude'),a('treino4','Feira da praça',6200,16,'debito','mercado')]}}

raiz.CONCILIA={concilia,prepara,interna,pontos,anotados,quem,chega,grava,responde,solta,quadro,folha,linhas,espera,naoApareceu,falta,situacao,apaga,prova,trocou,contasAbertas,semOperacao,contaId,tipoForma,treino};
if(typeof module==='object')module.exports=raiz.CONCILIA;
})(typeof window==='object'?window:globalThis);
