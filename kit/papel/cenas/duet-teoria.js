// O Claude que vem até você: a espera, a volta de quatro partes, os três aparelhos e a meia hora do começo.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}];
CENAS['duet-teoria']=[
// 1. quem vai até quem
(t,s)=>{const[vc,ev]=s.d,a=s.q('chamar')-.6,b=s.q('viesse')-.5,c=s.q('Duet')-.4,q=suave(lim((t-b)/1.200)),x=mist(950,590,q);
  return voo(t,[620,344,1.060],[b,600,344,1.050,.9])(claro()+O.madeira(604)
   +em(70,212,bota(t,{x:0,y:0,w:320,h:395,t0:s.c+.02,de:'esq',dur:.32,sd:4},()=>e2(O.gente({...P[1],boca:t>a&&t<b?2:1}),1.300)))
   +(t>a?em(396,214,bota(t,{x:0,y:0,w:230,h:120,t0:a,de:'perto',dur:.24,sd:3,t1:b+.2,para:'cima'},()=>O.balao('Claude?',200,48,C.pap,C.tin,'esq'))):'')
   +`<path d="M400 560H${n1(mist(930,930,0))}" stroke="${C.cin}" stroke-width="7" stroke-dasharray="4 26" stroke-linecap="round" stroke-dashoffset="${n1((t>b?1:-1)*t*40)}"/>`
   +em(x,324-Math.abs(Math.sin((t-b)*9))*(q>0&&q<1?20:0),bota(t,{x:0,y:0,w:250,h:280,t0:s.c+.12,de:'dir',dur:.32,sd:5},()=>e2(O.vigia(t,{dorme:t<a+.5?1:0,olha:t>a+.5?-1:0}),1.220)))
   +(t<a+.5&&t>s.c+.4?[0,1,2].map(i=>txt('z',1100+i*30,300-i*44-((t*30)%20),46+i*14,{cor:C.azu})).join(''):'')
   +(t>s.q('esperava')-.3?poeTira(t,s.q('esperava')-.3,vc,54,300,100,-2,'cima',{cor:C.ceu,t1:b+.3,para:'cima'}):'')+(t>b+.6?poeTira(t,b+.6,ev,60,330,92,-2,'esq',{cor:C.am}):'')
   +(t>c?poeTira(t,c,'Duet',140,900,86,-3,'perto',{cor:C.tom,tin:C.pap})+O.brilho(t,[[690,110,26],[1120,290,30],[1160,92,20]],C.am):''))},
// 2. espera e acompanha
(t,s)=>{const[ce,da]=s.d,a=s.q('nada')-.4,b=s.q('acompanha')-.6,d=s.q('continua')-.4,e=s.q('fecha')-.3,O3=[()=>e2(O.envelope(C.am,1),.800),()=>e2(O.calendario('15',C.ver,64),.760),()=>e2(O.ferramenta('prancheta',1),.960)],ob=f=>(t>b?[0,1,2].map(i=>{const g=t*1.300+i*2.094,y=Math.sin(g);return(y>0)===f?em(966+Math.cos(g)*210-54,330+y*88-46,O3[i](),0,1+y*.12):''}).join(''):'');
  return voo(t,[350,344,1.090],[b-.2,640,344,1.035,.9])(claro()+`<path d="M640 -60H1500V800H640Z" fill="#f2dca0"/><path d="M630 -60H650V800H630Z" fill="${C.pap}"/>`+O.madeira(604)
   +em(200,172,bota(t,{x:0,y:0,w:220,h:420,t0:s.c+.03,de:'baixo',dur:.34,sd:4},()=>e2(O.celular(t>e+.2?'':`<path d="M14 24H120V62H14Z" fill="${C.ceu}"/><path d="M12 306H168V350H12Z" fill="#fff" stroke="${C.cin}" stroke-width="4"/>${(t*1.800|0)%2?`<path d="M26 314V342" stroke="${C.tin}" stroke-width="6"/>`:''}`,200,390,t>e+.2?'#20242b':C.pap,71),1.060)))
   +(t>a?poeTira(t,a,ce,46,310,92,-2,'cima',{cor:C.ceu}):'')+(t>a+.4&&t<e?em(470,330,bota(t,{x:0,y:0,w:120,h:150,t0:a+.4,de:'perto',dur:.24,sd:3},()=>e2(O.ferramenta('relogio',1),1.150)))+txt('...',530,500,70,{a:'middle',cor:C.cin}):'')
   +ob(false)+em(856,328,bota(t,{x:0,y:0,w:230,h:270,t0:b-.5,de:'dir',dur:.34,sd:6},()=>e2(O.vigia(t,{dorme:t<b?1:0}),1.120)))+ob(true)+(t>b?poeTira(t,b+.1,da,46,950,92,2,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>d?em(1130,602,e2(O.pilha(Math.min(13,2+Math.floor((t-d)*4))),.900)):''))},
// 3. a volta
(t,s)=>{const L=s.d,h=[s.q('olha')-.4,s.q('Adianta')-.4,s.q('Avisa')-.4,s.q('decide')-.6],k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.6)):0),0),cor=[C.ceu,C.am,C.ros,C.tom],I=['lupa','lapis','interfone','carimbo'],an=-45+90*k+Math.sin(t*3)*4,X=640,Y=326,R=196;
  return voo(t,[700,344,1.080],[h[1]+.6,640,344,1.035,.9])(areia()+O.madeira(618)
   +em(X,Y,bota(t,{x:-230,y:-230,w:460,h:460,t0:s.c+.03,de:'perto',dur:.34,sd:4},()=>em(230,230,peca(roda(R+30,4,1.500,60),C.tin)+lista(12,i=>`<path d="M0 ${-R-10}V${-R-24}" stroke="${C.pap}" stroke-width="${i%3?5:9}" transform="rotate(${i*30})"/>`)
     +[0,1,2,3].map(i=>`<path d="M0 0L0 ${-R}A${R} ${R} 0 0 1 ${R} 0Z" transform="rotate(${i*90})" fill="${t>h[i]?cor[i]:C.pap}" stroke="${C.tin}" stroke-width="5"/>`).join('')+[[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b],i)=>em(a*94-50,b*94-50,t>h[i]?O.ferramenta(I[i],1):txt(String(i+1),50,82,90,{a:'middle',cor:C.cin}))).join('')
     +`<path d="M-9 20L0 -150L9 20Z" fill="${C.tin}" stroke="${C.pap}" stroke-width="3" transform="rotate(${n1(an)})"/><circle r="22" fill="${C.tin}" stroke="${C.pap}" stroke-width="5"/>`)))
   +(t>h[0]?poeTira(t,h[0],L[0],58,1040,76,2,'dir',{cor:C.ceu})+em(930,184,bota(t,{x:0,y:0,w:130,h:110,t0:h[0]+.3,de:'dir',dur:.26,sd:3},()=>e2(O.envelope(C.am,1),.860)))+em(1086,174,bota(t,{x:0,y:0,w:110,h:120,t0:h[0]+.6,de:'dir',dur:.26,sd:4},()=>e2(O.calendario('15',C.ver,64),.840))):'')
   +(t>h[1]?poeTira(t,h[1],L[1],58,1050,324,-2,'dir',{cor:C.am})+em(990,414,bota(t,{x:0,y:0,w:150,h:190,g:4,t0:h[1]+.3,de:'baixo',dur:.28,sd:5},()=>e2(O.folha(200,250,{tit:'rascunho',linhas:5}),.720))):'')
   +(t>h[2]?poeTira(t,h[2],L[2],58,226,344,2,'esq',{cor:C.ros})+em(186+Math.sin(t*40)*(t<h[2]+1.200?5:0),436,bota(t,{x:0,y:0,w:84,h:160,t0:h[2]+.3,de:'baixo',dur:.26,sd:6},()=>e2(O.celular(`<circle cx="90" cy="150" r="62" fill="${C.ver}"/>`+txt('1',90,184,96,{a:'middle',cor:C.pap}),200,390,C.pap,72),.390))):'')
   +(t>h[3]?poeTira(t,h[3],L[3],54,226,62,-2,'esq',{cor:C.tom,tin:C.pap})+em(156,140,bota(t,{x:0,y:0,w:150,h:190,t0:h[3]+.2,de:'esq',dur:.28,sd:7},()=>e2(O.gente({...P[1],boca:t>h[3]+.4?2:1}),.620))):''))},
