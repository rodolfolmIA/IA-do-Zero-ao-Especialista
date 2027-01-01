// Com você e por você: o painel na mesa, o Duet do lado de fora da reunião; uma ponte entre ilhas; a mesa que cai sem a quarta perna.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const ST={pele:'#b87650',cabelo:'#2a1a12',tipo:'coque',roupa:C.ver,brinco:C.pap},TI={pele:'#c98f63',cabelo:'#2b1c14',tipo:'topete',roupa:C.fol,gola:C.pap,oculos:1},FOR={pele:'#e6b08a',cabelo:'#6b4a2f',tipo:'curto',roupa:C.azu,barba:1},
 painel=(t,o={})=>O.vigia(t,{cor:C.tom,...o}),duet=(t,o={})=>O.vigia(t,o),
 aviao=(cor=C.pap)=>recorta(`<path d="M0 46Q10 30 40 34L120 40L78 0H104L172 42Q206 44 216 58Q206 70 172 72L104 112H78L120 76L44 80L20 104H2L14 66Z" fill="${cor}"/>`),
 tab=(w,h,n=5)=>lista(n,i=>`<path d="M0 ${n1(i*h/n)}H${w}V${n1((i+1)*h/n)}H0Z" fill="${i?i%2?C.pap:'#dfe9d3':'#8fb08a'}"/><path d="M${w*.06} ${n1((i+.5)*h/n)}h${n1(w*.34)}M${w*.56} ${n1((i+.5)*h/n)}h${n1(w*[.2,.3,.24,.32,.18][i%5])}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`),
 mini=(cor,x)=>peca(corta(160,128,5,1.600),C.pap,`<path d="M0 0H160V26H0Z" fill="${cor}"/>`+x),
 APP=[()=>mini(C.azu,em(38,42,O.envelope(C.am,.560))),()=>mini(C.ver,em(46,36,O.calendario('9',C.ver,64),0,.540)),()=>mini(C.fol,em(18,40,e2(tab(310,190,4),.400)))],
 crono=(q,r)=>{const a=q*6.2832,x=Math.sin(a)*(r-18),y=-Math.cos(a)*(r-18);return recorta(`<path d="M-16 ${-r-24}H16V${-r+6}H-16Z" fill="${C.cin}"/><circle r="${r}" fill="${C.tom}"/>`)+`<circle r="${r-13}" fill="${C.pap}"/>`+(q>.985?`<circle r="${r-18}" fill="${C.am}"/>`:q>.01?`<path d="M0 0V${-(r-18)}A${r-18} ${r-18} 0 ${q>.5?1:0} 1 ${n1(x)} ${n1(y)}Z" fill="${C.am}"/>`:'')+`<path d="M0 0L${n1(x*.94)} ${n1(y*.94)}" stroke="${C.tin}" stroke-width="8" stroke-linecap="round"/><circle r="9" fill="${C.tin}"/>`},
 ilha=(cor=C.fol)=>recorta(`<path d="M0 190Q34 40 130 6Q226 40 260 190Z" fill="${cor}"/>`)+`<path d="M70 120q20-34 52-42M150 96q34 20 44 56" stroke="#000" stroke-opacity=".16" stroke-width="9" fill="none" stroke-linecap="round"/>`;
