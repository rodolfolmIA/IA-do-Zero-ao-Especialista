// De "os atrasos caíram" a uma história com cena, mudança, tropeço e número.
{const lin=(w,n,y0,sd,cor=C.cin)=>lista(n,i=>`<path d="M30 ${y0+i*32}H${n1(w-34-((i*47+sd*13)%5)*w*.06)}" stroke="${cor}" stroke-width="9" stroke-linecap="round"/>`);
const ren=(t,o={})=>O.gente({...GIRASSOL.renata,pisca:pisca(t),...o});
CENAS['linkedin-exemplo']=[
// 1. três palavras
(t,s)=>{const[a,b]=s.d,so=s.q('três')-.3,re=s.q('Renata')-.25,P=['Os','atrasos','caíram.'];
  return voo(t,[640,320,1.080],[re,600,330,1.080,.9],[so,660,320,1.060,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:130,y:210,w:290,h:340,t0:s.c+.05,de:'esq',dur:.42,sd:3},()=>em(0,0,ren(t,{boca:t<re?2:t>so?3:1,olha:1}),0,1.200))+O.madeira(560)
   +bota(t,{x:470,y:150,w:680,h:230,g:1,t0:s.c+.1,de:'perto',dur:.32,sd:5},()=>O.balao(' ',660,130,C.pap,C.tin,'esq',5))
   +P.map((p,i)=>t>s.c+.2+i*.3?bota(t,{x:522+[0,86,326][i],y:196,w:[120,270,230][i],h:100,t0:s.c+.2+i*.3,de:'perto',dur:.18,sd:i+7,mudo:1},()=>txt(p,0,78,62)):'').join('')
   +(t>so?P.map((p,i)=>t>so+i*.18?bota(t,{x:512+[0,164,394][i],y:400,w:90,h:100,g:[-4,3,-3][i],t0:so+i*.18,de:'baixo',dur:.24,sd:i+11},()=>peca(corta(88,96,i+15,1.400),C.tin,txt(i+1,44,70,62,{a:'middle',cor:C.am}))):'').join(''):''))
   +(t>so+.5?poeTira(t,so+.55,'e nenhuma história',60,820,512,-1.500,'baixo',{cor:C.ver,tin:C.pap}):'')},
// 2. a primeira tentativa
(t,s)=>{const[a,L,b]=s.d,pe=s.q('escreva')-.25,h=[s.q('Veio')-.15,s.q('promessa')-.25,s.q('comente')-.2],na=s.f(2)-.1;
  return voo(t,[560,300,1.060],[h[0],640,330,1.020,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +bota(t,{x:230,y:70,w:760,h:150,g:-1,t0:s.c+.15,de:'dir',dur:.36,sd:4},()=>O.recado(t,'Renata',a,740,{z:50,n:t<pe?0:Math.floor((t-pe)*4)+1}))
   +L.map((x,i)=>t>h[i]?bota(t,{x:80+i*390,y:270,w:350,h:230,g:[-3,2,-2][i]+(t>na?(i-1)*6:0),t0:h[i],de:'baixo',dur:.34,t1:na+.9+i*.1,para:'baixo',sd:i+6},()=>peca(corta(346,226,i+16,1.900),[C.mar,C.ros,C.ceu][i],quebra(x,44,300).map((l,k)=>txt(l,28,70+k*54,44)).join(''))):'').join(''))
   +(t>na?xis(t,na,640,386,150,{esp:22,s:3})+poeTira(t,na+.3,b,84,640,540-60,-3,'perto',{cor:C.ver,tin:C.pap}):'')},
// 3. o caderno de fatos
(t,s)=>{const[a,n1_,b,n2_,c]=s.d,h=[s.q('Os')-.15,s.f(2)-.15],po=s.q('pode')-.25,pa=s.q('Paulo')-.2,it=s.q('interno')-.35;
  return voo(t,[640,330,1.060],[h[0],470,330,1.160,.8],[h[1],800,330,1.160,.8])(O.madeira(-200)
   +bota(t,{x:250,y:112,w:780,h:480,g:-1,t0:s.c+.08,de:'baixo',dur:.42,sd:4},()=>em(0,0,O.caderno(lista(3,i=>`<path d="M28 ${186+i*24}H${180-i*26}" stroke="${C.cin}" stroke-width="6" stroke-linecap="round"/>`)+(t>h[0]?txt('atrasos',28,56,34,{f:'l'})+txt(n1_,26,132,70,{cor:C.fol}):'')+`<path d="M222 6H414V256H222Z" fill="#efe6d3"/><path d="M238 170H396M238 194H380M238 218H350" stroke="${C.cin}" stroke-width="6" stroke-linecap="round"/>`+(t>h[1]?txt(n2_,238,76,30,{f:'l'})+txt('atrasos',238,118,30,{f:'l'}):'')),0,1.800))
   +(t>pa?bota(t,{x:300,y:420,w:120,h:130,g:-5,t0:pa,de:'cima',dur:.3,sd:6},()=>peca(corta(120,126,8,1.300),C.pap,`<clipPath id="pau"><path d="M10 10H110V116H10Z"/></clipPath><g clip-path="url(#pau)">${em(12,8,O.gente({...GIRASSOL.paulo,boca:2,pisca:pisca(t)}),0,.4)}</g>`)):'')
   +(t>it?bota(t,{x:850,y:360,w:130,h:150,g:4,t0:it,de:'cima',dur:.3,sd:7},()=>em(0,0,O.tranca(0,C.tom),0,1.200)):''))
   +poeTira(t,s.c+.2,a,60,640,26,-1.500,'esq',{cor:C.tin,tin:C.am,t1:h[1]+30})+(t>po?poeTira(t,po,b,56,500,396,-3,'perto',{cor:C.fol,tin:C.pap}):'')+(t>it?poeTira(t,it+.1,c,60,760,470,3,'perto',{cor:C.ver,tin:C.pap}):'')},
// 4. três perguntas
(t,s)=>{const L=s.d,h=[s.q('acontecia')-.35,s.q('mudou')-.35,s.q('deu')-.4],r=[s.q('cliente')-.3,s.q('Perguntar')-.2,s.q('avisos')-.35],I=['interfone','lapis','campainha'];
  return voo(t,[560,300,1.060],[h[1],640,325,1.040,.8],[h[2],680,340,1.040,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +L.map(([q,x],i)=>t>s.c+.1+i*.1?bota(t,{x:90,y:104+i*150,w:470,h:126,g:[-1,.8,-.8][i],t0:s.c+.1+i*.1,de:'esq',dur:.34,sd:i+4},()=>peca(corta(466,122,i+14,1.900),t>h[i]?[C.am,C.ros,C.tom][i]:'#d6cfc0',em(20,20,O.ferramenta(I[i],.8))+txt(q,118,76,40,{cor:i===2&&t>h[i]?C.pap:C.tin}))):'').join('')
   +L.map(([q,x],i)=>t>r[i]?bota(t,{x:620,y:110+i*150,w:570,h:112,g:[1,-1,1][i],t0:r[i],de:'dir',dur:.32,sd:i+8},()=>peca(corta(566,108,i+24,1.700),C.pap,mao(x,283,70,x.length>22?54:62)))+seta(t,r[i]+.1,[566,168+i*150],[592,150+i*150],[616,166+i*150],{cor:C.tin,esp:9,s:i+2,mudo:i>0}):'').join(''))},
// 5. o revisor travou uma frase
(t,s)=>{const[a,x,c]=s.d,re=s.q('revisor')-.3,tr=s.q('travou')-.2,qu=s.f(1)-.15;
  return voo(t,[560,330,1.040],[re,700,330,1.040,.8],[qu,600,330,1.120,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:170,y:104,w:620,h:470,g:-1,t0:s.c+.08,de:'baixo',dur:.4,sd:4},()=>peca(corta(616,466,9,2),C.pap,lin(616,4,60,2)+(t>tr?`<path d="${corta(576,126,14,1.400)}" transform="translate(20 188)" fill="${C.ver}" opacity=".92"/>`+quebra(x,42,530,`600 42px ${LEG}`).map((l,k)=>txt(l,42,238+k*52,42,{cor:C.pap,f:'l'})).join(''):lin(616,3,200,4))+lin(616,3,356,5)))
   +(t>re?bota(t,{x:880,y:240,w:250,h:290,t0:re,de:'dir',dur:.38,sd:5},()=>em(0,0,O.vigia(t,{olha:-1,cor:C.tom,alerta:t>tr}),0,1.260)):''))
   +(t>re?poeTira(t,re+.1,a,58,1000,120,2,'cima',{cor:C.am}):'')+(t>tr+.2?poeTira(t,tr+.25,c,64,660,440,-5,'perto',{cor:C.tin,tin:C.am}):'')},
// 6. a versão final
(t,s)=>{const[L,b]=s.d,h=[s.q('cena')-.25,s.q('mudança')-.25,s.q('tropeço')-.25,s.q('número')-.25],fi=s.q('pergunta')-.5,K=[C.ceu,C.am,C.ros,C.fol];
  return voo(t,[640,300,1.080],[fi,640,350,1.080,.9])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +bota(t,{x:220,y:96,w:840,h:490,g:-.6,t0:s.c+.08,de:'baixo',dur:.4,sd:4},()=>peca(corta(836,486,9,2.200),C.pap,L.map((x,i)=>{const y=30+i*84;return t>h[i]?`<path d="${corta(776,72,i+31,1.500)}" transform="translate(30 ${y})" fill="${K[i]}"/>`+txt(x,54,y+51,46,{cor:i===3?C.pap:C.tin})+`<path d="M${396+(i%2)*10} ${y+26}H${756-(i*53%90)}M${396+(i%2)*10} ${y+50}H${716-(i*37%80)}" stroke="${i===3?C.pap:C.tin}" stroke-opacity=".45" stroke-width="8" stroke-linecap="round"/>`:`<path d="${corta(776,72,i+31,1.500)}" transform="translate(30 ${y})" fill="#ece5d5"/>`}).join('')+(t>fi?mao(b,418,430,60,C.azu,-1):'')))
   +(t>fi+.8?risca(t,fi+.9,.5,[[330,546],[640,552],[950,540]],{cor:C.am,esp:10,s:5}):''))},
// 7. a história é dela
(t,s)=>{const[a,b,c,d]=s.d,h=[s.c+.05,s.q('número')-.3,s.q('acabamento')-.3],la=s.f(1)-.1,ac=s.q('cinco')-.3,ER=[[250,206],[700,290],[330,352],[640,414],[260,470]];
  return t<la+.3?voo(t,[620,330,1.060],[h[2],660,330,1.020,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+bota(t,{x:110,y:200,w:290,h:340,t0:s.c+.03,de:'esq',dur:.38,t1:la-.03,para:'esq',sd:3},()=>em(0,0,ren(t,{boca:2,olha:1}),0,1.200))+O.madeira(560))
     +[a,b,c].map((x,i)=>t>h[i]?poeTira(t,h[i],x,i===2?50:58,800,[130,254,378][i],[-1.500,1,-1][i],'dir',{cor:[C.tin,C.tin,C.pap][i],tin:[C.am,C.am,C.tin][i],t1:la-.05,para:'dir'}):'').join('')
   :voo(t,[640,330,1.040],[ac,560,340,1.080,.8])(O.quadriculado()+bota(t,{x:170,y:140,w:700,h:430,g:-1,t0:la+.05,de:'baixo',dur:.4,sd:5},()=>peca(corta(696,426,11,2),C.pap,lin(696,11,52,3)))
     +ER.map(([x,y],i)=>t>ac+.1+i*.16?bota(t,{x:x-10,y:y-34,w:80,h:68,t0:ac+.1+i*.16,de:'perto',dur:.2,sd:i+6,mudo:i%2},()=>recorta(`<circle cx="40" cy="34" r="30" fill="${C.ver}"/>`)+txt(i+1,40,49,44,{a:'middle',cor:C.pap})):'').join('')
     +em(960+Math.sin(doze(t)*1.500)*40,340+Math.cos(doze(t)*1.500)*30,O.lupa(96,`<path d="M-100-100H100V100H-100Z" fill="${C.pap}"/>`+txt('?',0,46,130,{a:'middle',cor:C.ver}))))
     +poeTira(t,la+.2,d,64,420,34,-2,'esq',{cor:C.am})}];
CENAS['linkedin-exemplo'].vira={1:'baixo',2:'dir',3:'dir',4:'baixo',5:'esq',6:'dir'};
CENAS['linkedin-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
