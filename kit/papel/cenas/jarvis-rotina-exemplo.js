// Segunda-feira, sete da manhã: seis e-mails viram dois avisos, e o resumo cabe no café.
{const son=(t,o={})=>O.gente({...SONIA,pisca:pisca(t),...o}),cozinha=()=>O.listras('#6d8f8c','#7a9c99')+O.madeira(556);
CENAS['jarvis-rotina-exemplo']=[
// 1. sete da manhã
(t,s)=>{const[a,b]=s.d,to=s.q('toca')-.2,te=s.q('Teco')-.25,q=t>to&&t<to+.35?1:0;
  return voo(t,[420,300,1.140],[to,680,340,1.080,.8])(cozinha()
   +`<path d="M60 90H330V330H60Z" fill="#f6d79a" stroke="${C.pap}" stroke-width="16"/>`+em(200,mist(300,214,suave(lim((t-s.c)/2.4))),O.sol(44))+`<path d="M195 90V330M60 210H330" stroke="${C.pap}" stroke-width="10"/><path d="M40 330H350V350H40Z" fill="${C.pap}"/>`
   +em(200,440,`<g transform="scale(.9)">`+O.relogio(7,84)+'</g>')
   +bota(t,{x:440,y:220,w:280,h:340,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,son(t,{boca:t>te?1+Math.floor(t*6)%2:0,olha:1}),0,1.160))
   +bota(t,{x:880,y:270,w:250,h:280,t0:s.c+.25,de:'dir',dur:.4,sd:4},()=>em(0,0,O.teco(t,{modo:t>to?1:0,olha:-1}),0,1.140))
   +(t>to-.6&&t<te?em(mist(720,1002,suave(lim((doze(t)-to+.6)/.45))),mist(90,268,suave(lim((doze(t)-to+.6)/.45)))+q*6,`<g transform="rotate(62 8 52) scale(-1 1) translate(-16 0)">${O.dedo(SONIA.pele,SONIA.roupa)}</g>`,0,.72):'')
   +(t>te?bota(t,{x:480,y:92,w:480,h:110,t0:te,de:'perto',dur:.26,sd:6},()=>O.balao(b,500,42,C.pap,C.tin,'esq',5)):''))
   +poeTira(t,s.c+.15,a,64,320,28,-2,'esq',{cor:C.tin,tin:C.am,t1:te-.05,para:'cima'})},
// 2. agenda e seis e-mails
(t,s)=>{const[D,N,c]=s.d,de=s.q('dentista')-.3,ne=s.q('neto')-.3,em2=s.f(1)-.1,se=s.q('seis')-.3;
  return voo(t,[430,330,1.120],[em2,720,330,1.060,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:120,y:120,w:420,h:440,g:-1.500,t0:s.c+.05,de:'cima',dur:.42,sd:3},()=>peca(corta(410,430,13,2),C.pap,`<path d="${corta(410,86,14,1.500)}" fill="${C.tom}"/>`+txt('Segunda, 18',205,60,50,{a:'middle',cor:C.pap})+[[D,de],[N,ne]].map(([x,k],i)=>t>k?em(26,112+i*150,peca(corta(356,132,i+15,1.500),[C.ceu,C.ros][i],txt(x[0],20,58,42)+txt(x[1],20,108,44,{cor:C.azu}))):`<path d="${corta(350,124,i+35,1.300)}" transform="translate(29 ${116+i*150})" fill="none" stroke="${C.cin}" stroke-width="4" stroke-dasharray="14 11"/>`).join('')))
   +(t>em2?lista(6,i=>{const k=se-.1+i*.12;return doze(t)>k?bota(t,{x:660+(i%2)*236,y:150+Math.floor(i/2)*132,w:220,h:120,g:[-3,2,2,-2,-1,3][i],t0:k,de:'dir',dur:.28,sd:i+5,mudo:i%2},()=>peca(corta(212,118,i+21,1.500),C.pap,`<path d="M0 0L106 62L212 0" fill="none" stroke="${C.cin}" stroke-width="6"/><circle cx="106" cy="62" r="17" fill="${C.ver}"/>`)):''}):''))
   +(t>se?poeTira(t,se,c,64,880,42,2,'perto',{cor:C.tin,tin:C.am}):'')},
// 3. duas entram, quatro ficam de fora
(t,s)=>{const L=s.d,du=s.q('Duas')-.25,h=[s.q('entrega')-.3,s.q('reunião')-.3,s.q('promoções')-.35,s.q('promoções')-.15,s.q('boletim')-.3,s.q('aviso')-.3],Y=[180,310,150,252,354,456];
  return voo(t,[420,330,1.080],[h[2],650,336,1.030,.8])(O.painel()
   +`<path d="${corta(500,430,41,2)}" transform="translate(80 130)" fill="#1f4c55"/><path d="${corta(520,470,42,2)}" transform="translate(670 110)" fill="#143b43"/>`
   +L.map((x,i)=>t>h[i]?bota(t,{x:i<2?108:712,y:Y[i],w:444,h:i<2?112:92,g:[-1,1,-1,1,-1,1][i],t0:h[i],de:i<2?'esq':'dir',dur:.32,sd:i+4,mudo:i===3},()=>peca(corta(436,i<2?108:88,i+14,1.700),i<2?[C.am,C.ceu][i]:'#c9bfa9',em(12,i<2?6:-2,O.ferramenta(['caixapostal','predio','carimbo','carimbo','livro','campainha'][i],i<2?.94:.86))+txt(x[0],118,i<2?68:57,i===1?37:i?38:42,{cor:i<2?C.tin:'#6b6455'}))):'').join(''))
   +poeTira(t,s.c+.1,'entram',56,300,34,-2,'esq',{cor:C.fol,tin:C.pap})+(t>h[2]-.4?poeTira(t,h[2]-.4,'ficam de fora',56,930,20,2,'dir',{cor:C.tin,tin:C.pap}):'')},
// 4. os horários se cruzam (pergunta)
(t,s)=>{const[a,b]=s.d,ch=s.q('chega')-.3,es=s.f(1)-.1,px=h=>230+(h-13)*160;
  return voo(t,[560,330,1.100],[es,760,340,1.080,.8])(fundo(C.ros,pontos('#d99a86',-60,-60,44,32,21,8))
   +`<path d="M190 520H1130" stroke="${C.tin}" stroke-width="10" stroke-linecap="round"/>`+[13,14,15,16,17,18].map(h=>`<path d="M${px(h)} 506V534" stroke="${C.tin}" stroke-width="8"/>`+txt(h+'h',px(h),576,34,{a:'middle'})).join('')
   +em(74,420,`<g transform="scale(.56)">`+O.relogio(t>es?17:14,90)+'</g>')
   +(t>ch?bota(t,{x:px(14),y:190,w:px(18)-px(14),h:130,t0:ch,de:'esq',dur:.4,sd:3},()=>peca(corta(px(18)-px(14),126,13,1.900),C.am,em(14,14,O.ferramenta('caixapostal',.98))+txt(a,130,80,54))):`<path d="${corta(px(18)-px(14)-8,118,43,1.500)}" transform="translate(${px(14)+4} 194)" fill="none" stroke="${C.mae}" stroke-width="4" stroke-dasharray="16 12"/>`)
   +(t>es?bota(t,{x:px(17)-20,y:352,w:250,h:124,t0:es,de:'dir',dur:.36,sd:4},()=>peca(corta(244,120,14,1.900),C.ceu,em(10,14,O.ferramenta('campainha',.90))+txt(b,112,76,42))):''))
   +poeTira(t,s.c+.12,'cuidado',66,640,34,-2,'cima',{cor:C.ver,tin:C.pap})},
// 5. a fala do Teco
(t,s)=>{const[a,L]=s.d,te=s.q('Teco')-.3,h=[s.q('dois')-.3,s.f(1)-.1,s.f(2)-.1],qu=s.q('Quer')-.3;
  return voo(t,[430,330,1.100],[h[0],660,330,1.050,.8])(cozinha()
   +bota(t,{x:90,y:230,w:290,h:320,t0:s.c+.04,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:t>te?3:0,olha:1}),0,1.300))
   +(t>te+.3&&t<h[0]+.2?bota(t,{x:440,y:190,w:480,h:130,t0:te+.35,de:'perto',dur:.26,sd:4},()=>O.balao(a,470,58,C.pap,C.tin,'esq',5)):'')
   +L.map((x,i)=>t>h[i]?bota(t,{x:460,y:110+i*146,w:700,h:128,g:[-1,.8,-.8][i],t0:h[i],de:'dir',dur:.34,sd:i+5},()=>peca(corta(690,124,i+15,1.900),[C.ceu,C.am,C.pap][i],em(14,14,O.ferramenta(['relogio','caixapostal','predio'][i],.98))+txt(x,132,78,i===1?46:50))):'').join('')
   +(t>qu?bota(t,{x:1020,y:470,w:150,h:120,t0:qu,de:'perto',dur:.22,sd:9},()=>recorta(`<circle cx="66" cy="60" r="54" fill="${C.ver}"/>`)+txt('?',66,90,92,{a:'middle',cor:C.pap})):''))},