CENAS['duet-escritorio-teoria']=[
// 1. com você na mesa, por você na porta da reunião
(t,s)=>{const L=s.d,X=1290,cl=s.q('Claude')-.4,ou=s.q('outro')-.6,cu=s.q('cuidasse')-.35,en=s.q('enquanto')-.5,re=s.q('reunião')-.25,J=i=>{const a=t*3.200+i*2.094;return[X+800+Math.cos(a)*150,232-Math.abs(Math.sin(a))*120+40]},a=anda(t,[[en-.3,0],[en,1],[re,1],[re+.22,0]]);if(t>re+.15)ev(re+.2,'clique',.9);
  return areia()+voo(t,[664,344,1.120],[s.c+.3,640,344,1.050,1.800],[ou-.1,X+640,344,1.040,.9])(O.madeira(604)+em(1500,0,O.madeira(604))
   +em(70,296,quem(t,'teoria',1.060))+em(470,226,O.note(tab(600,340,6)+(t>cl?`<path d="M398 0H600V340H398Z" fill="${C.mar}"/>`+em(418,anda(t,[[cl,300],[cl+.3,74]]),painel(t,{olha:-1}),0,.820):''),600,340,C.pap,41))+poeTira(t,cl+.15,L[0],84,800,76,-2,'cima',{cor:C.tom,tin:C.pap})
   +em(X+70,244,O.porta(t<re?a:0,C.mad))+(t>en&&t<re+.05?em(anda(t,[[en,X-210],[re,X+104]]),250,O.anda(t,{...ST,pisca:pisca(t)},'',0),0,.720):'')+(t>re+.05?em(X+70,244,O.porta(a,C.mad)):'')+em(X+64,190,tira('reunião',50,C.pet,C.pap,4).s,-2)
   +[0,1,2].map(i=>{const[x,y]=J(i);return em(x-50,y-20,O.calendario(['15','28','30'][i],C.ver,58),Math.sin(t*4+i*2)*14,.860)}).join('')+em(X+680,330,duet(t,{olha:0}),Math.sin(t*6.400)*3,1.200)+poeTira(t,cu,L[1],84,X+470,62,2,'cima',{cor:C.am}))},
// 2. dois jeitos, um time
(t,s)=>{const L=s.d,ti=s.q('time')-.4,pa=s.q('painel')-.35,ol=s.q('olhando')-.6,du=s.q('Duet')-.35,en=s.q('entre')-.5,so=s.q('sozinho')-.4,ch=s.q('chama')-.35,de=s.q('decisão')-.6,T=[en,en+.55,en+1.100,en+1.650],P=[[706,286],[886,208],[1066,292],[886,208]],
   [hx,hy]=t>en?pulo(t,T,[[760,360],...P].slice(0,5).map((p,i)=>i?p:P[0]).slice(1).concat([P[1]]).slice(0,4),.42,56):[0,0],px=anda(t,[[pa,400],[pa+.5,330]]),py=anda(t,[[pa,300],[pa+.5,262]]),pz=anda(t,[[pa,1.200],[pa+.5,.840]]),dx=t>en+.4?hx:anda(t,[[pa,660],[pa+.6,886],[en,886],[en+.4,P[0][0]]]),dy=t>en+.4?hy:anda(t,[[pa,300],[pa+.6,208],[en,208],[en+.4,P[0][1]]]);
  return verde()+voo(t,[620,344,1.160],[pa-.1,640,344,1.035,.8])(O.madeira(604)
   +(t>pa?bota(t,{x:46,y:190,w:470,h:330,t0:pa,de:'esq',dur:.34,sd:5},()=>O.janela(460,320,{barra:C.fol,sd:91},tab(286,262,5)+`<path d="M286 0H460V272H286Z" fill="${C.mar}"/>`)):'')
   +em(px,py,painel(t,{olha:t>pa?-1:1}),t>ti&&t<ti+.5?-6:0,pz)+poeTira(t,pa,L[0],80,250,74,-2,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x:424,y:356,w:240,h:260,t0:ol,de:'baixo',dur:.3,sd:4},()=>gente(t,ST,{olha:t>ch?1:-1,boca:t>de+.3?1:0},.860))
   +[0,1,2].map(i=>bota(t,{x:[690,870,1050][i],y:[460,382,466][i],w:170,h:140,g:[-2,1,-1][i],t0:pa+.35+i*.1,de:'baixo',dur:.28,sd:i+3},APP[i])).join('')
   +em(dx,dy,duet(t,{olha:t<pa?-1:t>ch?-1:0,alerta:t>ch?1:0}),t>ti&&t<ti+.5?6:0,t<pa?1.200:anda(t,[[pa,1.200],[pa+.6,.760]]))+poeTira(t,du,L[1],80,970,54,2,'cima',{cor:C.am})
   +(t>ti&&t<pa+.3?poeTira(t,ti,'um time',66,640,150,-2,'perto',{cor:C.am,t1:pa-.05,para:'cima'}):'')
   +(t>ch?em(1108,150,O.sino(C.am,Math.sin(t*16)*18),0,.860):'')
   +salta(t,de-.35,.6,[960,300],[636,250],110,()=>O.balao('e agora?',240,44,C.pap,C.tin,'esq',5),{gira:0}))},
