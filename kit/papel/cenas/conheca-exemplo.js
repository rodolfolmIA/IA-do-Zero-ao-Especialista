// Uma viagem em três mensagens: Salvador, três dias, e o Claude pergunta antes de planejar.
CENAS['conheca-exemplo']=[
// 1. três dias, três mensagens
(t,s)=>{const[tres,cid,da,nome]=s.d,sa=s.q('Salvador')-.25,me=s.q('mensagens')-.5,qd=s.f(1)-.15,va=s.f(2)-.1,ax=t=>-320+(t-s.c)*300,mar=[0,1,2].map(i=>reta(`M-700 ${430+i*42}${lista(24,k=>`q30 ${k%2?14:-14} 60 0t60 0`)}`,'#bfe0e4',7,`transform="translate(${n1(Math.sin(Math.floor(t*6)*.5+i)*9)} 0)"`)).join('');
  return voo(t,[640,316,1],[va,520,316,1.03,.8])(fundo(C.ceu,em(1060,104,O.sol(58))+em(120+(t-s.c)*9,70,O.nuvem(.9))+em(760-(t-s.c)*7,150,O.nuvem(.6)))+`<path d="M-900 392H2400V1300H-900Z" fill="#4f9aa6"/>`+mar
   +`<path d="${corta(3000,600,91,5,50)}" transform="translate(-1500 520)" fill="#e9cf95"/>`
   +bota(t,{x:70,y:262,w:500,h:240,t0:s.c+.05,de:'baixo',sd:3},()=>O.casario(5,2))
   +bota(t,{x:566,y:180,w:250,h:350,t0:s.c+.2,de:'baixo',sd:5},()=>O.elevador(lim((Math.sin((t-s.c)*.9)+1)/2)))
   +bota(t,{x:950,y:270,w:200,h:300,t0:s.c+.32,de:'baixo',sd:4,mudo:1},()=>O.coqueiro(t))
   +(t<va?reta(`M${n1(ax(t)-560)} 156Q${n1(ax(t)-240)} 60 ${n1(ax(t))} 118`,C.pap,6,'stroke-dasharray="2 22"')+em(ax(t),56,O.aviao(),-6,.9):'')
   +(t<qd?poeTira(t,s.c+.3,tres,66,330,40,-2.5,'esq',{t1:qd-.1,para:'cima'})+poeTira(t,sa,cid,104,560,120,1.5,'perto',{cor:C.tom,tin:C.pap,t1:qd-.1,para:'cima'}):'')
   +[0,1,2].map(i=>bota(t,{x:880+i*118,y:166+i*24,w:110,h:100,g:[-6,3,8][i],t0:me+i*.16,de:'cima',dur:.3,t1:va,para:'cima',sd:i+7},()=>O.balao(String(i+1),104,56,[C.pap,C.am,C.pap][i],C.tin,i%2?'dir':'esq',i+4))).join('')
   +poeTira(t,qd,da,96,440,96,-2,'perto',{t1:va-.05,para:'cima'})
   +bota(t,{x:800,y:170,w:300,h:305,z:1.36,t0:va,de:'dir',dur:.5,sd:3},()=>busto('exemplo',t))+poeTira(t,va+.35,nome,110,430,120,-2.5,'esq',{cor:C.tin,tin:C.pap}))},
// 2. a primeira mensagem, e as perguntas dele
(t,s)=>{const[ped,q1,q2]=s.d,lu=s.q('lugar')-.1,te=s.q('tempo')-.1,co=s.q('companhia')-.1,re=s.f(1)-.05,ch=s.q('chutar')-.1,p1=s.f(2)-.1,p2=s.f(3)-.1;
  return voo(t,[640,316,1.04],[re,640,316,1,.6],[p1,560,311,1.04,.7],[p2,760,311,1.04,.8])(fundo(C.mar,pontos('#d5bf92',-60,-60,40,30,21,8)+`<path d="${corta(3000,500,72,3)}" transform="translate(-900 500)" fill="#dcc79a"/>`)
   +bota(t,{x:210,y:t<re?150:44,w:860,h:180,g:-1,t0:s.c+.08,de:'baixo',sd:3},()=>O.recado(t,'Você',ped,860,{z:46,n:Math.floor((t-s.c-.3)*9),marcas:[[4,4,lu],[1,2,te],[5,9,co]]}))
   +(t>ch-.4&&t<p1?bota(t,{x:540,y:290,w:200,h:200,t0:ch-.4,de:'cima',dur:.4,t1:p1-.1,para:'baixo',sd:6},recorta(`<g transform="translate(20 30) rotate(-10)"><path d="M0 0H130V130H0Z" fill="${C.pap}"/>${[[30,30],[100,30],[65,65],[30,100],[100,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="${C.tin}"/>`).join('')}</g>`))+xis(t,ch+.1,626,390,84,{esp:22,s:4}):'')
   +bota(t,{x:150,y:290,w:480,h:240,g:-1.5,t0:p1,de:'esq',dur:.36,sd:5},()=>O.recado(t,'Claude',q1,480,{z:42,n:Math.floor((t-p1-.1)*7)})+em(330,96,recorta(`<path d="M0 96L130 14V96Z" fill="${C.cin}"/>${[0,1,2,3].map(i=>`<path d="M${18+i*28} ${82-i*18}l24-15" stroke="${C.pap}" stroke-width="5"/>`).join('')}<path d="M8 62L96 8" stroke="${C.ver}" stroke-width="7" stroke-linecap="round"/><path d="M96 8l-22 2m22-2l-10 20" stroke="${C.ver}" stroke-width="7" stroke-linecap="round" fill="none"/>`)))
   +bota(t,{x:690,y:290,w:480,h:240,g:1.6,t0:p2,de:'dir',dur:.36,sd:7},()=>O.recado(t,'Claude',q2,480,{z:42,n:Math.floor((t-p2-.1)*7)})+em(300,82,O.guardasol(),6,.36)+em(384,92,O.casario(1,1),-2,.44)))},
// 3. a segunda mensagem, e o plano nasce no mapa
(t,s)=>{const[ped,l1,l2,l3,parte,p1,p2]=s.d,re=s.q('responde')-.3,r1=s.f(1)-.15,r2=s.q('História')-.1,pl=s.f(2)-.1,h=[s.q('Pelourinho')-.2,s.q('Almoço')-.25,s.q('Porto')-.45],P=[[330,250],[900,330],[1500,250]],q=lim((doze(t)-h[0]-.35)/1.5),q2=lim((doze(t)-h[1]-.1)/.9),q3=lim((doze(t)-h[2]+.55)/1),R='M-300 330C-60 200 120 190 330 250S700 420 900 330S1290 170 1500 250';
  const cx=t<h[1]?mist(-260,330,suave(q)):t<h[2]-.55?mist(330,900,suave(q2)):mist(900,1500,suave(q3)),cy=t<h[1]?mist(300,250,suave(q)):t<h[2]-.55?mist(250,330,suave(q2))+Math.sin(q2*3.14)*34:mist(330,250,suave(q3))-Math.sin(q3*3.14)*30;
  return voo(t,[640,-640,1],[pl,430,316,1,.8],[h[1]-.1,820,316,1.02,.8],[h[2]-.5,1410,316,1.02,1])(fundo('#e3d3a6',[[-200,60,220],[180,470,150],[640,120,190],[1180,520,170],[1240,60,130],[60,560,120]].map(([x,y,r],i)=>em(x,y,`<path d="${roda(r,i+4,14,16)}" fill="${i%2?'#cfe0b4':'#d8c48d'}"/>`)).join('')+`<path d="M1750-900Q1560 60 1690 330T1500 1500H3400V-900Z" fill="#4f9aa6"/><path d="M1750-900Q1560 60 1690 330T1500 1500" stroke="${C.pap}" stroke-width="16" fill="none"/>`)+`<path d="M-2600-1600H5400V-250H-2600Z" fill="${C.pet}"/>`
   +[p1,p2].map((x,i)=>bota(t,{x:190+i*470,y:-900+i*14,w:420,h:120,g:[-2,1.6][i],t0:s.c+.08+i*.16,de:i?'dir':'esq',sd:i+4},()=>O.recado(t,'Claude',x,420,{z:40,sd:i+5})+certo(t,[r1+.5,r2+1.2][i],392,54,30,{esp:14,s:i+2}))).join('')+bota(t,{x:240,y:-660,w:800,h:200,g:-1,t0:re,de:'baixo',sd:3},()=>O.recado(t,'Você',ped,800,{z:52,n:t<r2?Math.floor((t-r1)*4)>2?2:Math.floor((t-r1)*4):2+Math.floor((t-r2)*4.4)}))
   +reta(R,C.pap,40)+reta(R,C.cin,30)+reta(R,C.pap,5,'stroke-dasharray="22 20"')
   +bota(t,{x:80,y:22,w:500,h:230,t0:h[0],de:'cima',dur:.4,sd:4},()=>O.casario(4,1))+em(330,250,t>h[0]+.2?bota(t,{x:-40,y:-110,w:80,h:110,t0:h[0]+.2,de:'cima',dur:.3,sd:3,mudo:1},em(40,110,O.alfinete(C.ver,1))):'')
   +(t>h[0]?poeTira(t,h[0]+.15,l1,58,330,300,-2,'baixo')+(t>s.q('alta')-.1?mao(parte,330,424,50,C.ver,-3):''):'')
   +bota(t,{x:788,y:76,w:220,h:180,t0:h[1],de:'cima',dur:.36,sd:6},()=>em(110,96,O.prato()))+(t>h[1]?poeTira(t,h[1]+.12,l2,58,900,384,2,'baixo'):'')
   +bota(t,{x:1310,y:-20,w:110,h:270,t0:h[2],de:'cima',dur:.36,sd:7},()=>O.farol(t))+bota(t,{x:1540,y:40,w:200,h:260,t0:h[2]+.16,de:'dir',dur:.36,sd:8,mudo:1},()=>em(0,0,O.guardasol(),4,.86))+(t>h[2]?bota(t,{x:1700,y:-40,w:150,h:150,t0:h[2]+.1,de:'cima',dur:.6,sd:2,mudo:1},em(75,75,O.sol(46,C.tom)))+poeTira(t,h[2]+.12,l3,58,1500,306,-1.6,'baixo'):'')
   +(t>h[0]+.3?em(cx-86,cy-84,O.carro((t-s.c)*300,C.tom),0,.5):''))},
// 4. o que confirmar antes de ir
(t,s)=>{const[ped,a,b,c,av,des]=s.d,pe=s.f(1)-.1,tq=s.q('terceira')-.1,sb=s.q('sabe')-.1,h=[s.q('museus')-.55,s.q('Elevador')-.2,s.q('reserva')-.15],ev_=s.f(3)-.05,de=s.q('desatualizados')-.6;
  const D=[()=>em(74,76,O.relogio(9+lim((t-h[0])/2.5)*8,60)),()=>em(18,6,O.elevador(lim((Math.sin((t-h[1])*2)+1)/2)),0,.4),()=>em(18,34,O.ferramenta('caixapostal',.01))+em(40,8,O.celular(`<path d="M0 0H90V160H0Z" fill="${C.ceu}"/><circle cx="30" cy="44" r="16" fill="${C.fol}"/><path d="M23 44l6 6 10-12" stroke="${C.pap}" stroke-width="5" fill="none"/><path d="M8 80h46M8 98h34" stroke="${C.pet}" stroke-width="6"/>`,78,140))];
  return voo(t,[640,316,1.05],[pe,640,316,1,.6],[ev_,640,330,1.03,.7])(fundo(C.pet,pontos('#285f6a',-60,-60,42,30,21,8)+`<path d="${corta(3000,500,73,3)}" transform="translate(-900 520)" fill="${C.noi}"/>`)
   +[0,1,2].map(i=>bota(t,{x:300+i*250,y:i===2&&t>tq?150:190,w:180,h:180,z:i===2&&t>tq?1.25:1,g:[-5,3,4][i],t0:s.c+.05+i*.12,de:'cima',dur:.3,t1:pe-.1,para:'cima',sd:i+7},()=>O.balao(String(i+1),180,96,i===2&&t>tq?C.am:C.pap,C.tin,i%2?'dir':'esq',i+4))).join('')+(t<pe?risca(t,sb,.7,laco(890,226,150,130,7,1.5),{cor:C.tom,esp:16,s:4}):'')
   +bota(t,{x:180,y:t<h[0]-.2?190:34,w:920,h:150,g:-1,t0:pe-.05,de:'baixo',sd:3},()=>O.recado(t,'Você',ped,920,{z:48,n:Math.floor((t-pe)*6)}))
   +[a,b,c].map((x,i)=>bota(t,{x:120+i*360,y:204,w:320,h:270,g:[-2.5,1.5,-1.5][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.36,sd:i+4},()=>peca(corta(320,262,i+40,2),[C.pap,C.am,C.pap][i],em(88,20,D[i]())+txt(x,160,230,35,{a:'middle'}),0)+fita(160,0,[-4,3,-3][i])+`<path d="M22 22h44v44h-44z" fill="none" stroke="${C.tin}" stroke-width="6"/>`+certo(t,h[i]+.55,48,42,24,{esp:12,s:i+3}))).join('')
   +(t>ev_?bota(t,{x:250,y:500,w:780,h:90,g:-1.2,t0:ev_+.1,de:'baixo',dur:.34,sd:9},()=>{const r=tira(av,46,C.tom,C.pap,9);return em(390-r.w/2,0,r.s)}):'')
   +(t>de?bota(t,{x:850,y:226,w:330,h:110,g:-9,t0:de,de:'perto',dur:.26,sd:5},O.marcaCarimbo(des,56)):''))},
// 5. três cartões-postais, e a sua viagem
(t,s)=>{const[a,b,c,seu]=s.d,h=[s.q('Diga')-.2,s.q('Responda')-.25,s.q('peça')-.25],pd=s.f(3)-.1,tr=s.q('Troque')-.1;
  const D=[()=>`<rect width="340" height="210" fill="${C.ceu}"/>`+em(20,20,O.sol(1),0,.01)+em(10,34,O.casario(3,3),0,.8)+em(236,64,O.alfinete(C.ver,.01))+em(284,150,O.alfinete(C.ver,.9)),()=>`<rect width="340" height="210" fill="${C.ros}"/>`+em(28,24,O.balao('?',120,64,C.pap,C.tin,'esq',4))+em(176,70,O.balao('!',120,64,C.am,C.tin,'dir',5)),()=>`<rect width="340" height="210" fill="${C.fol}"/>`+em(60,22,O.folha(180,180,{sd:8,linhas:0,x:[0,1,2].map(i=>`<path d="M22 ${34+i*48}h26v26h-26z" fill="none" stroke="${C.tin}" stroke-width="5"/><path d="M64 ${48+i*48}h84" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`).join('')}))+[0,1,2].map(i=>certo(t,h[2]+.35+i*.2,94,68+i*48,14,{esp:9,s:i+2,mudo:i})).join('')];
  return voo(t,[640,316,1],[pd,640,330,1,.6])(fundo(C.am,pontos('#e8ab00',-60,-60,42,32,21,8))
   +[a,b,c].map((x,i)=>bota(t,{x:62+i*392,y:t>pd?20:86,w:376,h:340,g:[-4,2.5,-2][i],t0:h[i],de:['esq','cima','dir'][i],dur:.4,sd:i+3},()=>peca(corta(376,330,i+50,1.6),C.pap,`<clipPath id="post${i}"><path d="M18 18H358V228H18Z"/></clipPath><g clip-path="url(#post${i})"><g transform="translate(18 18)">${D[i]()}</g></g>`+quebra(x,38,330,`700 38px ${TIT}`).map((l,k,z)=>txt(l,188,288+(k-(z.length-1)/2)*40,38,{a:'middle'})).join(''),0))).join('')
   +(t>tr?poeTira(t,tr,seu,72,640,404,-2,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>pd+.2?[140,1140].map((x,i)=>seta(t,pd+.3+i*.15,[x,396],[x+(i?20:-20),476],[x,574],{cor:C.tin,esp:16,s:i+4,ponta:44})).join(''):''))}];
CENAS['conheca-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'baixo'};
CENAS['conheca-exemplo'].capa={cena:0,t:s=>s.q('mensagens')+.5};
