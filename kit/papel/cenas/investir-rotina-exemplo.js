// A Família Moreira decide para onde vai a parcela antes de ela acabar, e revisa três meses depois.
{const sala=()=>O.listras('#7d9a8a','#8ba697')+O.madeira(556),ana=(t,o={})=>O.gente({...MOREIRA.ana,pisca:pisca(t),...o}),davi=(t,o={})=>O.gente({...MOREIRA.davi,pisca:pisca(t+1.7),...o}),COR=[C.am,C.fol,C.ceu],TIN=[C.tin,C.pap,C.tin],
  coluna=(p,w,h,q=1,nomes)=>{let y=h;return p.map((v,i)=>{const H=h*v/100*q;y-=H;return H<3?'':`<path d="M0 ${n1(y)}H${w}V${n1(y+H-3)}H0Z" fill="${COR[i]}" stroke="${C.pap}" stroke-width="4"/>`+(nomes&&H>34?txt(nomes[i],w/2,y+H/2+12,Math.min(34,H*.7),{a:'middle',cor:TIN[i]}):'')}).join('')};
CENAS['investir-rotina-exemplo']=[
// 1. para onde vai esse dinheiro?
(t,s)=>{const[v,q]=s.d,di=s.q('dívidas')-.4,li=s.q('livres')-.35,on=s.q('onde')-.4;
  return voo(t,[640,352,1.090],[li,640,344,1.040,.9])(sala()
   +bota(t,{x:130,y:230,w:264,h:330,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,ana(t,{olha:1,boca:t>li&&t<on?1:0}),0,1.100))
   +bota(t,{x:890,y:230,w:264,h:330,t0:s.c+.14,de:'dir',dur:.38,sd:4},()=>em(0,0,davi(t,{olha:-1,boca:t>on?1:0}),0,1.100))
   +(t>di?bota(t,{x:512,y:214,w:260,h:340,g:2,t0:di,t1:li,para:'baixo',de:'cima',dur:.34,sd:5},()=>O.contrato('Dívidas',{sd:6,linhas:6})):'')
   +(t>li?[0,1,2].map(i=>bota(t,{x:452+i*58,y:150+i*12,w:250,h:122,g:-8+i*8,t0:li+i*.12,de:'perto',dur:.22,sd:i+6,mudo:i>0},()=>em(0,0,O.cedula(''),0,1.080))).join('')+bota(t,{x:474,y:182,w:330,h:110,g:-2,t0:li+.45,de:'cima',dur:.26,sd:9},()=>peca(corta(324,104,15,1.700),C.am,txt(v,162,76,70,{a:'middle'}))):''))
   +(t>on?poeTira(t,on,q,68,640,24,-1.500,'cima',{cor:C.tin,tin:C.am}):'')},
// 2. o pedido, escrito à mão
(t,s)=>{const L=s.d.flat(),h=[s.q('monte')-.2,s.f(1),s.f(1)+.55,s.q('escolha')-.5],cor=[C.tin,C.tin,C.tin,C.ver],F=`700 52px ${MAO}`,Y=[246,326,396,478],i=h.filter(k=>t>k).length-1,k=i<0?0:lim((doze(t)-h[i])/.7),W=x=>mede(x,F);
  return voo(t,[560,344,1.060],[h[1],640,344,1.030,1])(O.madeira(-400)
   +bota(t,{x:200,y:104,w:880,h:476,g:-1,t0:s.c+.03,de:'baixo',dur:.4,sd:3},()=>peca(corta(874,470,12,2),C.pap,`<path d="M0 0H872V74H0Z" fill="${C.azu}"/>`+txt('Pedido ao Claude',40,52,44,{cor:C.pap})+[246,326,396,478].map(y=>`<path d="M36 ${y-86}H838" stroke="#b9cfe0" stroke-width="3"/>`).join('')))
   +L.map((x,j)=>{const q=lim((doze(t)-h[j])/.7),w=W(x);return q>0?`<svg x="250" y="${Y[j]-58}" width="${n1((w+30)*q)}" height="92" viewBox="0 0 ${n1((w+30)*q)} 92">${mao(x,w/2+8,58,52,cor[j])}</svg>`:''}).join('')
   +(t<s.fim-.3?em(i<0?560:250+(W(L[i])+20)*k,(i<0?236:Y[i])-26,O.escreve(),0,.900):''))},
// 3. três divisões
(t,s)=>{const[N,P]=s.d,h=[s.q('primeira')-.35,s.q('meio')-.35,s.q('terceira')-.35],L=['reserva','objetivo','folga'].map(w=>s.q(w)-.3);
  return voo(t,[640,344,1.060],[h[0],640,344,1.030,1])(O.listras('#3b5f8a','#456b97')
   +N.map((x,i)=>t>L[i]?bota(t,{x:250+i*270,y:62,w:250,h:76,g:[-2,1,-1][i],t0:L[i],de:'cima',dur:.26,sd:i+3},()=>peca(corta(244,70,i+12,1.500),COR[i],txt(x,122,50,46,{a:'middle',cor:TIN[i]}))):'').join('')
   +P.map((p,i)=>{const k=suave(lim((doze(t)-h[i]-.2)/.7));return bota(t,{x:150+i*350,y:152,w:290,h:424,t0:s.c+.05+i*.12,de:'baixo',dur:.34,sd:i+6,mudo:i>0},()=>peca(corta(284,418,i+15,1.900),C.pap,em(32,18,`<path d="M0 0H220V380H0Z" fill="none" stroke="${C.cin}" stroke-width="5" stroke-dasharray="16 12"/>`+coluna(p,220,380,k,N)))+(t<h[i]?txt('?',142,260,150,{a:'middle',cor:C.cin}):''))}).join(''))},
// 4. ficou a do meio
(t,s)=>{const[v,m,r]=s.d,co=s.q('conversa')-.4,me=s.q('meio')-.45,mt=s.q('metade')-.3,fa=s.q('família')-.4;
  return voo(t,[640,350,1.080],[me,640,344,1.120,.8],[fa,640,346,1.030,.9])(sala()
   +bota(t,{x:96,y:240,w:256,h:320,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,ana(t,{olha:1,boca:t>co&&t<me?1+Math.floor(t*6)%2:t>fa?1:0}),0,1.060))
   +bota(t,{x:930,y:240,w:256,h:320,t0:s.c+.1,de:'dir',dur:.36,sd:4},()=>em(0,0,davi(t,{olha:-1,boca:t>co+.5&&t<me?1+Math.floor(t*6+1)%2:t>fa?1:0}),0,1.060))
   +[[80,10,10],[50,30,20],[30,20,50]].map((p,i)=>bota(t,{x:396+i*172,y:t>me&&i===1?196:236,w:150,h:330,t0:s.c+.2+i*.1,...(t>me&&i!==1?{t1:me+i*.05,para:'baixo'}:{}),de:'baixo',dur:.34,sd:i+5,mudo:i>0},()=>peca(corta(146,i===1&&t>me?360:322,i+15,1.800),C.pap,em(18,18,coluna(p,110,i===1&&t>me?322:284))))).join('')
   +(t>me+.1?risca(t,me+.15,.45,laco(642,376,128,214,4),{cor:C.ver,esp:13}):''))
   +(t<me+.2&&t>s.c+.2?poeTira(t,s.c+.25,v,74,640,40,-2,'cima',{cor:C.tin,tin:C.am,t1:me,para:'cima'}):'')+(t>mt?poeTira(t,mt,r,68,640,26,-2,'cima',{cor:C.am,tin:C.tin}):'')},
// 5. três passos no dia da última parcela
(t,s)=>{const[L,a,b,c]=s.d,h=[s.q('banco')-.35,s.q('aplicativo')-.35,s.q('agenda')-.35],tr=s.q('guardar')-.35;
  return voo(t,[640,344,1.050],[h[1],640,344,1.030,1])(O.cortica()
   +L.map((x,i)=>{const X=94+i*372;return t>h[i]?bota(t,{x:X,y:138,w:352,h:424,g:[-1.500,1,-1][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.34,sd:i+4},()=>peca(corta(346,418,i+12,2),[C.ceu,C.pap,C.ros][i],
      [()=>em(42,40,O.cedula(''),-3,1.120)+`<path d="M60 222H284M254 192L288 222L254 252" stroke="${C.tin}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+txt('mesmo valor,',172,300,38,{a:'middle',f:'l'})+txt('mesmo dia',172,342,38,{a:'middle',f:'l'}),
       ()=>em(66,28,O.celular(`<rect width="214" height="306" fill="#d3e8de"/><path d="M24 44h110M24 76h166" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`+(t<tr?peca(corta(178,76,7,1.400),C.ver,txt(a,89,52,42,{a:'middle',cor:C.pap})).replace('<g','<g transform="translate(18 130)"'):bota(t,{x:14,y:128,w:186,h:84,t0:tr,de:'cima',dur:.24,sd:8},()=>peca(corta(182,80,8,1.400),C.am,txt(b,91,54,42,{a:'middle'})))),214,306)),
       ()=>em(88,30,O.calendario('',C.pet,40),0,1.300)+em(173,142,O.relogio(10,40))+bota(t,{x:60,y:236,w:230,h:84,g:-3,t0:h[2]+.35,de:'perto',dur:.2,sd:9},()=>peca(corta(224,78,16,1.500),C.fol,txt(c,112,54,46,{a:'middle',cor:C.pap})))][i]()
      +txt(x,173,394,44,{a:'middle'}))):t>s.c+.05+i*.14?bota(t,{x:X+6,y:146,w:338,h:406,t0:s.c+.05+i*.14,de:'perto',dur:.18,sd:i+20,mudo:i>0},()=>`<path d="${corta(332,400,i+30,2)}" fill="${C.pap}" fill-opacity=".14" stroke="${C.pap}" stroke-width="5" stroke-dasharray="18 14"/>`+txt(String(i+1),166,250,140,{a:'middle',cor:C.pap})):''}).join(''))
   +poeTira(t,s.c+.3,'Três passos',60,640,20,-2,'cima',{cor:C.tin,tin:C.am})},
// 6. três meses depois
(t,s)=>{const[c,o,q]=s.d,at=s.q('oitenta')-.35,pe=s.f(1)+.2,vi=s.q('viagem')-.4,x=mist(150,770,suave(lim((doze(t)-s.c-.3)/1.500)));
  return voo(t,[560,370,1.060],[pe,640,340,1.030,1])(fundo('#a9cfae',pontos('#98c19e',-60,-60,44,32,21,8))+`<path d="M-500 540H1800V900H-500Z" fill="#7d9a66"/><path d="M60 552H1230" stroke="${C.pap}" stroke-width="12" stroke-dasharray="40 24"/>`
   +bota(t,{x:900,y:296,w:230,h:260,t0:s.c+.05,de:'cima',dur:.34,sd:3},()=>recorta(`<path d="M14 0H30V256H14Z" fill="${C.mad}"/><path d="M30 8H222L192 56L222 104H30Z" fill="${C.ver}"/>`)+txt(c,108,68,31,{a:'middle',cor:C.pap}))
   +em(x-10,360,O.muda(.56,doze(t)),Math.sin(doze(t)*8)*(x<769?2:0),.560)
   +(t>at?`<path d="M${x+118} 520V492H908V520" fill="none" stroke="${C.ver}" stroke-width="8"/>`+bota(t,{x:690,y:274,w:200,h:78,g:-3,t0:at,de:'perto',dur:.22,sd:6},()=>peca(corta(194,74,14,1.500),C.ver,txt(o,97,48,32,{a:'middle',cor:C.pap}))):'')
   +(t>vi?bota(t,{x:130,y:80,w:760,h:170,t0:vi,de:'perto',dur:.26,sd:7},()=>O.balao(q,740,58,C.pap,C.tin,'esq',5))+bota(t,{x:930,y:110,w:160,h:160,g:6,t0:vi+.35,de:'dir',dur:.3,sd:8},()=>em(0,0,O.ferramenta('maleta',1.600))):''))
   +(t<vi?poeTira(t,s.c+.3,'Três meses depois',66,560,40,-2,'cima',{cor:C.tin,tin:C.am,t1:vi-.15,para:'cima'}):'')},
// 7. caiu nesta semana (pergunta)
(t,s)=>{const[c,o]=s.d,ca=s.q('caiu')-.4,ob=s.q('objetivo')-.35;
  return voo(t,[420,344,1.100],[ob,640,344,1.030,.9])(O.painel()
   +bota(t,{x:110,y:130,w:470,h:400,g:-1.500,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>peca(corta(464,394,12,2),C.pap,`<path d="M40 40V340H430" fill="none" stroke="${C.tin}" stroke-width="7"/>`)+(t>ca?risca(t,ca,.5,[[58,180],[130,150],[190,168],[250,120],[300,140],[350,250],[420,300]],{cor:C.ver,esp:14}):''))
   +(t>ca+.5?bota(t,{x:130,y:448,w:430,h:92,g:2,t0:ca+.5,de:'baixo',dur:.28,sd:5},()=>peca(corta(424,86,15,1.600),C.ver,txt(c,212,58,44,{a:'middle',cor:C.pap}))):'')
   +(t>ob?bota(t,{x:780,y:140,w:300,h:320,g:2,t0:ob,de:'dir',dur:.36,sd:7},()=>em(0,0,O.calendario('8',C.fol,96),0,2.250))+bota(t,{x:710,y:462,w:450,h:92,g:-1.500,t0:ob+.45,de:'baixo',dur:.28,sd:8},()=>peca(corta(444,86,16,1.600),C.am,txt(o,222,58,44,{a:'middle'}))):''))
   +poeTira(t,s.c+.3,'E agora?',66,t>ob?640:420,26,-2,'cima',{cor:C.tin,tin:C.am})},
// 8. laboratório: aprovar e recusar
(t,s)=>{const[a,p,n]=s.d,pe=s.q('pedidos')-.5,ap=s.q('aprove')-.25,re=s.q('recuse')-.25,se=s.q('senha')-.3;
  return voo(t,[560,344,1.080],[pe,640,344,1.030,.9])(O.quadriculado()
   +bota(t,{x:220,y:160,w:800,h:400,g:-.8,t0:s.c+.08,de:'baixo',dur:.38,sd:3},()=>peca(corta(794,394,12,2),C.pap,`<path d="M0 0H792V74H0Z" fill="${C.pet}"/>`+txt('A revisão do trimestre',34,51,40,{cor:C.pap})
     +(t>pe?bota(t,{x:30,y:104,w:734,h:130,t0:pe,de:'esq',dur:.3,sd:5},()=>peca(corta(728,124,14,1.700),C.ceu,txt(p,364,78,44,{a:'middle'}))):'')
     +em(70,278,O.botao('Aprovar',C.fol,t>ap&&t<ap+.3?1:0,C.pap,48),0,1)+em(430,278,O.botao('Recusar',C.ver,t>re&&t<re+.3?1:0,C.pap,48),0,1)))
   +(t>se?bota(t,{x:916,y:376,w:330,h:210,g:-8,t0:se,de:'perto',dur:.2,sd:7},()=>peca(corta(300,170,16,1.800),C.am,em(16,36,O.ferramenta('cadeado',1))+txt(n,206,112,86,{a:'middle',cor:C.ver}))):''))
   +poeTira(t,s.c+.05,a,66,380,24,-2,'esq',{cor:C.tin,tin:C.am})}];
CENAS['investir-rotina-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['investir-rotina-exemplo'].capa={cena:0,t:s=>s.fim-.25};}