// 4. onde ele está
(t,s)=>{const[ce,co,na,pl]=s.d,h=[s.q('celular')-.4,s.q('computador')-.4,s.q('navegador')-.4],b=s.q('usar')-.5,c=s.q('página')-.5,ro=z=>e2(O.vigia(t,{}),z);
  return voo(t,[460,344,1.070],[h[1]-.1,645,344,1.030,.9])(rosa()+O.madeira(618)
   +em(80,176,bota(t,{x:0,y:0,w:210,h:400,t0:s.c+.03,de:'baixo',dur:.32,sd:4},()=>O.celular(t>h[0]?em(18,110,ro(.720)):'',200,390,t>h[0]?C.ceu:C.pap,73)))+(t>h[0]?poeTira(t,h[0],ce,46,180,96,-2,'cima',{cor:C.ceu}):'')
   +em(392,250,bota(t,{x:0,y:0,w:400,h:300,t0:s.c+.15,de:'baixo',dur:.32,sd:5},()=>e2(O.note(t>h[1]?em(128,40,ro(.860)):'',460,290,t>h[1]?C.am:C.pap,74),.860)))+(t>h[1]?poeTira(t,h[1],co,46,590,150,1.500,'cima',{cor:C.am}):'')
   +em(860,190,bota(t,{x:0,y:0,w:380,h:340,t0:s.c+.27,de:'baixo',dur:.32,sd:6},()=>O.janela(370,330,{tit:'',sd:75},t>h[2]?em(92,24,ro(.920)):'')))+(t>h[2]?poeTira(t,h[2],na,46,1050,96,-1.500,'cima',{cor:'#c9dcb4'}):'')
   +(t>b?em(436,70,bota(t,{x:0,y:0,w:410,h:440,g:-2,t0:b,de:'cima',dur:.34,sd:8},()=>peca(corta(400,430,9,2),C.pap,`<path d="M0 0H400V74H0Z" fill="${C.pet}"/>`+lista(4,i=>`<circle cx="48" cy="${126+i*58}" r="17" fill="${[C.tom,C.am,C.fol,C.ceu][i]}"/><path d="M86 ${126+i*58}H${n1(210+70*Math.sin(t*2.600+i*1.500))}" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/>`)+em(318,96,e2(O.ferramenta('relogio',1),.640)))))+(t>c?poeTira(t,c,pl,60,640,420,-2,'perto',{cor:C.tom,tin:C.pap}):''):''))},
