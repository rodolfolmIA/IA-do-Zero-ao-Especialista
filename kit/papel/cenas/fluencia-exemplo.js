// O relatório bonito dos bolos: a conta refeita mostra que 30 eram bolos, e não por cento.
{const conf=()=>fundo('#f0c9b8',pontos('#e6b7a3',-60,-60,44,32,21,8)),VR='#d8452b',moldura=(w,h,x='')=>peca(corta(w,h,9,2),C.mos,`<path d="M16 16H${w-16}V${h-16}H16Z" fill="${C.pap}"/>`+x),
 selo=()=>recorta(`<path d="M-26 30L-44 104L-14 88L0 112L14 88L44 104L26 30Z" fill="${C.ver}"/><path d="${roda(52,4,5,16)}" fill="${C.am}"/>`)+`<path d="M0-30L9-10L31-8L14 7L20 29L0 17L-20 29L-14 7L-31-8L-9-10Z" fill="${C.pap}"/>`,
 // quem confere: fileiras de bolos, três por andar
 torre=(t,t0,n,x,y,dt,z=.44,cor=()=>C.ros)=>lista(n,i=>t>t0+i*dt?bota(t,{x:x+(i%3)*264*z,y:y-(Math.floor(i/3)+1)*198*z,w:260*z,h:190*z,t0:t0+i*dt,de:'cima',dur:.22,sd:i,mudo:i%3>0},()=>em(0,0,O.bolo(cor(i)),0,z)):'');
CENAS['fluencia-exemplo']=[
// 1. perfeito demais
(t,s)=>{const[ti,tx,q1]=s.d,a=s.q('perfeito')-.3,b=s.q('erro')-.35,c=s.q('Você')-.3;
  return voo(t,[520,344,1.070],[b,640,344,1.030,.9])(conf()+O.madeira(572)
   +bota(t,{x:170,y:60,w:640,h:500,g:-1,t0:s.c+.02,de:'cima',dur:.4,sd:4},()=>moldura(640,490,txt(ti,60,104,60,{cor:C.ver})+`<path d="M60 126H420" stroke="${C.ver}" stroke-width="6"/>`+quebra(tx,44,520,`600 44px ${LEG}`).map((l,i)=>txt(l,60,196+i*62,44,{f:'l'})).join('')))
   +(t>a?bota(t,{x:740,y:66,w:110,h:160,t0:a,de:'perto',dur:.26,sd:6},()=>em(55,55,selo(),0,1.150)):'')
   +(t>b?em(...(()=>{const k=(t-b)*1.500;return[mist(920,430,.5+.5*Math.cos(k)),280+Math.sin(k*2)*70]})(),O.lupa(84,'','l1')):'')
   +(t>c?poeTira(t,c,q1,58,980,96,3,'cima',{cor:C.am}):''))},
// 2. os dados certos, em bolos
(t,s)=>{const[m1,b1,m2,b2]=s.d,a=s.q('Cento',0)-.3,b=s.q('Cento',1)-.3;
  return voo(t,[640,350,1.040],[a-.3,420,350,1.080,.8],[b-.2,760,344,1.030,.9])(conf()+O.madeira(560)
   +(t<a+.3?poeTira(t,s.c+.2,'dados certos',78,600,240,-2,'perto',{cor:'#cfe3c9',t1:a-.1,para:'cima'})+(t<a?certo(t,s.q('certos')-.1,880,290,48,{esp:20}):''):'')
   +torre(t,a,12,180,560,.085,.4)+(t>a+.2?poeTira(t,a+.2,m1,56,338,160,-2,'esq',{cor:C.ceu})+bota(t,{x:526,y:300,w:200,h:130,t0:a+.3,de:'dir',dur:.3,sd:3,mudo:1},()=>txt(conta(t,a+.2,1.200,0,120),100,80,96,{a:'middle'})+txt('bolos',100,124,42,{a:'middle',f:'l'})):'')
   +torre(t,b,15,740,560,.075,.4)+(t>b+.2?poeTira(t,b+.2,m2,56,898,80,2,'dir',{cor:C.am})+bota(t,{x:1096,y:300,w:200,h:130,t0:b+.3,de:'dir',dur:.3,sd:5,mudo:1},()=>txt(conta(t,b+.2,1.200,0,150),92,80,96,{a:'middle'})+txt('bolos',92,124,42,{a:'middle',f:'l'})):''))},
// 3. a guarda baixa
(t,s)=>{const[c3,pc]=s.d,a=s.q('bonito')-.3,b=s.q('cresceram')-.25,d=s.f(1)+.1,e=s.q('baixa')-.2;
  return voo(t,[470,340,1.120],[d,700,344,1.040,.9])(conf()+O.madeira(572)
   +bota(t,{x:130,y:92,w:680,h:380,g:-1,t0:s.c+.03,de:'esq',dur:.38,sd:4},()=>moldura(680,370,(t>b?marca(t,b,56,128,470,84,{cor:C.am}):'')+txt('As vendas',60,104,62)+txt(c3,60,192,74,{cor:t>b?C.ver:C.tin})+lista(2,i=>`<path d="M60 ${256+i*40}h${[460,300][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)))
   +(t>a?bota(t,{x:746,y:66,w:110,h:160,t0:a,de:'perto',dur:.26,sd:6},()=>em(55,55,selo(),0,1.100)):'')
   +(t>d?bota(t,{x:850,y:190,w:330,h:380,t0:d,de:'baixo',dur:.4,sd:7},()=>em(0,0,O.vigia(t,{dorme:t>e+.3?1:0,olha:-1}),t>e+.3?-5:0,1.620)):'')
   +(t>e+.5?['z','z','Z'].map((z,i)=>t>e+.5+i*.28?mao(z,1120+i*42,210-i*50-((doze(t)*16+i*9)%18),52+i*22,C.tin,8):'').join(''):'')
   +(t>e+.3?poeTira(t,e+.3,pc,56,430,500,-3,'esq',{cor:C.pap}):''))},
// 4. a conta refeita
(t,s)=>{const[l1,l2,v]=s.d,a=s.q('são')-.2,b=s.q('Trinta')-.3,c=s.q('zero')-.4,n=(l,h0,h1)=>l.slice(0,Math.ceil(l.length*lim((t-h0)/(h1-h0))));
  return voo(t,[520,344,1.080],[b-.1,700,344,1.050,.9])(O.quadriculado()
   +torre(t,s.c+.05,15,70,574,.03,.36,i=>i>11&&t>a?C.ver:C.ros)
   +(t>a?risca(t,a+.2,.5,laco(212,248,176,62,3,1.200),{cor:C.ver,esp:10}):'')
   +(t>s.q('conta')-.3?bota(t,{x:470,y:150,w:700,h:120,t0:s.q('conta')-.3,de:'cima',dur:.01,sd:3,mudo:1},()=>mao(n(l1,s.q('De')-.1,s.q('mais')+.1),0,90,84,C.azu,-1,'start')):'')
   +(t>s.q('De')?risca(t,s.q('De'),s.q('mais')-s.q('De'),[[470,270],[700,266],[900,271],[1060,266]],{cor:C.azu,esp:4,mudo:0}):'')
   +(t>b?bota(t,{x:470,y:300,w:260,h:290,g:-3,t0:b,de:'baixo',dur:.38,sd:7},()=>em(0,0,O.calculadora(t>c+.4?v:t>s.q('cento')?'30÷120':'30',t>c+.4?50:38),0,1.060)):'')
   +(t>c?bota(t,{x:740,y:350,w:480,h:120,t0:c,de:'cima',dur:.01,sd:5,mudo:1},()=>mao('= 0,25',0,96,120,C.ver,-2,'start'))+sublinha(t,c+.9,742,478,330,{cor:C.ver,dupla:1}):''))},
// 5. vinte e cinco, e não trinta
(t,s)=>{const[e,ce,bo,pc]=s.d,a=s.q('vinte')-.35,b=s.q('não')-.15,c=s.f(1)-.1,d=s.q('bolos')-.3,f=s.q('porcentagem')-.4;
  return voo(t,[640,344,1.050],[c-.1,640,350,1.030,.8])(conf()
   +(t<c+.34?(t>a?bota(t,{x:120,y:130,w:560,h:320,t0:a,t1:c,para:'esq',de:'perto',dur:.28,sd:4},()=>em(0,0,tira(ce,230,C.fol,C.pap,5).s,-3)):'')+bota(t,{x:770,y:190,w:400,h:230,t0:s.c+.05,t1:c,para:'dir',de:'dir',dur:.34,sd:5},()=>em(0,0,tira(e,160,C.pap,C.tin,6).s,3))+(t>b&&t<c+.1?xis(t,b,970,312,150,{cor:C.ver,esp:26}):''):'')
   +(t>c+.1?bota(t,{x:220,y:128,w:340,h:400,t0:c+.1,de:'esq',dur:.36,sd:6},()=>em(0,0,O.bolo(C.ros),0,1.300)):'')
   +(t>d?bota(t,{x:640,y:130,w:500,h:120,t0:d,de:'dir',dur:.34,sd:7},()=>tira(bo,92,C.am,C.tin,5).s)+certo(t,d+.4,1180,190,34,{esp:16}):'')
   +(t>f?bota(t,{x:640,y:330,w:560,h:120,t0:f,de:'dir',dur:.34,sd:8},()=>tira(pc,80,C.pap,C.tin,6).s)+risca(t,f+.4,.4,[[640,392],[800,376],[980,396],[1180,380]],{cor:C.ver,esp:16}):''))},
// 6. o pedido que mostra a conta
(t,s)=>{const[L1,L2]=s.d,a=s.q('Mostre')-.35,b=s.q('marque')-.35;
  return voo(t,[640,344,1.060],[b-.1,660,344,1.030,.9])(O.cortica()
   +poeTira(t,s.c+.12,'Mude o pedido',72,640,62,-2,'cima',{cor:C.tin,tin:C.am})
   +(t>a?bota(t,{x:150,y:190,w:470,h:330,g:-3,t0:a,de:'esq',dur:.36,sd:4},()=>O.bilhete(L1.join(' '),460,320,C.am,{z:78}))+bota(t,{x:452,y:410,w:120,h:150,t0:a+.3,de:'baixo',dur:.3,sd:8,mudo:1},()=>em(0,0,O.calculadora('25%'),6,.640)):'')
   +(t>b?bota(t,{x:690,y:190,w:470,h:330,g:3,t0:b,de:'dir',dur:.36,sd:5},()=>O.bilhete(L2.join(' '),460,320,C.ceu,{z:66}))+(t>b+.8?em(1080,470,bota(t,{x:-60,y:-60,w:120,h:120,t0:b+.8,de:'perto',dur:.24,sd:2},()=>em(60,60,peca(roda(56,5,2),C.ver,txt('?',0,30,86,{a:'middle',cor:C.pap}))))):''):''))},
// 7. dez segundos, e o que ele não sabe
(t,s)=>{const[co,dz,ns]=s.d,a=s.q('conferir')-.2,b=s.f(1)+.1,q=suave(lim((t-a)/1.300));
  return voo(t,[590,330,1.080],[b-.2,660,350,1.030,.9])(conf()
   +bota(t,{x:110,y:104,w:780,h:150,t0:s.c+.03,de:'esq',dur:.36,sd:4},()=>O.recado(t,'Claude',co,760,{z:56}))
   +(t>a?em(985,190,bota(t,{x:-96,y:-96,w:192,h:192,t0:a,de:'dir',dur:.3,sd:5},()=>em(96,96,O.atraso(92,C.fol)+`<path d="M0 0L${n1(Math.sin(q*1.047)*58)} ${n1(-Math.cos(q*1.047)*58)}" stroke="${C.ver}" stroke-width="9" stroke-linecap="round"/>`)))+(t>a+.5?poeTira(t,a+.5,dz,48,985,t>b?262:290,-2,'baixo',{cor:C.am}):''):'')
   +(t>a+.9?certo(t,a+.9,826,150,32,{esp:16}):'')
   +(t>b?bota(t,{x:230,y:340,w:820,h:220,t0:b,de:'baixo',dur:.38,sd:6},()=>O.recado(t,'Claude',ns,800,{z:62,cor:C.am,id:'Claude'})):''))},
// 8. desconfie, meça, assine
(t,s)=>{const L=s.d,h=[s.q('Desconfie'),s.q('Meça'),s.q('assine')].map((x,i)=>x-.3),S=[[820,500],[850,452],[872,512],[906,464],[930,508],[970,470],[1000,504],[1070,478]],a=h[2]+.2,q=lim((t-a)/.9),i=Math.min(6,Math.floor(q*7)),k=q*7-i;
  return voo(t,[600,344,1.050],[h[2]-.2,660,344,1.030,.8])(conf()+O.madeira(584)
   +bota(t,{x:740,y:80,w:420,h:480,g:2,t0:s.c+.05,de:'dir',dur:.38,sd:4},()=>moldura(420,470,txt('Junho',56,92,56,{cor:C.ver})+(t>h[1]+.3?txt('25%',56,186,84,{cor:C.fol})+certo(t,h[1]+.5,300,156,30,{esp:14}):txt('30%',56,186,84))+lista(3,j=>`<path d="M56 ${236+j*38}h${[300,270,180][j]}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`)+`<path d="M56 430H360" stroke="${C.tin}" stroke-width="5"/>`))
   +L.map((x,j)=>t>h[j]?poeTira(t,h[j],x,62,390,130+j*140,[-2,1.500,-1][j],'esq',{cor:[C.am,C.ceu,C.tom][j],tin:j===2?C.pap:C.tin}):'').join('')
   +(t>a?risca(t,a,.9,S,{cor:C.azu,esp:9})+(t<a+1.300?em(mist(S[i][0],S[i+1][0],k)-14,mist(S[i][1],S[i+1][1],k)-22,O.escreve('#ecb48c',C.azu),0,.9):''):''))}];
CENAS['fluencia-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir',7:'dir'};
CENAS['fluencia-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>conf()+O.madeira(590)+lista(6,i=>em(50+(i%3)*130,590-(Math.floor(i/3)+1)*98,O.bolo(C.ros),0,.480))+lista(9,i=>em(840+(i%3)*130,590-(Math.floor(i/3)+1)*98,O.bolo(C.ros),0,.480)),x:()=>em(250,44,tira('Cresceu 30%?',104,C.am,C.tin,4).s,-2)+em(330,196,tira('Faça a conta',84,C.tom,C.pap,6).s,1.500)};}