// 6. quatro de fora, e o café coado
(t,s)=>{const[a,b]=s.d,de=s.q('deixei')-.3,me=s.f(1)-.1,co=s.q('coava')-.6;
  return voo(t,[760,330,1.100],[me,560,340,1.060,.8])(cozinha()
   +bota(t,{x:880,y:250,w:270,h:300,t0:s.c+.04,de:'dir',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:t<me?3:0,olha:-1}),0,1.180))
   +(t>de&&t<me+.2?bota(t,{x:430,y:150,w:470,h:170,t0:de,de:'perto',dur:.26,sd:4},()=>O.balao(a,440,50,C.am,C.tin,'dir',5)):'')
   +(t>me?bota(t,{x:140,y:220,w:280,h:340,t0:me,de:'esq',dur:.38,sd:5},()=>em(0,0,son(t,{boca:2,olha:1}),0,1.160)):'')
   +(t>co?bota(t,{x:500,y:290,w:220,h:270,t0:co,de:'baixo',dur:.36,sd:6},()=>em(0,0,O.coador(t),0,1.100)):''))
   +(t>me?poeTira(t,me+.1,b,74,560,44,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 7. laboratório: de ouvido
(t,s)=>{const[a,L]=s.d,ac=s.q('ache')-.3,fe=s.q('feche')-.3,im=s.q('imagine')-.3;
  return voo(t,[640,330,1.040],[fe,670,330,1.040,.8])(O.quadriculado()
   +bota(t,{x:90,y:150,w:640,h:420,g:-1,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>peca(corta(630,410,11,2),C.pap,L.map((x,i)=>t>ac+i*.3?em(28,34+i*122,peca(corta(570,100,i+15,1.600),[C.am,C.ceu,C.ros][i],txt('“'+x+'”',24,66,40,{f:'l'}))):`<path d="${corta(564,94,i+35,1.400)}" transform="translate(31 ${37+i*122})" fill="none" stroke="${C.cin}" stroke-width="4" stroke-dasharray="14 11"/>`).join('')))
   +(t>fe-.5?bota(t,{x:830,y:210,w:290,h:350,t0:fe-.5,de:'dir',dur:.36,sd:4},()=>em(0,0,son(t,{pisca:t>fe?1:0,boca:t>im?4:0,olha:-1}),0,1.200)):'')
   +(t>im?em(770,330,O.som(t,5,C.ver,60)):''))
   +poeTira(t,s.c+.2,a,66,330,40,-2,'esq',{cor:C.tin,tin:C.am})}];
CENAS['jarvis-rotina-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['jarvis-rotina-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