// 5. meia hora
(t,s)=>{const L=s.d,a=s.q('meia')-.4,h=[s.q('Ligue')-.3,s.q('Conte')-.3,s.q('pequena')-.8],d=s.q('dois',0)-.3,f=s.q('minutos')-.5,k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.6)):0),0),cor=[C.ceu,C.am,C.tom];
  return voo(t,[500,344,1.070],[h[0],640,344,1.035,.9])(claro()+O.madeira(618)
   +em(282,318,bota(t,{x:-210,y:-210,w:420,h:420,t0:s.c+.03,de:'esq',dur:.34,sd:4},()=>em(210,210,peca(roda(212,5,1.500,60),C.pap)+[0,1,2].map(i=>{const g=lim(k-i)*60;if(g<=0)return'';const r=186,a0=(i*60-90)*Math.PI/180,a1=(i*60-90+g)*Math.PI/180;return`<path d="M0 0L${n1(Math.cos(a0)*r)} ${n1(Math.sin(a0)*r)}A${r} ${r} 0 0 1 ${n1(Math.cos(a1)*r)} ${n1(Math.sin(a1)*r)}Z" fill="${cor[i]}"/>`}).join('')+lista(12,i=>`<path d="M0 -196V-176" stroke="${C.tin}" stroke-width="${i%3?6:11}" transform="rotate(${i*30})"/>`)+(t>a?txt('meia',-94,-6,52,{a:'middle'})+txt('hora',-94,48,52,{a:'middle'}):'')+`<path d="M-8 18L0 -160L8 18Z" fill="${C.tin}" transform="rotate(${n1(k*60+(k<1?Math.sin(t*4)*3:0))})"/><circle r="17" fill="${C.tin}"/>`)))
   +h.map((x,i)=>t>x?poeTira(t,x+.15,L[i],[46,48,44][i],[1020,1000,990][i],[116,282,448][i],[-1.500,1,-1][i],'dir',{cor:cor[i],tin:i===2?C.pap:C.tin}):'').join('')
   +(t>h[0]?em(570,104,bota(t,{x:0,y:0,w:130,h:110,t0:h[0],de:'perto',dur:.24,sd:3},()=>e2(O.envelope(C.am,1),.860)))+em(690,92,bota(t,{x:0,y:0,w:110,h:120,t0:h[0]+.5,de:'perto',dur:.24,sd:4},()=>e2(O.calendario('15',C.ver,64),.800))):'')+(t>d?poeTira(t,d,'só os dois',36,1090,186,2,'perto',{cor:C.pap}):'')
   +(t>h[1]?[0,1,2].map(i=>em(560+i*78,250,bota(t,{x:0,y:0,w:110,h:140,t0:h[1]+i*.13,de:'baixo',dur:.26,sd:i+5},()=>e2(O.gente({...P[i],boca:1}),.460)))).join(''):'')
   +(t>h[2]?em(610,440,bota(t,{x:0,y:0,w:110,h:96,t0:h[2],de:'cima',dur:.26,sd:6},()=>e2(O.caixa('',C.tom,20),.700))):'')+(t>f?certo(t,f,672,470,44,{esp:19}):''))},