// 3. a ponte entre as ilhas
(t,s)=>{const L=s.d,po=s.q('ponte')-.4,le=s.q('lê')-.6,T=[s.q('e-mail')-.3,s.q('agenda')-.3,s.q('planilhas')-.3],cr=s.q('cruza')-.4,av=s.q('avisa')-.55,ti=s.q('conta')-.3,t2=s.q('TI')-.5,li=s.q('liberar')-.35,X=[400,716,1032],np=Math.floor((t-po)/.9*27),rx=anda(t,[[le,70],[T[0],X[0]-62],[T[1]-.45,X[0]-62],[T[1],X[1]-62],[T[2]-.45,X[1]-62],[T[2],X[2]-62]]),
   ab=t<ti?anda(t,[[le-.3,0],[le,1]]):anda(t,[[ti,1],[ti+.3,0],[li,0],[li+.3,1]]),
   it=[()=>O.envelope(C.am,1),()=>e2(O.calendario('9',C.ver,64),.920),()=>e2(peca(corta(330,210,4,1.600),C.pap,tab(330,210,4)),.460)];
  return claro()+voo(t,[560,330,1.120],[le-.2,640,344,1.035,.8],[ti-.05,330,344,1.330,.8])(`<path d="M-900 452H3000V1500H-900Z" fill="#5f9fb0"/>`+lista(16,i=>`<path d="M${-60+i*96+Math.round(Math.sin(t*1.600+i)*12)} ${486+(i*37)%104}q16-14 32 0t32 0" stroke="#cfe7ec" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>`)
   +X.map((x,i)=>em(x-130,276,ilha([C.fol,'#7d9a6c',C.fol][i]))).join('')
   +X.map((x,i)=>em(x-76,[178,160,186][i]+(t>T[i]&&t<T[i]+.35?-Math.sin((t-T[i])/.35*3.1416)*34:0),it[i]())).join('')
   +em(-320,430,recorta(`<path d="M0 0H536L560 40L530 300H0Z" fill="${C.mad}"/><path d="M0 0H536L546 22H0Z" fill="${C.fol}"/>`))
   +lista(27,i=>i<np?`<path d="M${232+i*38} ${430+(i%2)*2}h34v20h-34z" fill="${i%2?'#b87a4a':C.mad}" stroke="${C.mae}" stroke-width="3"/>`+(i%4===1?`<path d="M${244+i*38} 450v84h12v-84z" fill="${C.mae}"/>`:''):'')
   +em(rx,294,duet(t,{olha:t<T[2]?1:0,alerta:t>av?1:0}),Math.sin(t*9)*(t>le&&t<T[2]?2.500:0),.620)
   +poeTira(t,po+.3,L[0],76,anda(t,[[le-.2,640],[le+.4,200]]),72,-2,'cima',{cor:C.tom,tin:C.pap,t1:le-.1,para:'cima'})
   +T.map((h,i)=>poeTira(t,h,L[i+1],56,X[i],514,[-2,1.500,-1.500][i],'baixo',{cor:[C.ceu,C.pap,C.am][i]})).join('')
   +risca(t,cr,.5,[[X[0],170],[560,96],[X[1],150],[880,90],[X[2],176]],{cor:C.ver,esp:12,s:4})+(t>av?em(1150,206,O.sino(C.am,Math.sin(t*17)*18),0,.860):'')
   // a cancela e a TI
   +(t>po+.9?em(226,300,recorta(`<path d="M0 0H26V136H0Z" fill="${C.tin}"/>`))+`<g transform="translate(240 322) rotate(${n1(-62*ab)})">`+em(-14,-22,O.faixa(190,'',9))+`</g>`:'')
   +bota(t,{x:-6,y:216,w:200,h:230,t0:t2,de:'baixo',dur:.3,sd:7},()=>gente(t,TI,{olha:1,boca:t>li?0:2},.820))+poeTira(t,t2+.15,'a TI libera',56,74,134,-2,'cima',{cor:C.am})+certo(t,li+.2,520,350,44,{esp:22}))},
