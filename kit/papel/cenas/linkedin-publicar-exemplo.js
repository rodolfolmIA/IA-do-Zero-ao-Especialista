// Uma hora de segunda-feira, em cinco partes, com o relógio andando no canto.
{const tex=(w,n,y0,sd,cor=C.cin)=>lista(n,i=>`<path d="M24 ${y0+i*26}H${n1(w-28-((i*47+sd*13)%5)*w*.07)}" stroke="${cor}" stroke-width="8" stroke-linecap="round"/>`);
const ren=(t,o={})=>O.gente({...GIRASSOL.renata,pisca:pisca(t),...o});
const hora=(t,s,m0,m1)=>bota(t,{x:1130,y:24,w:120,h:120,t0:s.c+.04,de:'cima',dur:.3,sd:2},()=>em(60,60,O.relogio(8+mist(m0,m1,suave(lim((doze(t)-s.c-.3)/(s.fim-s.c-.8))))/60,56)));
CENAS['linkedin-publicar-exemplo']=[
// 1. segunda-feira, oito horas
(t,s)=>{const[a,b]=s.d,te=s.q('tem')-.2,se=s.q('semana')-.3;
  return voo(t,[640,310,1.160],[te,560,330,1.080,.9])(O.listras('#2e4a6b','#35568a')
   +em(860,250,O.relogio(8,150))+bota(t,{x:220,y:250,w:270,h:320,t0:s.c+.08,de:'baixo',dur:.42,sd:3},()=>em(0,0,ren(t,{boca:t>te?1:0,olha:1}),0,1.140))+O.madeira(548)
   +(t>se?['seg','ter','qua','qui','sex'].map((x,i)=>bota(t,{x:560+i*118,y:432,w:108,h:120,g:(i%2?2:-2),t0:se+i*.08,de:'baixo',dur:.28,sd:i+5,mudo:i%2},()=>peca(corta(106,116,i+15,1.300),i?C.pap:C.am,`<path d="${corta(106,34,i+25,.9)}" fill="${C.tom}"/>`+txt(x,53,84,38,{a:'middle'})))).join(''):''))
   +poeTira(t,s.c+.12,a,68,430,34,-2,'esq',{cor:C.am})+(t>te?poeTira(t,te+.2,b,74,860,424-14,2,'perto',{cor:C.tom,tin:C.pap,t1:se-.05,para:'baixo'}):'')},
// 2. responder
(t,s)=>{const[a,L,b]=s.d,qu=s.q('Quatro')-.2,su=s.q('três')-.2,ma=s.q('marcou')-.2,di=s.q('interno')-.4;
  return voo(t,[600,330,1.040],[ma,650,335,1.040,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +bota(t,{x:80,y:250,w:250,h:300,t0:s.c+.08,de:'esq',dur:.4,sd:3},()=>em(0,0,ren(t,{boca:t>di?3:1,olha:1}),0,1.100))+O.madeira(556)
   +L.map((x,i)=>t>qu+i*.16?bota(t,{x:400+(i%2)*34,y:132+i*102,w:560,h:92,g:[-.8,.6,-.6,.8][i],t0:qu+i*.16,de:'dir',dur:.32,sd:i+4},()=>peca(corta(556,90,i+14,1.500),i===3&&t>ma?C.ros:C.pap,txt(x,28,58,40,{f:'l'}))):'').join('')
   +(t>su?[0,1,2].map(i=>t>su+i*.2?bota(t,{x:980+(i%2)*24,y:144+i*102,w:80,h:70,t0:su+i*.2,de:'perto',dur:.2,sd:i+9,mudo:i%2},()=>recorta(`<circle cx="36" cy="34" r="33" fill="${C.fol}"/>`)+`<path d="M20 34l12 13 22-26" stroke="${C.pap}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):'').join(''):'')
   +(t>ma?bota(t,{x:1000,y:430,w:100,h:120,t0:ma,de:'cima',dur:.3,sd:12},()=>O.tranca(0,C.tom)):''))+hora(t,s,0,10)
   +poeTira(t,s.c+.12,a,64,330,28,-1.500,'esq',{cor:C.am})+(t>di?poeTira(t,di,b,58,800,512,-2,'perto',{cor:C.ver,tin:C.pap}):'')},
// 3. escolher dois temas
(t,s)=>{const[a,b,A,B]=s.d,do_=s.q('dois')-.2,h=[s.q('bastidor')-.25,s.q('jeito')-.25];
  return voo(t,[560,330,1.060],[h[0],680,330,1.060,.8])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +bota(t,{x:90,y:180,w:540,h:360,g:-2,t0:s.c+.08,de:'esq',dur:.42,sd:3},()=>em(0,0,O.caderno(tex(200,7,44,3)),0,1.260))
   +[A,B].map(([k,x],i)=>t>h[i]?bota(t,{x:mist(320,690,suave(lim((doze(t)-h[i])/.45))),y:mist(300,150+i*200,suave(lim((doze(t)-h[i])/.45))),w:500,h:176,g:[1.500,-1.500][i],t0:h[i],de:'perto',dur:.3,sd:i+5},()=>peca(corta(496,172,i+15,1.900),[C.ceu,C.am][i],txt(k,30,70,56)+txt(x,30,132,38,{f:'l'}))):'').join(''))+hora(t,s,10,20)
   +poeTira(t,s.c+.12,a,64,330,30,-1.500,'esq',{cor:C.am})+(t>s.q('caderno')-.3?poeTira(t,s.q('caderno')-.25,b,46,350,500,1.500,'baixo',{cor:C.tin,tin:C.pap}):'')},
// 4. rascunhar, com o semáforo ligado
(t,s)=>{const[a,n,b]=s.d,p1=s.q('primeiro')-.2,p2=s.q('segundo')-.25,da=s.q('dado')-.25,sd_=s.q('sem',0)-.2,k=t<p1?-1:t<p2+.2?2:t>da?0:-1;
  return voo(t,[560,330,1.040],[p2,640,330,1.050,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:120,y:158,w:150,h:410,t0:s.c+.08,de:'baixo',dur:.4,sd:3},()=>`<path d="M62 360H88V420H62Z" fill="${C.tin}"/>`+em(0,0,O.semaforo(k),0,1.140))
   +[0,1].map(i=>t>s.c+.3+i*.3?bota(t,{x:360+i*380,y:146,w:330,h:400,g:[-1.500,1.500][i],t0:s.c+.3+i*.3,de:'baixo',dur:.38,sd:i+5},()=>peca(corta(326,396,i+15,1.900),C.pap,`<path d="M26 40H230" stroke="${C.tin}" stroke-width="15" stroke-linecap="round"/>`+(i&&t>da?tex(326,2,84,5)+`<path d="${corta(286,120,17,1.400)}" transform="translate(20 136)" fill="${C.ver}"/>`+txt(n,163,224,92,{a:'middle',cor:C.pap})+tex(326,4,290,6):tex(326,12,84,i+3)))):'').join('')
   +(t>p1?bota(t,{x:560,y:420,w:110,h:110,g:8,t0:p1,de:'perto',dur:.24,sd:8},()=>recorta(`<circle cx="52" cy="52" r="48" fill="${C.fol}"/>`)+`<path d="M28 52l18 20 32-38" stroke="${C.pap}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):''))+hora(t,s,20,40)
   +poeTira(t,s.c+.12,a,64,400,28,-1.500,'esq',{cor:C.am})+(t>sd_?poeTira(t,sd_,b,50,880,494,-3,'perto',{cor:C.tin,tin:C.am}):'')},
// 5. ler e agendar
(t,s)=>{const[a,D,b]=s.d,co=s.q('corta')-.2,h=[s.q('terça')-.3,s.q('quinta')-.3],pr=s.q('tela')-.3;
  return voo(t,[480,330,1.080],[h[0],780,330,1.080,.9])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +bota(t,{x:80,y:240,w:260,h:310,t0:s.c+.08,de:'esq',dur:.4,sd:3},()=>em(0,0,ren(t,{boca:t<h[0]?1+Math.floor(t*6)%2:0,olha:1}),0,1.130))+O.madeira(560)
   +(t<h[0]?em(386,340,O.som(t,5,C.ver,46)):'')
   +(t<h[1]+.3?bota(t,{x:450,y:190,w:230,h:300,g:-2,t0:s.c+.2,de:'baixo',dur:.36,t1:h[1],para:'dir',sd:4},()=>peca(corta(226,296,8,1.600),C.pap,`<path d="M24 34H160" stroke="${C.tin}" stroke-width="14" stroke-linecap="round"/>`+tex(226,t>co+.3?5:8,76,3)+(t>co?`<path d="M20 214H200M24 240H180M22 266H190" stroke="${C.ver}" stroke-width="7" stroke-linecap="round"/>`:''))):'')
   +D.map((x,i)=>bota(t,{x:750+i*236,y:150,w:216,h:330,g:[-1.500,1.500][i],t0:s.c+.4+i*.12,de:'dir',dur:.36,sd:i+6},()=>peca(corta(212,326,i+16,1.700),C.pap,`<path d="${corta(212,80,i+26,1.200)}" fill="${C.tom}"/>`+txt(x,106,57,50,{a:'middle',cor:C.pap})))+(t>h[i]?bota(t,{x:776+i*236,y:262,w:166,h:190,g:[4,-4][i],t0:h[i],de:'esq',dur:.32,sd:i+9},()=>peca(corta(162,186,i+36,1.500),[C.am,C.ros][i],tex(162,5,40,i,C.tin))):'')).join(''))+hora(t,s,40,50)
   +poeTira(t,s.c+.12,a,64,420,30,-1.500,'esq',{cor:C.am})+(t>pr?poeTira(t,pr,b,48,960,500,-1.500,'baixo',{cor:C.tin,tin:C.pap}):'')},
// 6. aprender com os números
(t,s)=>{const[a,L,b]=s.d,vi=s.q('visto')-.3,ou=s.q('outro')-.25,co=s.q('conversa')-.35,vo=s.f(2)-.15,H=[276,92],Hc=[150,200],cor=[C.cin,C.am];
  return voo(t,[430,330,1.080],[ou,760,330,1.040,.9],[vo,640,330,1,.7])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +`<path d="M90 516H590M700 516H1190" stroke="${C.pap}" stroke-width="7" stroke-linecap="round"/>`+txt('pessoas',340,574,40,{a:'middle',cor:C.pap})+txt('comentários',945,574,40,{a:'middle',cor:C.pap})
   +L.map(([x,v,k],i)=>{const q=suave(lim((doze(t)-(i?s.q('triplo')-.2:vi))/.5)),r=suave(lim((doze(t)-(i?co:ou))/.5));return(q>0?em(130+i*230,512-H[i]*q,peca(corta(190,Math.max(8,Math.round(H[i]*q)),i+12,1.600),cor[i],''))+(q>.8?txt(v,225+i*230,494-H[i],56,{a:'middle',cor:C.pap}):''):'')+(r>0?em(740+i*230,512-Hc[i]*r,peca(corta(190,Math.max(8,Math.round(Hc[i]*r)),i+22,1.600),cor[i],''))+(r>.8?txt(k,835+i*230,494-Hc[i],64,{a:'middle',cor:i?C.am:C.pap}):''):'')}).join('')
   +(t>vo?risca(t,vo+.1,.5,laco(1065,400,130,150,4,1.200),{cor:C.tom,esp:12,s:4}):''))+hora(t,s,50,59)
   +poeTira(t,s.c+.12,a,64,330,30,-1.500,'esq',{cor:C.am})+(t>vi+.2?poeTira(t,vi+.3,L[0][0],44,700,120,-1,'cima',{cor:C.cin,tin:C.tin}):'')+(t>ou?poeTira(t,ou+.1,L[1][0],44,700,182,1,'cima',{cor:C.am}):'')+(t>vo?poeTira(t,vo+.2,b,46,560,256,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 7. nove horas, semana pronta
(t,s)=>{const[a,b,c]=s.d,pr=s.q('pronta')-.35,la=s.f(1)-.1,cu=s.q('Cuidado')-.25;
  return t<la+.3?voo(t,[640,320,1.100])(O.listras('#2e4a6b','#35568a')+em(400,300,O.relogio(9,170))+(t>pr?['ter','qui'].map((x,i)=>bota(t,{x:700+i*220,y:220,w:200,h:220,g:[-3,3][i],t0:pr+i*.12,de:'perto',dur:.26,t1:la-.03,para:'dir',sd:i+4},()=>peca(corta(196,216,i+14,1.600),C.am,txt(x,98,80,56,{a:'middle'})+`<path d="M58 150l28 30 52-62" stroke="${C.fol}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)).toString()).join(''):'')+O.madeira(548))
     +(t>pr?poeTira(t,pr+.1,b,66,850,120,-2,'perto',{cor:C.tom,tin:C.pap,t1:la-.05,para:'cima'}):'')
   :voo(t,[560,330,1.060],[cu,740,330,1.080,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))+O.madeira(556)
     +bota(t,{x:120,y:170,w:480,h:380,t0:la+.05,de:'esq',dur:.4,sd:5},()=>O.note(lista(20,i=>`<path d="${corta(66,50,i+3,.9)}" transform="translate(${26+(i%5)*80} ${22+Math.floor(i/5)*66})" fill="${[7,9,12,14,1,4,16,19].includes(i)?C.am:'#e6dfcf'}"/>`),460,330,C.pap,46))
     +(t>cu?bota(t,{x:870,y:270,w:240,h:290,t0:cu,de:'dir',dur:.38,sd:6},()=>em(0,0,O.vigia(t,{olha:-1,cor:C.azu}),0,1.220))+(t>cu+.5?bota(t,{x:640,y:140,w:330,h:120,t0:cu+.5,de:'perto',dur:.26,sd:7},()=>O.balao('Comento por você!',380,50,C.pap,C.tin,'dir',5)):''):'')
     +(t>s.fim-1.300?xis(t,s.fim-1.250,820,196,90,{esp:18,s:5}):''))
     +poeTira(t,la+.2,c,64,340,40,-2,'esq',{cor:C.am})}];
CENAS['linkedin-publicar-exemplo'].vira={1:'dir',2:'dir',3:'dir',4:'dir',5:'dir',6:'baixo'};
CENAS['linkedin-publicar-exemplo'].capa={cena:0,t:s=>s.fim-.3};}