// 6. a divisão
(t,s)=>{const[ep,vd]=s.d,a=s.q('prepara')-.5,b=s.q('decide')-.5,q=suave(lim((t-b+.5)/.7));
  return voo(t,[560,344,1.060],[a,640,344,1.040,.8])(areia()+O.madeira(604)
   +em(80,300,bota(t,{x:0,y:0,w:260,h:300,t0:s.c+.03,de:'esq',dur:.32,sd:4},()=>e2(O.vigia(t,{olha:1}),1.280)))+em(920,262,bota(t,{x:0,y:0,w:280,h:340,t0:s.c+.14,de:'dir',dur:.32,sd:5},()=>e2(O.gente({...P[1],boca:t>b?2:1,olha:-1}),1.120)))
   +em(mist(370,612,q),mist(300,280,q)-Math.sin(q*3.140)*50,bota(t,{x:0,y:0,w:230,h:290,g:-2,t0:s.c+.3,de:'baixo',dur:.3,sd:6},()=>peca(corta(220,280,7,2),C.pap,lista(5,i=>{const w=lim((t-a+.5-i*.14)/.3)*[150,120,160,100,140][i];return w>0?`<path d="M30 ${52+i*36}H${n1(30+w)}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`:''}))+(t>b+.4?em(50,188,bota(t,{x:0,y:0,w:150,h:90,g:-9,t0:b+.4,de:'perto',dur:.2,sd:3},()=>O.marcaCarimbo('sim',50,C.ver))):'')))
   +(t>a?poeTira(t,a,ep,60,280,120,-2,'cima',{cor:C.ceu}):'')+(t>b?poeTira(t,b,vd,60,990,110,2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('avisa')-.35,s.q('decisão')-.45],v=s.q('Vasco')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[360,370,300][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(500,402,bota(t,{x:0,y:0,w:200,h:205,t0:v,de:'baixo',dur:.28,sd:5},()=>em(0,0,busto('exemplo',t,0),0,.660))):''))}];
CENAS['duet-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['duet-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(604)+em(70,330,e2(O.vigia(1,{olha:1}),1.200))+em(930,268,e2(O.gente({...P[1],boca:2,olha:-1}),1.120)),x:()=>em(130,36,tira('E se ele viesse',110,C.am,C.tin,4).s,-2)+em(470,170,tira('até você?',110,C.tom,C.pap,6).s,1.500)};}