// 4. quatro pernas
(t,s)=>{const L=s.d,T=[s.q('Quando')-.35,s.q('Onde')-.3,s.q('entregar')-.55,s.q('limite')-.35],se=s.q('Sem')-.1,cf=s.q('confusão')-.4,fo=s.q('fornecedor')-.7,qt=s.q('quatro')-.35,X=[190,420,650,880],q=suave(lim((t-se-.25)/.28)),g=q*9+(t>se+.5?Math.sin((t-se)*16)*1.500*Math.max(0,1-(t-se-.5)*2):0);if(t>se)ev(se+.45,'carimbo',.9);
  return rosa()+voo(t,[560,344,1.120],[T[3]-.2,640,344,1.035,.8])(O.madeira(604)
   +X.map((x,i)=>`<path d="M${x} 306H${x+84}L${x+74} 604H${x+10}Z" fill="none" stroke="#c08f7d" stroke-width="6" stroke-dasharray="16 12" stroke-dashoffset="${n1(-t*26%28)}" opacity="${t<qt+i*.16?0:i===3&&t>se?1:t>T[i]+.2?0:1}"/>`+(t>T[i]?em(i===3?anda(t,[[se,0],[se+.35,210]]):0,i===3?anda(t,[[se,0],[se+.35,330]]):0,em(x+42,455,em(-42,-150,recorta(`<path d="M0 0H84L74 300H10Z" fill="${[C.pet,C.azu,C.fol,C.tom][i]}"/>`)),i===3&&t>se?suave(lim((t-se)/.35))*64:0,i===3||t<T[i]+.3?Math.max(.1,volta(lim((t-T[i])/.28))):1)):'')+(i<3||t<se+.05?poeTira(t,T[i]+.05,L[i],58,x+42,[396,452,396,452][i],[-2,1.500,-1.500,2][i],'baixo',{cor:[C.ceu,C.am,C.pap,C.ros][i]}):'')).join('')
   +`<g transform="rotate(${n1(g)} 690 300)">`+em(130,anda(t,[[s.c-.1,-120],[s.c+.3,258]]),peca(corta(920,50,5,2),C.mad,''))+em(mist(420,520,q),anda(t,[[s.c+.5,-220],[s.c+.85,92]])-(t>qt&&t<qt+.35?Math.sin((t-qt)/.35*3.1416)*40:0),duet(t,{olha:t<T[0]?(t*1.300|0)%2?1:-1:0,alerta:t>se?1:0}),q*6,.740)+(t<se+.35?em(700,anda(t,[[s.c+.9,-140],[s.c+1.200,160]]),O.envelope(C.am,1),0):'')+poeTira(t,s.c+.2,'rotina',60,290,176,-2,'cima',{cor:C.pap})+`</g>`
   +salta(t,se+.35,.7,[720,210],[1080,214],120,()=>O.envelope(C.am,1),{gira:360})
   +bota(t,{x:1000,y:330,w:250,h:280,t0:fo-.5,de:'dir',dur:.3,sd:6},()=>gente(t,FOR,{olha:-1,boca:4},.960))+poeTira(t,cf,'confusão!',82,930,72,-4,'perto',{cor:C.ver,tin:C.pap}))},
