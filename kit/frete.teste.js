// TESTES DE "QUAL TRANSPORTADORA ESCOLHER?". Rode: node kit/frete.teste.js. Confere o caso da aula, o gabarito e milhares de combinações.
const A=require('../frete.js');let ok=0;const er=[],c=(x,m)=>x?ok++:er.push(m),j=x=>JSON.stringify(x),P=(n,p,a)=>({n,p,a});
let q=A.compara(40,40000,[P('RC',320,20),P('EJ',370,5)]);c(q.r[0].n==='EJ'&&q.r[0].total===1560000&&q.r[1].total===1600000&&q.r[1].frete===1280000&&q.r[1].atr===320000&&q.empate===33333&&q.tipo==='conta','caso da aula '+j(q));
q=A.compara(60,35000,[P('A',280,15),P('B',310,5)]);c(q.r[0].n==='B'&&q.r[0].total===1965000&&q.r[1].total===1995000&&q.empate===30000,'gabarito '+j(q));
c(A.compara(40,16000,[P('RC',320,20),P('EJ',370,5)]).r[0].n==='RC','atraso barato');c(A.compara(60,35000,[P('A',280,15),P('B',260)]).tipo==='teste','sem histórico');c(A.compara(60,35000,[P('A',300,12),P('B',280,5)]).tipo==='direto','domina');c(A.compara(100,10000,[P('A',300,5),P('B',301,4)]).tipo==='empate','empate técnico');
for(const e of[1,40,333])for(const x of[0,5000,40000,90000])for(const p1 of[100,320])for(const p2 of[100,320,370])for(const a1 of[0,5,20])for(const a2 of[0,5,20]){const q=A.compara(e,x,[P('A',p1,a1),P('B',p2,a2)]);c(q.r[0].total<=q.r[1].total,'ordem');c(q.r.every(z=>z.total===z.frete+z.atr),'soma');if(q.tipo==='conta'){c(q.empate>0,'empate positivo '+j([e,x,p1,p2,a1,a2]));const f=A.compara(e*1000,q.empate,[P('A',p1,a1),P('B',p2,a2)]);c(Math.abs(f.r[0].total-f.r[1].total)<=e*1000*.21,'no empate, os totais se igualam '+j([p1,p2,a1,a2,f.dif]))}
  const t=j(A.F.faz({e,x:x/100,p:[P('A',p1,a1),P('B',p2,a2)]}));c(!/undefined|NaN|null|[—–]/.test(t),'texto '+t.slice(0,160))}
c(A.F.faz({}).falta[0]==='e'&&A.F.faz({e:3}).falta[0]==='p','pede o que falta');
if(require.main===module){console.log(er.length?`FALHOU ${er.length}\n${er.slice(0,8).join('\n')}`:`Tudo certo: ${ok} conferências.`);process.exit(er.length?1:0)}
module.exports={ok:()=>ok,ruim:er};
