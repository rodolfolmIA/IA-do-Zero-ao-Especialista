// O que pedir: a tela em branco, a escada de três degraus, cinco clientes à espera, três negócios inventados e a peneira do bom candidato.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom},{pele:'#e6b48c',cabelo:'#1d1512',tipo:'curto',roupa:C.ros}],
 aviao=(cor=C.pap)=>recorta(`<path d="M0 46Q10 30 40 34L120 40L78 0H104L172 42Q206 44 216 58Q206 70 172 72L104 112H78L120 76L44 80L20 104H2L14 66Z" fill="${cor}"/>`),
 cor3=[C.fol,C.am,C.tom],tin3=[C.pap,C.tin,C.pap];
CENAS['duet-ideias-teoria']=[
// 1. a tela em branco
(t,s)=>{const[oq]=s.d,a=s.q('olha')-.4,b=s.q('trava')-.4,c=s.q('peço')-.9;
  return voo(t,[560,344,1.060],[c,640,344,1.035,.8])(claro()+O.madeira(604)
   +em(mist(120,110,0),238+(t>b&&t<b+.5?Math.sin(t*60)*4:0),bota(t,{x:0,y:0,w:300,h:370,t0:s.c+.02,de:'esq',dur:.32,sd:4},()=>e2(O.gente({...P[1],boca:t>c?2:1,olha:1}),1.220)))
   +em(560,62,bota(t,{x:0,y:0,w:280,h:530,t0:s.c+.3,de:'baixo',dur:.34,sd:5},()=>O.celular(`<path d="M18 420H240V478H18Z" fill="#fff" stroke="${C.cin}" stroke-width="5"/>${(t*2|0)%2?`<path d="M38 432V466" stroke="${C.tin}" stroke-width="8"/>`:''}`+(t>a?em(54,70,e2(O.vigia(t,{olha:-1}),.740)):''),280,530,C.pap,84)))
   +(t>b?[0,1,2].map(i=>t>b+i*.16?txt('?',[390,470,900][i],n1([210,150,190][i]+Math.sin(t*4+i*2)*12),[110,80,120][i],{cor:[C.ver,C.azu,C.cin][i]}):'').join(''):'')+(t>c?poeTira(t,c,oq,66,990,300,-3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. a escada
(t,s)=>{const L=s.d,h=[s.q('avisar')-.4,s.q('preparar')-.4,s.q('fazer')-.4],k=h.map(x=>t>x?suave(lim((t-x)/.6)):0),n=k[0]+k[1]+k[2],X=mist(-180,70,k[0])+300*k[1]+300*k[2],Y=mist(350,294,k[0])-100*k[1]-100*k[2]-Math.sin(((n%1)||0)*3.140)*60,ac=[0,1,2].filter(i=>t>h[i]+.3);
  return voo(t,[460,374,1.060],[h[1],640,344,1.035,.9])(areia()+O.madeira(618)
   +em(46,284,bota(t,{x:0,y:0,w:910,h:340,t0:s.c+.03,de:'baixo',dur:.36,sd:4},()=>O.degraus(ac,[1,1,1])))
   +h.map((x,i)=>t>x+.2?em(70+i*300,[510,452,352][i],bota(t,{x:0,y:0,w:260,h:64,t0:x+.2,de:'perto',dur:.24,sd:i+3},()=>txt(L[i],130,46,52,{a:'middle',cor:tin3[i]}))):'').join('')
   +em(X,Y,e2(O.vigia(t,{}),.920))
   +(t>h[0]+.3&&t<h[1]+.2?em(330,300,bota(t,{x:0,y:0,w:100,h:110,t0:h[0]+.3,de:'perto',dur:.24,sd:3},()=>`<g transform="rotate(${n1(Math.sin(t*16)*10)} 50 8)">${e2(O.sino(C.am,0),.820)}</g>`)):'')
   +em(1000,150,bota(t,{x:0,y:0,w:250,h:400,t0:s.c+.4,de:'dir',dur:.34,sd:6},()=>e2(O.gente({...P[1],boca:1,olha:-1}),1)))
   +(t>h[1]+.5?em(950,400,bota(t,{x:0,y:0,w:150,h:190,g:-6,t0:h[1]+.5,de:'esq',dur:.28,sd:5},()=>e2(O.folha(200,250,{linhas:6,y0:40}),.700))):'')+(t>h[2]+.6?em(1060,500,bota(t,{x:0,y:0,w:170,h:90,g:-7,t0:h[2]+.6,de:'perto',dur:.2,sd:4},()=>O.marcaCarimbo('sim',50,C.ver))):''))},
// 3. cinco clientes sem resposta
(t,s)=>{const L=s.d,h=[s.q('primeiro')-.3,s.q('segundo')-.3,s.q('terceiro')-.3],X=i=>40+i*242,lib=[0,2];
  return voo(t,[560,344,1.060],[h[0],640,344,1.035,.9])(rosa()+O.madeira(618)
   +[0,1,2,3,4].map(i=>em(X(i),250,bota(t,{x:0,y:0,w:230,h:360,t0:s.c+.04+i*.1,de:'baixo',dur:.3,sd:i+3,mudo:i%2},()=>em(16,0,e2(O.gente({...P[i],boca:t>h[2]+.6&&lib.includes(i)?2:1}),.860)))+(t>h[0]+.2+i*.12?em(150,-46,bota(t,{x:0,y:0,w:80,h:80,t0:h[0]+.2+i*.12,de:'perto',dur:.2,sd:i+2,mudo:i%2},()=>peca(roda(34,i+2,2,20),C.am,txt(String([1,2,4,2,6][i])+'d',0,14,38,{a:'middle'})))):'')
     +(t>h[1]+.2+i*.12?(()=>{const q=t>h[2]+.4&&lib.includes(i)?lim((t-h[2]-.4-i*.1)/.8):0;return em(66+q*60,mist(200,-330,q*q),bota(t,{x:0,y:0,w:110,h:130,g:-3+i*2,t0:h[1]+.2+i*.12,de:'cima',dur:.24,sd:i+5,mudo:i%2},()=>peca(corta(106,124,i+4,2),C.pap,`<path d="M14 26H90M14 50H78M14 74H92M14 98H60" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`)+(t>h[2]+.2&&!lib.includes(i)?em(28,24,e2(O.tranca(0),.560)):'')))})():''))).join('')
   +h.map((x,i)=>t>x?poeTira(t,x,L[i],60,640,76,[-2,1.500,-1][i],'cima',{cor:cor3[i],tin:tin3[i],t1:i<2?h[i+1]-.05:undefined,para:'cima'}):'').join(''))},
// 4. três negócios inventados
(t,s)=>{const L=s.d,h=[s.q('imobiliária')-.4,s.q('restaurantes')-.4,s.q('estúdio')-.4],v=s.q('visita')-.2,f=s.q('faturas')-.3,a=s.q('ligação')-.3,X=[46,446,846];
  return voo(t,[460,344,1.070],[h[1],645,344,1.030,.9])(claro()+O.madeira(618)
   +X.map((x,i)=>em(x,64,bota(t,{x:0,y:0,w:386,h:540,g:[-1,1,-1][i],t0:s.c+.04+i*.13,de:'baixo',dur:.32,sd:i+4},()=>peca(corta(378,526,i+6,2),t>h[i]?[C.ceu,C.am,C.ros][i]:C.pap,t>h[i]?quebra(L[i],42,330,`700 42px ${TIT}`).map((l,j,A)=>txt(l,189,(A.length>1?446:470)+j*48,42,{a:'middle'})).join(''):txt('?',189,330,220,{a:'middle',cor:C.cin}))))).join('')
   +(t>h[0]?em(76,130,bota(t,{x:0,y:0,w:210,h:260,t0:h[0],de:'baixo',dur:.28,sd:3},()=>e2(O.casinha(1,C.ros),.860)))+(t>v?em(286,210,bota(t,{x:0,y:0,w:120,h:130,g:5,t0:v,de:'perto',dur:.22,sd:4},()=>e2(O.calendario('ter',C.ver,50),.920)))+xis(t,v+.3,348,286,44,{esp:16}):''):'')
   +(t>h[1]?em(486,112,bota(t,{x:0,y:0,w:180,h:180,t0:h[1],de:'baixo',dur:.28,sd:4},()=>e2(O.padaria(),.440)))+(t>f?[0,1,2].map(j=>[0,1,2].map(i=>em(500+j*104,mist(150,400-i*26,suave(lim((t-f-j*.1-i*.14)/.5))),t>f+j*.1+i*.14?peca(corta(84,26,i+j+2,1.500),[C.pap,C.ceu,'#c9dcb4'][j],''):'')).join('')).join(''):''):'')
   +(t>h[2]?em(886,150,bota(t,{x:0,y:0,w:130,h:250,t0:h[2],de:'baixo',dur:.28,sd:5},()=>e2(O.celular(`<circle cx="90" cy="120" r="58" fill="${C.fol}"/>`+txt('14h',90,270,64,{a:'middle'}),200,390,C.pap,85),.620)))+(t>a?em(mist(1290,1030,suave(lim((t-a)/1))),190-Math.sin(t*3)*6,e2(aviao(),.860),-5)+txt('14h',1130,370,54,{a:'middle',cor:C.ver}):''):''))},
// 5. o bom e o mau candidato
(t,s)=>{const L=s.d,h=[s.q('semana')-.5,s.q('junta')-.3,s.q('fácil')-.3,s.q('urgência')-.3,s.q('decisão')-.3,s.q('dado')-.3],b=s.q('mau')-.5,g=s.q('bom')-.5;
  return voo(t,[360,344,1.080],[b,640,344,1.035,.9])(`<path d="M-400 -60H640V800H-400Z" fill="#c9dcb4"/><path d="M640 -60H1500V800H640Z" fill="#efc9bd"/><path d="M630 -60H650V800H630Z" fill="${C.pap}"/>`+O.madeira(618)
   +(t>g?em(250,mist(60,60,0),bota(t,{x:0,y:0,w:130,h:130,t0:g,de:'perto',dur:.28,sd:3},()=>em(65,60,peca(roda(54,3,2,24),C.fol,'')+certo(t,g+.2,0,0,30,{cor:C.pap,esp:15})))):'')+(t>b?em(890,60,bota(t,{x:0,y:0,w:130,h:130,t0:b,de:'perto',dur:.28,sd:4},()=>em(65,60,peca(roda(54,4,2,24),C.ver,'')+xis(t,b+.2,0,0,28,{cor:C.pap,esp:15})))):'')
   +h.map((x,i)=>t>x?em(i<3?56:690,206+(i%3)*132,bota(t,{x:0,y:0,w:540,h:112,g:[-1,1,-1.500,1,-1,1.500][i],t0:x,de:i<3?'esq':'dir',dur:.28,sd:i+4},()=>peca(corta(530,104,i+4,2),[C.ceu,C.am,C.pap,C.pap,C.am,C.ceu][i],em(20,10,e2(O.ferramenta(['relogio','encaixe','lupa','campainha','balanca','cadeado'][i],1),.840))+txt(L[i],122,68,L[i].length>18?38:42)))):'').join(''))},
// 6. um por semana
(t,s)=>{const[um]=s.d,a=s.q('pedido')-.5,b=s.q('três')-.4,c=s.q('trinta')-.5,q=suave(lim((t-b)/.6));
  return voo(t,[600,344,1.060],[b,640,344,1.035,.9])(areia()+O.madeira(604)
   +(t<b+.5?[0,1,2,3].map(i=>em(90+i*286,mist(210,-340,q),bota(t,{x:0,y:0,w:240,h:260,g:[-2,1.500,-1,2][i],t0:s.c+.03+i*.1,de:'cima',dur:.3,sd:i+4},()=>e2(O.calendario(' ',[C.ver,C.azu,C.fol,C.tom][i],60),1.760)+(t>a+.2+i*.35?em(62,96,bota(t,{x:0,y:0,w:110,h:110,t0:a+.2+i*.35,de:'perto',dur:.22,sd:i+2},()=>peca(corta(104,100,i+3,2),C.am,txt('1',52,78,80,{a:'middle'})))):'')))).join(''):'')
   +(t>a&&t<b+.3?poeTira(t,a,um,66,640,92,-1.500,'cima',{cor:C.tom,tin:C.pap,t1:b,para:'cima'}):'')
   +(t>b+.3?em(330,176,bota(t,{x:0,y:0,w:600,h:440,t0:b+.3,de:'baixo',dur:.34,sd:5},()=>O.balanca(-.9*suave(lim((t-b-.8)/.6))+Math.sin(t*3)*.06,[0,1,2].map(i=>em(-84+i*58,-66,peca(corta(50,64,i+3,2),C.pap,certo(t,b+.6+i*.15,25,32,15,{esp:9})))).join(''),t>c?em(-75,0,O.pilha(Math.min(13,Math.floor((t-c)*16)),150))+em(-40,-130,O.teia(70)):'')))
    +poeTira(t,b+.5,'3 conferidos',52,300,82,-2,'cima',{cor:C.fol,tin:C.pap})+(t>c?poeTira(t,c,'30 sem ler',52,990,82,2,'cima',{cor:C.cin,tin:C.tin}):''):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('preparar')-.35,s.q('fazer')-.35],v=s.q('laboratório')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,64,[250,330,410][i],330-i*110,[-2,1.500,-1][i],'esq',{cor:cor3[i],tin:tin3[i]}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(560,392,bota(t,{x:0,y:0,w:190,h:215,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.vigia(t,{}),.900))):''))}];
CENAS['duet-ideias-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['duet-ideias-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(604)+em(40,300,e2(O.gente({...P[1],boca:1,olha:1}),1))+em(980,310,O.celular(`<path d="M14 300H166V346H14Z" fill="#fff" stroke="${C.cin}" stroke-width="5"/><path d="M30 308V338" stroke="${C.tin}" stroke-width="7"/>`,200,390,C.pap,86)),x:()=>em(210,34,tira('O que eu',116,C.am,C.tin,4).s,-2)+em(620,160,tira('peço?',116,C.tom,C.pap,6).s,1.500)};}