// 5. o que continua com você
(t,s)=>{const L=s.d,X=1290,an=s.q('Anexar')-.4,en=s.q('enviar')-.15,fe=s.q('Fechar')-.4,pr=s.q('prazo')-.55,mi=s.q('minutos')-.5,ol=s.q('olha')-.25,ca=s.q('cada')-.4,w=(t>ol&&t<ol+.55)||t>s.fim-.9;if(t>en)ev(en,'papel',.8);
  return verde()+voo(t,[820,344,1.150],[an-.1,640,344,1.035,.8],[pr,X+640,344,1.035,.9])(O.madeira(604)+em(1500,0,O.madeira(604))
   +em(890,292,quem(t,'teoria',1.060))+(t<an+.5?em(anda(t,[[an,200],[an+.4,-260]]),346,duet(t,{olha:1}),0,1.120)+[0,1,2].map(i=>em(anda(t,[[s.c+.3,430],[s.q('você')-.1,690]])+i*16,470-i*26,O.folha(150,110,{linhas:2,y0:44,passo:28,sd:i+3,m:16}),[-3,2,-2][i])).join(''):'')+poeTira(t,s.q('continua')-.35,'com você',92,500,110,-2,'cima',{cor:C.am,t1:an+.15,para:'cima'})
   +(t>an?(t<en?bota(t,{x:90,y:200,w:230,h:290,g:-3,t0:an,de:'baixo',dur:.28,sd:4},()=>O.folha(220,280,{tit:'carta',linhas:6,y0:76,passo:30})+em(150,-22,recorta(`<path d="M6 60V22Q6 2 24 2Q42 2 42 22V86Q42 104 28 104Q14 104 14 86V36" fill="none" stroke="#8d8a82" stroke-width="9"/>`))):salta(t,en,1,[120,300],[720,-170],60,()=>aviao(C.pap),{gira:-28,fica:0})):'')+poeTira(t,an,L[0],58,290,76,-2,'cima',{cor:C.ceu})
   +(t>en+.1&&t<en+.9?em(anda(t,[[en,60],[en+.25,190]]),anda(t,[[en,640],[en+.25,430]]),O.aceno('#b87650',C.ver),12,1.100):'')
   +bota(t,{x:520,y:170,w:300,h:390,g:2,t0:fe,de:'baixo',dur:.3,sd:5},()=>e2(O.contrato('acordo',{assina:t>fe+.9?1:0}),1.160))+poeTira(t,fe,L[1],64,690,68,2,'cima',{cor:C.am})+(t>fe+.3?em(anda(t,[[fe+.3,760],[fe+.55,566],[fe+1,700],[fe+1.300,770]]),anda(t,[[fe+.3,620],[fe+.55,520],[fe+1,508],[fe+1.300,540]]),O.escreve('#b87650',C.ver,C.tom),0,.800):'')
   +em(X,0,em(40,300,quem(t,'teoria',1.040))+em(452,420,crono(1-lim((t-mi)/2.600),104),t>mi+2.600&&t<mi+2.900?Math.sin(t*60)*6:0)+poeTira(t,mi,L[2],72,400,196,-3,'cima',{cor:C.tom,tin:C.pap})
     +em(690,356,duet(t,{dorme:w?0:1}),0,1.080)+(w?'':[0,1,2].map(i=>txt('z',884+i*30,366-i*34-(t*22+i*9)%18,44+i*14,{cor:C.pet})).join(''))+em(1080,236,O.relogio(9+(t-pr)*1.700,120))+poeTira(t,ca,'a cada poucas horas',52,960,62,2,'cima',{cor:C.pap})))},
// 6. fecho
fecho(claro,'teoria',['Duet','limite'],[322,262,280],58,'contrato',(t,o)=>bota(t,{x:430,y:404,w:170,h:200,g:-4,t0:o,de:'baixo',dur:.28,sd:4},()=>e2(O.contrato('contrato',{assina:1}),.600))+bota(t,{x:620,y:430,w:130,h:140,g:4,t0:o+.3,de:'cima',dur:.28,sd:5},()=>O.calendario('ok',C.fol,58))+certo(t,o+.7,762,440,36,{esp:18}))];
CENAS['duet-escritorio-teoria'].vira={1:'baixo',2:'esq',3:'dir',4:'baixo',5:'esq'};
capa('duet-escritorio-teoria',()=>verde()+O.madeira(604),['Com você',132,32,32,C.tom,C.pap,-1.500],['e por você',122,300,186,C.am,C.tin,1.500],()=>em(54,352,painel(1,{olha:1}),0,1.120)+em(292,352,duet(1,{olha:-1}),0,1.120)+em(890,326,quem(1,'teoria',1.060)));}
