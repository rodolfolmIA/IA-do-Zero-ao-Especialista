// CONTAS: o motor do Orçamento da Família. Só faz conta: não mexe na tela, não guarda nada e não usa a internet.
// O aplicativo, a ferramenta "Plano para sair das dívidas" do curso e os testes (kit/orcamento.teste.js) usam este mesmo arquivo.
// Dinheiro é sempre número inteiro em centavos. Data é sempre texto "AAAA-MM-DD", e mês é "AAAA-MM".
(raiz=>{
'use strict';
const p2=n=>String(n).padStart(2,'0');

/* ---------- dinheiro ---------- */
// lê "R$ 1.234,56", "45,9", "1234.56", "-12,00", "12,00-", "12,00 D" e "(12,00)". Devolve centavos, ou null se não houver número
function centavos(v){
  if(typeof v==='number')return Number.isFinite(v)?Math.round(v*100):null;
  let s=String(v??'').replace(/[\u00a0\u202f]/g,' ').trim();if(!/\d/.test(s))return null;
  const limpo=s.replace(/R\$\s*/i,''),neg=/^\(.*\)$/.test(limpo)||/^[-\u2212\u2013]/.test(limpo)||/[-\u2212\u2013]\s*$/.test(limpo)||/\d\s*D$/i.test(limpo);
  s=limpo.replace(/[^\d.,]/g,'').replace(/^[.,]+|[.,]+$/g,'');
  const ult=Math.max(s.lastIndexOf(','),s.lastIndexOf('.'));let int=s,dec='';
  if(ult>=0){const sep=s[ult],dep=s.slice(ult+1),varias=s.split(sep).length>2;
    // ponto com três casas é milhar. vírgula é sempre decimal, a não ser que apareça mais de uma vez
    if(!varias&&(sep===','||dep.length!==3)){int=s.slice(0,ult);dec=dep}}
  int=int.replace(/\D/g,'')||'0';const c=Math.round(Number(int+'.'+(dec||'0'))*100);
  return neg?-c:c}
const reais=(c,sem)=>{const n=Math.abs(Math.round(c||0)),i=String(Math.floor(n/100)).replace(/\B(?=(\d{3})+$)/g,'.');
  return(c<0&&n?'-':'')+(sem?'':'R$\u00a0')+i+','+p2(n%100)};
// sem os centavos, para título e gráfico
const redondo=c=>(c<0&&Math.round(Math.abs(c)/100)?'-':'')+'R$\u00a0'+String(Math.round(Math.abs(c||0)/100)).replace(/\B(?=(\d{3})+$)/g,'.');

/* ---------- datas ---------- */
const D=s=>{const[a,m,d]=s.split('-').map(Number);return Date.UTC(a,m-1,d)},S=t=>new Date(t).toISOString().slice(0,10);
const hoje=(d=new Date())=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const soma=(s,n)=>S(D(s)+n*864e5),dias=(a,b)=>Math.round((D(b)-D(a))/864e5),semana=s=>new Date(D(s)).getUTCDay();
const existe=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')&&S(D(s))===s;
const ultimo=m=>{const[a,x]=m.split('-').map(Number);return new Date(Date.UTC(a,x,0)).getUTCDate()};
// dia 31 em mês de 30 vira dia 30
const noMes=(m,dia)=>`${m}-${p2(Math.min(Math.max(1,dia),ultimo(m)))}`;
const maisMes=(m,n)=>{let[a,x]=m.split('-').map(Number);x+=n-1;return`${a+Math.floor(x/12)}-${p2((x%12+12)%12+1)}`};
const entreMeses=(a,b)=>{const[x,y]=a.split('-').map(Number),[z,w]=b.split('-').map(Number);return(z-x)*12+w-y};
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const SEMANA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const nomeMes=(m,curto)=>{const[a,x]=m.split('-').map(Number);return curto?MESES[x-1].slice(0,3):`${MESES[x-1]} de ${a}`};
const dataBr=(s,ano)=>{const[a,m,d]=s.split('-');return ano?`${d}/${m}/${a}`:`${d}/${m}`};
// domingo de Páscoa (conta de Meeus) e os feriados em que o banco não abre no país inteiro
function pascoa(a){const b=a%19,c=Math.floor(a/100),d=a%100,e=Math.floor(c/4),f=c%4,g=Math.floor((c+8)/25),h=Math.floor((c-g+1)/3),
  i=(19*b+c-e-h+15)%30,k=Math.floor(d/4),l=d%4,m=(32+2*f+2*k-i-l)%7,n=Math.floor((b+11*i+22*m)/451),o=i+m-7*n+114;
  return`${a}-${p2(Math.floor(o/31))}-${p2(o%31+1)}`}
const FIXOS={'01-01':'Ano-Novo','04-21':'Tiradentes','05-01':'Dia do Trabalho','09-07':'Independência','10-12':'Nossa Senhora Aparecida','11-02':'Finados','11-15':'Proclamação da República','11-20':'Consciência Negra','12-25':'Natal'};
function feriado(s){const f=FIXOS[s.slice(5)];if(f)return f;const p=pascoa(+s.slice(0,4)),n=dias(p,s);
  return{'-48':'Carnaval','-47':'Carnaval','-2':'Sexta-feira Santa',60:'Corpus Christi'}[n]||''}
const util=s=>![0,6].includes(semana(s))&&!feriado(s);
const utilAntes=s=>{while(!util(s))s=soma(s,-1);return s};
// "vence hoje", "vence amanhã", "vence em 3 dias", "venceu há 2 dias"
const prazo=(s,h=hoje())=>{const n=dias(h,s);return n===0?'vence hoje':n===1?'vence amanhã':n>1?`vence em ${n} dias`:n===-1?'venceu ontem':`venceu há ${-n} dias`};

/* ---------- texto ---------- */
const chao=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const palavras=t=>chao(t).replace(/[^a-z0-9]+/g,' ').split(' ').filter(p=>p.length>2&&!/^\d+$/.test(p));
// de 0 a 1: quanto dois nomes de compra se parecem ("PADARIA SOL LTDA" e "Padaria Sol")
function parecido(a,b){const x=new Set(palavras(a)),y=new Set(palavras(b));if(!x.size||!y.size)return 0;let n=0;x.forEach(p=>{if(y.has(p))n++});return n/Math.min(x.size,y.size)}
let conta=0;const novoId=()=>Date.now().toString(36)+(conta++%1296).toString(36).padStart(2,'0')+Math.random().toString(36).slice(2,7);

/* ---------- categorias ---------- */
// fora:true não entra em gasto nenhum. palavras: raízes sem acento, da mais específica para a mais geral
const CATS=[
  {id:'mercado',nome:'Mercado',pal:'supermercado mercado mercearia feira acougue hortifruti sacolao quitanda atacad atacarejo peixaria verdur fruta compras do mes'},
  {id:'comer',nome:'Comer fora',pal:'restaurante lanch pizza delivery ifood aplicativo de comida almoco jantar janta cafe padaria bar boteco sorvet hamburg marmita churrascaria salgado doceria confeitaria acai cerveja'},
  {id:'casa',nome:'Casa',pal:'aluguel condominio luz energia agua saneamento esgoto gas internet telefone celular plano do celular iptu diarista faxina reforma moveis movel eletrodomestico geladeira fogao microondas sofa colchao televisao televisor limpeza conserto material de construcao'},
  {id:'transporte',nome:'Transporte',pal:'gasolina combustivel etanol alcool diesel posto onibus metro trem uber 99 taxi corrida estacionamento pedagio oficina mecanico ipva pneu seguro do carro passagem bilhete unico bicicleta'},
  {id:'saude',nome:'Saúde',pal:'farmacia drogaria remedio medicamento medico medica dentista exame consulta plano de saude hospital psicolog fisioterap laboratorio oculos vacina academia'},
  {id:'escola',nome:'Educação',pal:'escola faculdade colegio creche curso material escolar livro livraria uniforme mensalidade apostila papelaria aula'},
  {id:'lazer',nome:'Lazer',pal:'cinema show viagem hotel passeio streaming jogo festa teatro parque clube assinatura musica ingresso praia brinquedo'},
  {id:'pessoal',nome:'Roupas e cuidados',pal:'roupa sapato tenis salao cabelo barbeiro barbearia cosmetic perfume maquiagem manicure calca camisa vestido loja de departamento'},
  {id:'bichos',nome:'Bichos',pal:'racao veterinari pet shop petshop cachorro gato banho e tosa'},
  {id:'presentes',nome:'Presentes e doações',pal:'presente doacao dizimo oferta vaquinha mesada'},
  {id:'juros',nome:'Juros e tarifas',pal:'juros multa iof tarifa anuidade encargo mora rotativo cesta de servicos'},
  {id:'outros',nome:'Outros',pal:''},
  {id:'guardar',nome:'Guardar',pal:'poupanca reserva guardei guardar aplicacao investimento tesouro cdb',plano:true},
  {id:'fora',nome:'Não conta como gasto',pal:'pagamento de fatura pagamento fatura pagamento recebido pagto fatura transferencia entre contas mesma titularidade resgate aplicacao automatica',fora:true}];
CATS.forEach(c=>{c.lista=[]});
// frases de mais de uma palavra ficam inteiras
const FRASES=['compras do mes','aplicativo de comida','plano do celular','material de construcao','seguro do carro','bilhete unico','plano de saude','material escolar','loja de departamento','pet shop','banho e tosa','cesta de servicos','pagamento de fatura','pagamento fatura','pagamento recebido','pagto fatura','transferencia entre contas','mesma titularidade','aplicacao automatica'];
for(const c of CATS){let r=c.pal;for(const f of FRASES)if(r.includes(f)){c.lista.push(f);r=r.replace(f,' ')}c.lista.push(...r.split(/\s+/).filter(Boolean));delete c.pal}
// a que parte do dinheiro cada gasto pertence: necessidade, desejo, futuro ou fora da conta. Outros fica sem parte, e a pessoa escolhe
const PARTE={mercado:'nec',casa:'nec',transporte:'nec',saude:'nec',escola:'nec',bichos:'nec',comer:'des',lazer:'des',pessoal:'des',presentes:'des',juros:'fut',guardar:'fut',fora:'x'};
CATS.forEach(c=>{c.parte=PARTE[c.id]||''});
// de onde vem o dinheiro que entra. re: o que o banco costuma escrever
const RECEITAS=[
  {id:'salario',nome:'Salário',re:/salario|\bfolha\b|provento|ordenado|decimo terceiro|pro.?labore|\btrabalho\b(?! extra)/},
  {id:'extra',nome:'Trabalho extra',re:/trabalho extra|comissao|diaria|freela|servico prestado|hora extra/},
  {id:'beneficio',nome:'Benefício',re:/aposentadoria|pensao|auxilio|\binss\b|beneficio|bolsa familia|seguro desemprego|\bfgts\b/},
  {id:'venda',nome:'Venda',re:/\bvendas?\b|marketplace/},
  {id:'presente',nome:'Presente',re:/presente|\bajuda\b/},
  {id:'rendimento',nome:'Rendimento',re:/rendimento|\brend\b|juros|remuneracao|dividendo/},
  {id:'receita',nome:'Outras receitas',re:null}];
const nomeCat=id=>(CATS.find(c=>c.id===id)||RECEITAS.find(c=>c.id===id)||CATS.find(c=>c.id==='outros')).nome;
const chaveLimpa=k=>chao(k).replace(/[^a-z0-9]+/g,' ').trim();
// procura em um quadro {'padaria sol':'comer'} a chave mais comprida que aparece inteira no nome
function regraDe(desc,quadro){const t=' '+chaveLimpa(desc)+' ';let melhor='',tam=0;for(const k in quadro||{}){const kk=chaveLimpa(k);if(kk&&kk.length>tam&&t.includes(' '+kk+' ')){melhor=quadro[k];tam=kk.length}}return melhor}
// regras: o que a família já ensinou sobre quem paga, no formato {'davi moreira':'extra'}
const receita=(desc,regras)=>{const a=regraDe(desc,regras);if(a==='fora'||RECEITAS.some(r=>r.id===a))return a;const c=chao(desc);return(RECEITAS.find(r=>r.re&&r.re.test(c))||RECEITAS[6]).id};
// "MERCADO DO BAIRRO" vira "Mercado do Bairro": letra maiúscula em tudo cansa a leitura. sempre:1 arruma também o que veio misturado
function bonito(s,sempre){s=s||'';if(!sempre&&(s!==s.toUpperCase()||!/[A-ZÀ-Ú]{3}/.test(s)))return s;return s.toLowerCase().replace(/[^\s\/*-]+/g,(w,i)=>/^(ted|doc|iof|tv|ipva|iptu|darf)$/.test(w)?w.toUpperCase():i&&/^(d[aeo]s?|e|em|com|n[ao])$/.test(w)?w:w.replace(/[a-zà-ú]/,x=>x.toUpperCase()))}
// a linha do banco sem CPF, CNPJ, agência, conta nem número comprido. Sobra o nome de quem recebeu ou pagou
const limpa=d=>String(d||'').replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b|\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g,' ').replace(/\b(?:ag|agencia|agência|cc|c\/c|conta|cpf|cnpj)\b\.?:?\s*[\d*][\d.*\/-]*/gi,' ').replace(/[\d.*-]{5,}/g,' ').replace(/\s+(?:cpf|cnpj|ag|agencia|agência|cc|c\/c|conta)\.?:?\s*$/i,'').replace(/\s{2,}/g,' ').trim();
// regras: o que a família já ensinou, no formato {'padaria sol':'comer'}. Vence o dicionário
function categoria(desc,regras){
  const t=' '+chao(desc).replace(/[^a-z0-9]+/g,' ').trim()+' ';if(t.trim()==='')return'';
  let melhor=regraDe(desc,regras),tam=0;if(melhor)return melhor;
  for(const c of CATS)for(const p of c.lista){
    // raiz curta só vale como palavra inteira ("bar" não é "barbeiro"); raiz comprida aceita o fim da palavra ("lanch" pega "lanchonete")
    if(p.length>tam&&(p.length<5||p.includes(' ')?t.includes(' '+p+' ')||t.includes(' '+p+'s '):t.includes(' '+p)))melhor=c.id,tam=p.length}
  return melhor}
// o pedaço do nome que vale guardar como regra: até três palavras, sem número de loja nem sigla solta
const chaveRegra=desc=>palavras(desc).filter(p=>!/^(ltda|eireli|comercio|compra|cartao|debito|credito|pag|pagamento|pix|enviado|recebido|loja|final|parcela|bra|com|para)$/.test(p)).slice(0,3).join(' ');

/* ---------- o mês ---------- */
// dados: {cfg:{entradas,guardar,guardarVem,extra,limites,formas},lanc:[],contas:[],dividas:[]}
// conta: {id,nome,valor,dia,repete:'mensal'|'unica',data,ate,tipo:'fixa'|'fatura',forma,pagos:{'AAAA-MM':{data,valor}}}
const cartaoSomado=(c,cfg)=>c.tipo==='fatura'&&((cfg?.formas||[]).find(f=>f.id===c.forma)||{}).detalha!==false;
function contasDoMes(dados,mes){
  const saida=[];
  for(const c of dados.contas||[]){
    if(c.apagado)continue;let data;
    if(c.repete==='unica'){if(!c.data||c.data.slice(0,7)!==mes)continue;data=c.data}
    else{if(c.desde&&mes<c.desde||c.ate&&mes>c.ate)continue;data=noMes(mes,c.dia||1)}
    const pg=(c.pagos||{})[mes],v=(c.valores||{})[mes];
    saida.push({id:c.id,nome:c.nome,data,valor:pg?pg.valor:v??c.valor??0,previsto:v??c.valor??0,pago:pg||null,tipo:c.tipo||'fixa',cat:c.cat||'casa',forma:c.forma||'',essencial:!!c.essencial,repete:c.repete||'mensal',
      // fatura de cartão com as compras anotadas não soma de novo: ela é a soma do que já foi contado
      naoSoma:cartaoSomado(c,dados.cfg)})}
  for(const d of dados.dividas||[]){
    if(d.apagado||d.quitada&&d.quitada<=mes&&!(d.pagos||{})[mes]||!d.parcela)continue;if(d.desde&&mes<d.desde)continue;
    if(d.restam&&d.desdeRestam&&entreMeses(d.desdeRestam,mes)>=d.restam)continue;
    const pg=(d.pagos||{})[mes];
    // a última parcela é o que falta mais o juro do mês. Sem o juro, sobraria um resto de centavos, e a dívida nunca acabaria
    const fim=d.saldo?d.saldo+Math.round(d.saldo*(+d.juros||0)/100):d.parcela;
    saida.push({id:d.id,nome:d.nome,data:noMes(mes,d.dia||10),valor:pg?pg.valor:Math.min(d.parcela,fim),previsto:d.parcela,pago:pg||null,tipo:'divida',cat:'juros',forma:'',essencial:!!d.essencial,repete:'mensal',
      // parcela descontada do salário: o líquido já chega sem ela. Somar de novo tiraria o mesmo dinheiro duas vezes
      naoSoma:!!d.folha,folha:!!d.folha})}
  return saida.sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:a.nome.localeCompare(b.nome))}

// marca a conta do mês como paga. Na dívida, desce do saldo o que sobrou depois dos juros, uma vez só por mês
function carimba(x,mes,p){const n={...x,pagos:{...x.pagos,[mes]:{...p}}};if(x.t==='divida'&&!(x.pagos||{})[mes]){const j=Math.round(x.saldo*(+x.juros||0)/100),q=n.pagos[mes];q.baixa=Math.min(x.saldo,Math.max(0,p.valor-j));n.saldo=x.saldo-q.baixa;if(n.saldo<=0)n.quitada=mes}return n}
// tira o carimbo e devolve ao saldo da dívida o que tinha descido
function descarimba(x,mes){const q=(x.pagos||{})[mes];if(!q)return x;const pagos={...x.pagos};delete pagos[mes];const n={...x,pagos};if(x.t==='divida'){n.saldo=x.saldo+(q.baixa||0);if(n.quitada===mes)delete n.quitada}return n}

const conta1=l=>!l.apagado&&!l.conta&&l.cat!=='fora';
function resumo(dados,mes,h=hoje()){
  const cfg=dados.cfg||{},lanc=(dados.lanc||[]).filter(l=>!l.apagado&&l.data&&l.data.slice(0,7)===mes);
  const planejado=(cfg.entradas||[]).reduce((s,e)=>s+(e.valor||0),0),recebido=lanc.filter(l=>l.tipo==='entrada'&&l.cat!=='fora').reduce((s,l)=>s+l.valor,0);
  // com contracheque, vale a renda que chegou de verdade no lugar da prevista. 13º e bônus somam por fora
  const cheio=id=>lanc.reduce((m,l)=>l.tipo==='entrada'&&l.renda===id&&l.inteira?Math.max(m,l.valor+(l.adiant||0)):m,0),certo=(cfg.entradas||[]).reduce((s,e)=>s+(cheio(e.id)||e.valor||0),0)+lanc.reduce((s,l)=>s+(l.tipo==='entrada'&&l.extra&&l.cat!=='fora'?l.valor:0),0);
  const entra=Math.max(certo,recebido),contas=contasDoMes(dados,mes),vale=contas.filter(c=>!c.naoSoma);
  const fixas=vale.filter(c=>c.tipo!=='divida').reduce((s,c)=>s+c.valor,0),parcelas=vale.filter(c=>c.tipo==='divida').reduce((s,c)=>s+c.valor,0);
  const devendo=(dados.dividas||[]).some(d=>!d.apagado&&!d.quitada),extra=devendo?cfg.extra||0:0;
  const gastos=lanc.filter(l=>l.tipo!=='entrada'&&conta1(l)),guardado=gastos.filter(l=>l.cat==='guardar').reduce((s,l)=>s+l.valor,0);
  // guardarVem: a parcela da última dívida, que passa para Guardar a partir do mês combinado
  const vem=cfg.guardarVem,guardar=Math.max((cfg.guardar||0)+(vem&&!devendo&&mes>=vem.desde?vem.valor:0),guardado),cats={};let gasto=0;
  for(const l of gastos){if(l.cat==='guardar')continue;const k=CATS.some(c=>c.id===l.cat)?l.cat:'outros';cats[k]=(cats[k]||0)+l.valor;gasto+=l.valor}
  const receitas={};for(const l of lanc)if(l.tipo==='entrada'&&l.cat!=='fora'){const k=RECEITAS.some(c=>c.id===l.cat)?l.cat:'receita';receitas[k]=(receitas[k]||0)+l.valor}
  const paraGastar=entra-fixas-parcelas-extra-guardar,livre=paraGastar-gasto,atual=h.slice(0,7);
  const resta=mes===atual?ultimo(mes)-+h.slice(8)+1:mes>atual?ultimo(mes):0;
  const limites=cfg.limites||{},env=CATS.filter(c=>!c.fora&&!c.plano&&(limites[c.id]>0||cats[c.id])).map(c=>({id:c.id,nome:c.nome,limite:limites[c.id]||0,gasto:cats[c.id]||0,resta:(limites[c.id]||0)-(cats[c.id]||0)}));
  const somaLimites=Object.keys(limites).reduce((s,k)=>s+(limites[k]||0),0);
  return{mes,planejado,recebido,entra,fixas,parcelas,extra,guardar,guardado,paraGastar,gasto,livre,resta,porDia:livre>0&&resta?Math.floor(livre/resta):0,cats,receitas,envelopes:env,somaLimites,semEnvelope:paraGastar-somaLimites,contas,
    abertas:contas.filter(c=>!c.pago&&!c.folha),falta:contas.filter(c=>!c.pago&&!c.folha).reduce((s,c)=>s+c.valor,0)}}
// contas em aberto que venceram ou vencem nos próximos n dias, olhando também o mês seguinte
function proximas(dados,h=hoje(),n=7){const m=h.slice(0,7),fim=soma(h,n);
  return[maisMes(m,-1),m,maisMes(m,1)].flatMap(x=>contasDoMes(dados,x)).filter(c=>!c.pago&&!c.folha&&c.data<=fim&&c.data>=soma(h,-20)).sort((a,b)=>a.data<b.data?-1:1)}
// média dos últimos meses fechados que têm algum gasto: base honesta para o tamanho de cada envelope
function media(dados,mes,n=3){const s={},tem=[];
  for(let i=1;i<=n;i++){const r=resumo(dados,maisMes(mes,-i));if(!r.gasto)continue;tem.push(r.mes);for(const k in r.cats)s[k]=(s[k]||0)+r.cats[k]}
  for(const k in s)s[k]=Math.round(s[k]/tem.length);return{meses:tem.length,cats:s}}

/* ---------- compras parceladas ---------- */
// a mesma compra em meses diferentes tem o mesmo nome, o mesmo valor, o mesmo total de parcelas e começou no mesmo mês
const chaveParc=l=>`${palavras(l.desc).slice(0,3).join(' ')}|${l.parc.de}|${l.valor}`;
// devolve a última parcela anotada de cada compra. Duas compras iguais continuam sendo duas
function grupos(lanc){const G=[];
  for(const l of lanc.filter(x=>!x.apagado&&x.parc&&x.tipo!=='entrada').sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:a.parc.n-b.parc.n)){
    const k=chaveParc(l),ini=entreMeses('2000-01',l.data.slice(0,7))-l.parc.n,g=l.parc.g||'';
    let x=G.find(y=>y.k===k&&!y.ns.has(l.parc.n)&&(g&&y.ids.has(g)||(!g||!y.temG)&&Math.abs(y.ini-ini)<=1));
    if(!x)G.push(x={k,ini,ns:new Set(),ids:new Set(),temG:false,fim:l});
    x.ns.add(l.parc.n);x.ids.add(l.id);if(g){x.ids.add(g);x.temG=true}if(l.parc.n>x.fim.parc.n)x.fim=l}
  return G.map(x=>x.fim)}
// as parcelas que já deviam estar anotadas até o mês pedido (uma compra em 10 vezes não precisa ser digitada 10 vezes)
function parcelasFaltando(lanc,mes){const s=[];
  for(const l of grupos(lanc)){const m0=l.data.slice(0,7);for(let i=1;i<=l.parc.de-l.parc.n;i++){const m=maisMes(m0,i);if(m>mes)break;
    // o id nasce da compra e do número da parcela: dois celulares que anotam a mesma parcela criam o mesmo registro, e não dois
    const g=l.parc.g||l.id,x={...l,id:`${g}.${l.parc.n+i}`,data:noMes(m,+l.data.slice(8)),parc:{...l.parc,g,n:l.parc.n+i},origem:'parcela'};delete x.conta;delete x.ref;delete x.foto;s.push(x)}}
  return s}
// quanto dos próximos meses já está comprometido: contas fixas, parcelas de dívida e compras parceladas
function futuro(dados,mes,n=6){const g=grupos(dados.lanc||[]),s=[];
  for(let i=0;i<n;i++){const m=maisMes(mes,i),c=contasDoMes(dados,m).filter(x=>!x.naoSoma);let parc=0,itens=[];
    for(const l of g){const d=entreMeses(l.data.slice(0,7),m);if(d>=(i?1:0)&&l.parc.n+d<=l.parc.de&&(d>0||m===mes)){parc+=l.valor;itens.push({desc:l.desc,valor:l.valor,n:l.parc.n+d,de:l.parc.de})}}
    s.push({mes:m,contas:c.filter(x=>x.tipo!=='divida').reduce((a,x)=>a+x.valor,0),dividas:c.filter(x=>x.tipo==='divida').reduce((a,x)=>a+x.valor,0),parceladas:parc,itens})}
  s.forEach(x=>{x.total=x.contas+x.dividas+x.parceladas});return s}

/* ---------- repetidos e contas pagas ---------- */
// devolve {com, igual}: igual é certeza; sem igual é só suspeita, e quem decide é a pessoa
function repetido(novo,lista){let achou=null,nota=-1;
  for(const l of lista){if(l.apagado||l.id===novo.id||(l.tipo==='entrada')!==(novo.tipo==='entrada'))continue;
    if(novo.ref&&l.ref===novo.ref)return{com:l,igual:true};
    if(l.valor!==novo.valor)continue;
    if(novo.parc&&l.parc){if(novo.parc.n===l.parc.n&&novo.parc.de===l.parc.de&&(parecido(l.desc,novo.desc)>=.5)&&Math.abs(entreMeses(l.data.slice(0,7),novo.data.slice(0,7)))<=1)return{com:l,igual:true};continue}
    if(!!novo.parc!==!!l.parc)continue;
    const d=Math.abs(dias(l.data,novo.data)),s=parecido(l.desc,novo.desc);if(d>3)continue;
    // mesmo dia, mesmo valor e mesma origem podem ser duas compras iguais (dois cafés): vira suspeita, e não certeza
    const forte=s>=.5&&l.origem!==novo.origem,n=(forte?4:0)+(s>=.5?2:0)+(d===0?1:0);if(n>nota)nota=n,achou={com:l,igual:forte}}
  return achou}
// o lançamento do extrato é o pagamento de uma conta que já está na agenda?
function contaPaga(novo,dados){if(novo.tipo==='entrada')return null;const m=novo.data.slice(0,7);let melhor=null,nota=0;
  for(const c of[m,maisMes(m,1),maisMes(m,-1)].flatMap(x=>contasDoMes(dados,x).map(c=>({...c,mes:x})))){
    if(c.pago&&c.pago.valor!==novo.valor)continue;const d=Math.abs(dias(c.data,novo.data));if(d>12)continue;
    const s=parecido(c.nome,novo.desc),igual=c.valor===novo.valor,perto=c.valor&&Math.abs(c.valor-novo.valor)<=c.valor*.35;
    const n=(s>=.5?3:0)+(igual?2.5:perto?1:0)+(d<=3?.5:0);if(n>=3&&n>nota)nota=n,melhor=c}
  return melhor}

/* ---------- dívidas ---------- */
// divida: {id,nome,saldo,juros (% ao mês),parcela,essencial,atrasada}. ordem: quem recebe o dinheiro extra primeiro
const ORDENS={
  avalanche:{nome:'Maior juro primeiro',apelido:'avalanche',f:(a,b)=>b.juros-a.juros||a.saldo-b.saldo},
  bola:{nome:'Menor dívida primeiro',apelido:'bola de neve',f:(a,b)=>a.saldo-b.saldo||b.juros-a.juros},
  alivio:{nome:'Alívio no mês primeiro',apelido:'alívio',f:(a,b)=>a.saldo/(a.parcela||1)-b.saldo/(b.parcela||1)||b.juros-a.juros}};
// junta:false é o caminho de quem só paga a parcela e gasta a folga quando uma dívida acaba. fila:['a','b'] troca a ordem pronta por uma feita à mão
// linhas traz cada mês aberto por dívida: o laboratório e a planilha do curso conferem com ela
function plano(dividas,{extra=0,ordem='avalanche',junta=true,max=600,fila:mao}={}){
  const v=dividas.filter(d=>d.saldo>0).map(d=>({id:d.id,nome:d.nome,s:d.saldo,j:Math.max(0,+d.juros||0)/100,p:Math.max(0,d.parcela||0)}));
  const pronta=dividas.filter(d=>d.saldo>0).slice().sort(ORDENS[ordem].f).map(d=>d.id),por=Object.fromEntries(v.map(d=>[d.id,d]));
  const fila=mao?[...mao.filter(i=>por[i]),...pronta.filter(i=>!mao.includes(i))]:pronta,linhas=[];
  const fixo=v.reduce((s,d)=>s+d.p,0),fim={},serie=[v.reduce((s,d)=>s+d.s,0)],passos=[];let juros=0,pago=0,m=0;
  while(v.some(d=>d.s>0)&&m<max){m++;const li={mes:m,juros:{},pago:{},saldo:{}};
    for(const d of v)if(d.s>0){const j=Math.round(d.s*d.j);d.s+=j;juros+=j;li.juros[d.id]=j}
    let sobra=extra,base=0;
    for(const d of v)if(d.s>0){const x=Math.min(d.p,d.s);d.s-=x;pago+=x;base+=x;li.pago[d.id]=x}
    // a parcela da dívida que acabou continua saindo do bolso, agora para a próxima da fila
    if(junta)sobra+=fixo-base;
    for(const id of fila){if(sobra<=0)break;const d=por[id];if(d.s<=0)continue;const x=Math.min(sobra,d.s);d.s-=x;pago+=x;sobra-=x;li.pago[id]+=x}
    for(const d of v)li.saldo[d.id]=d.s;linhas.push(li);
    for(const d of v)if(d.s<=0&&!fim[d.id]){fim[d.id]=m;passos.push({mes:m,id:d.id,nome:d.nome})}
    serie.push(v.reduce((s,d)=>s+d.s,0));
    // não anda mais: o que entra não paga nem os juros
    if(serie.length>25&&serie[serie.length-1]>=serie[serie.length-25]&&serie[serie.length-1]>=serie[0])break}
  const fechou=v.every(d=>d.s<=0);
  return{ordem:mao?'mao':ordem,fila,meses:fechou?m:Infinity,juros,pago,fim,passos,serie,linhas,fechou,presas:v.filter(d=>d.s>0).map(d=>d.id)}}
function comparar(dividas,extra=0){const r={minimo:plano(dividas,{extra:0,junta:false})};for(const o in ORDENS)r[o]=plano(dividas,{extra,ordem:o});
  const ok=Object.keys(ORDENS).filter(o=>r[o].fechou),menor=(f)=>ok.slice().sort((a,b)=>f(r[a])-f(r[b]))[0]||null;
  return{...r,maisBarato:menor(x=>x.juros),primeiraVitoria:menor(x=>x.passos[0]?.mes??999)}}
// dívida em que a parcela não paga nem os juros do mês: sem negociar, ela não acaba nunca
const naoAnda=d=>d.saldo>0&&Math.round(d.saldo*(+d.juros||0)/100)>=(d.parcela||0);
// se o dinheiro do mês não cobre todas as parcelas, a ordem de quem não pode atrasar
function aperto(dividas,cabe){const soma1=dividas.reduce((s,d)=>s+(d.parcela||0),0);if(cabe>=soma1)return{falta:0,manter:dividas.map(d=>d.id),negociar:[]};
  const f=dividas.slice().sort((a,b)=>(b.essencial?1:0)-(a.essencial?1:0)||b.juros-a.juros);let x=cabe;const manter=[],negociar=[];
  for(const d of f)if((d.parcela||0)<=x){x-=d.parcela||0;manter.push(d.id)}else negociar.push(d.id);return{falta:soma1-cabe,manter,negociar}}

/* ---------- matemática das parcelas ---------- */
const parcelaDe=(valor,juros,n)=>{const i=juros/100;return Math.round(i?valor*i/(1-Math.pow(1+i,-n)):valor/n)};
const trazHoje=(parcela,juros,n)=>{const i=juros/100;return Math.round(i?parcela*(1-Math.pow(1+i,-n))/i:parcela*n)};
// juro escondido: taxa ao mês de quem troca "valor à vista" por n parcelas. entradaJunto: a primeira parcela é paga no ato
function taxa(valor,parcela,n,entradaJunto=false){const v=entradaJunto?valor-parcela:valor,k=entradaJunto?n-1:n;if(k<1||parcela*k<=v)return 0;
  let a=0,b=1000;for(let i=0;i<200;i++){const m=(a+b)/2;if(trazHoje(parcela,m,k)>v)a=m;else b=m}return Math.round(a*100)/100}
const aoAno=j=>Math.round((Math.pow(1+j/100,12)-1)*1000)/10;
// trocar a dívida atual por outra: {juros,n,custo}. custo: tarifa, seguro ou imposto somado ao saldo
function troca(atual,nova){const a=plano([{id:'a',nome:'',saldo:atual.saldo,juros:atual.juros,parcela:atual.parcela}]),valor=atual.saldo+(nova.custo||0);
  const parcela=nova.parcela||parcelaDe(valor,nova.juros||0,nova.n),total=parcela*nova.n,real=taxa(atual.saldo,parcela,nova.n);
  return{atual:{meses:a.meses,total:a.fechou?a.pago:Infinity},nova:{parcela,total,meses:nova.n,taxa:real},economia:a.fechou?a.pago-total:Infinity,folga:atual.parcela-parcela,vale:!a.fechou||total<a.pago}}
// cartão: juros e encargos do rotativo e do parcelamento da fatura não podem passar do valor original (Lei 14.690/2023, dívidas desde janeiro de 2024)
const tetoCartao=(original,cobrado)=>({maximo:original*2,passou:cobrado>original*2,quanto:Math.max(0,cobrado-original*2)});

/* ---------- a resposta para quem pergunta falando ---------- */
// f vem de LEITOR.entende: {pergunta:'livre'|'gasto'|'contas'|'dividas',mes,cat}. O laboratório da aula usa esta mesma resposta
function resposta(f,dados,h=hoje()){
  const r=resumo(dados,f.mes,h),m=nomeMes(f.mes).replace(/ de \d+$/,''),n=s=>s.replace(/\u00a0/g,' '),R=reais;
  if(f.pergunta==='livre'){if(f.cat){const e=r.envelopes.find(x=>x.id===f.cat),nome=nomeCat(f.cat);if(!e)return`Ainda não há gasto nem limite em ${nome}.`;return n(e.limite?e.resta>=0?`Em ${nome}, ainda cabem ${R(e.resta)} de ${R(e.limite)}.`:`Em ${nome}, já passou ${R(-e.resta)} do limite.`:`${nome} não tem limite. Já foram ${R(e.gasto)} em ${m}.`)}
    return n(r.livre>0?`Ainda dá para gastar ${R(r.livre)}. Isso dá ${R(r.porDia)} por dia até dia ${ultimo(f.mes)}.`:`O mês já passou ${R(-r.livre)} do que entra.`)}
  if(f.pergunta==='gasto'){if(f.cat)return n(`Em ${nomeCat(f.cat)}, foram ${R(r.cats[f.cat]||0)} em ${m}.`);return n(`Em ${m}, os gastos somam ${R(r.gasto)}, fora as contas da casa.`)}
  if(f.pergunta==='contas'){const p=proximas(dados,h,7);return n(p.length?`${p.length===1?'Uma conta':p.length+' contas'} nos próximos 7 dias: ${p.map(c=>`${c.nome}, ${R(c.valor)}, ${prazo(c.data,h)}`).join('; ')}.`:'Nada vence nos próximos 7 dias.')}
  const cfg=dados.cfg||{},v=(dados.dividas||[]).filter(x=>!x.quitada);if(!v.length)return'Nenhuma dívida anotada.';const p=plano(v,{extra:cfg.extra||0,ordem:cfg.estrategia||'avalanche'});
  return n(`Faltam ${R(v.reduce((s,x)=>s+x.saldo,0))} em ${v.length===1?'uma dívida':v.length+' dívidas'}. ${p.fechou?`No plano de hoje, a última acaba em ${nomeMes(maisMes(h.slice(0,7),p.meses-1))}.`:'Do jeito que está, a dívida não acaba: a parcela não cobre os juros.'}`)}

raiz.CONTAS={resposta,bonito,centavos,reais,redondo,hoje,soma,dias,semana,existe,ultimo,noMes,maisMes,entreMeses,MESES,SEMANA,nomeMes,dataBr,pascoa,feriado,util,utilAntes,prazo,chao,palavras,parecido,novoId,
  CATS,RECEITAS,PARTE,nomeCat,categoria,receita,regraDe,limpa,chaveRegra,carimba,descarimba,contasDoMes,resumo,proximas,media,chaveParc,parcelasFaltando,futuro,repetido,contaPaga,ORDENS,plano,comparar,naoAnda,aperto,parcelaDe,trazHoje,taxa,aoAno,troca,tetoCartao};
if(typeof module==='object')module.exports=raiz.CONTAS;
})(typeof window==='object'?window:globalThis);
