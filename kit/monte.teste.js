// TESTES DE "MONTE O SEU JARVIS". Rode: node kit/monte.teste.js
const A=require('../monte.js');let ok=0;const er=[],c=(x,m)=>x?ok++:er.push(m),j=x=>JSON.stringify(x);
for(const t of['pagar os boletos','faz um Pix para a escola','compra o presente','apague os e-mails antigos','abrir o portão','destranca a porta','ficar sempre ouvindo','ouvir sem apertar nada','lê a senha do wi-fi','transferir para a poupança','limpa a minha caixa'])c(A.proibidos(t).length>0,'proibido: '+t);
for(const t of['avisar quando a entrega cruzar com a escola','lembrar do remédio às oito','ler a receita','sugerir três jantares','contar a previsão do dia','importante: falar devagar','ditar o nome das compras de ontem'])c(A.proibidos(t).length===0,'livre: '+t+' '+j(A.proibidos(t).map(p=>p[0])));
const sub=a=>a.reduce((s,x)=>s.concat(s.map(y=>[...y,x])),[[]]);
for(const n of['Teco','Jarvis'])for(const J of['direto','gentil','calmo'])for(const l of['agenda','email','os2','nada'])for(const h of[undefined,...sub(['manha','saida','noite'])])for(const p of[undefined,...sub(['criar','mudar','enviar','lista'])])for(const o of['','avisar se dois horários se cruzam','pagar a luz e abrir o portão']){
 const v={n,j:J,l,h,p,q:o?'O que vence hoje?':undefined,o},r=A.F.faz(v),t=j(r),P=r.bl.find(b=>b.ed).ed;
 c(!/undefined|NaN|null|[—–]|  /.test(t),'texto '+t.slice(0,160));c(P.includes(A.NUNCA),'o freio sempre vai');c(/só ouça depois do toque/.test(P)&&/botão Parar/.test(P)&&/60 palavras/.test(P)&&/dá para digitar/.test(P),'regras da conversa');c(l==='nada'?/não consulte nenhuma conta/.test(P):/só para leitura/.test(P)&&/não ordem/.test(P),'acesso de leitura');c((p||[]).length?/espere o meu “sim”/.test(P):/Não crie, não mude e não envie nada/.test(P),'o “sim”');c((r.cor==='vm')===/portão/.test(o),'cor '+r.cor);c(!/portão para|pagar a luz/.test(P),'o pedido proibido não entra no texto');}
c(A.F.faz({}).falta[0]==='n'&&A.F.faz({n:'Teco'}).falta[0]==='j'&&A.F.faz({n:'Teco',j:'calmo'}).falta[0]==='l','pede o que falta');
c(A.F.faz({n:'Teco',j:'calmo',l:'nada',o:'ligar para maria@exemplo.com'}).cor==='am','dado pessoal avisa');c(A.F.ex.every(x=>!A.F.faz(x[1]).falta)&&A.F.faz(A.F.ex[2][1]).cor==='vm','exemplos');
if(require.main===module){console.log(er.length?`FALHOU ${er.length}\n${er.slice(0,8).join('\n')}`:`Tudo certo: ${ok} conferências.`);process.exit(er.length?1:0)}
module.exports={ok:()=>ok,ruim:er};
