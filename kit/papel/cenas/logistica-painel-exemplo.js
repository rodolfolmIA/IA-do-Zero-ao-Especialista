// Uma sexta-feira, duas luzes acesas. Primeiro a informação, depois o aviso.
{const BP={pele:'#8a5535',cabelo:'#1d120c',tipo:'curto',roupa:C.fol,barba:'#1d120c'};
const luz2=(t,i,z=1)=>em(0,0,O.luz(.7+Math.sin(t*6+i)*.3,[C.ver,C.am][i],txt('!',0,24,74,{a:'middle',cor:[C.pap,C.tin][i]})),0,z);
CENAS['logistica-painel-exemplo']=[
// 1. sexta, 8h07
(t,s)=>{const[a,b,c,d]=s.d,vi=s.f(1)-.15,do_=s.q('Duas')-.25,n=Math.min(12,Math.max(0,Math.floor((doze(t)-vi-.2)/.12)));
  return voo(t,[480,310,1.140],[vi,680,320,1.060,.9])(O.listras('#2e4a6b','#35568a')+O.madeira(540)
   +em(300,200,O.relogio(8.117,104))+bota(t,{x:60,y:350,w:200,h:200,t0:s.c+.1,de:'baixo',dur:.36,sd:3},()=>em(0,0,O.calendario('sex',C.tom,62),0,1.340))
   +bota(t,{x:520,y:130,w:500,h:430,t0:s.c+.2,de:'dir',dur:.42,sd:4},()=>O.note(lista(12,k=>{const r=k>9&&t>do_,x=14+(k%4)*114,y=18+Math.floor(k/4)*104;return`<path d="${corta(104,90,k+5,1.200)}" transform="translate(${x} ${y})" fill="${r?[C.ver,C.am][k-10]:n>k?C.fol:'#e6dfcf'}"/>`+txt('P-'+(309+k),x+52,y+40,26,{a:'middle',cor:n>k&&!(r&&k===11)?C.pap:C.tin})+(n>k&&!r?`<path d="M${x+38} ${y+64}l10 12 20-24" stroke="${C.pap}" stroke-width="7" fill="none" stroke-linecap="round"/>`:r?txt('!',x+52,y+80,38,{a:'middle',cor:k===11?C.tin:C.pap}):'')}),500,372,C.pap,46))
   +em(1050,mist(600,320,suave(lim((doze(t)-vi)/.45))),O.vigia(t,{olha:-1,dorme:t<vi,alerta:t>do_&&t<do_+.8}),0,1)+O.madeira(556))
   +poeTira(t,s.c+.12,a+', '+b,60,360,24,-2,'esq',{cor:C.am})+(t>do_?poeTira(t,do_+.1,d,60,850,30,2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 2. as duas luzes
(t,s)=>{const[A,B]=s.d,h=[s.c+.1,s.f(1)-.15],e=[s.q('atrasada')-.25,s.q('risco')-.35],X=[90,680];
  return voo(t,[440,320,1.140],[h[1],820,320,1.140,.8],[e[1]+.5,640,325,1,.7])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))
   +[A,B].map(([p,q,r],i)=>t>h[i]?bota(t,{x:X[i],y:90,w:510,h:450,g:[-1.500,1.500][i],t0:h[i],de:['esq','dir'][i],dur:.4,sd:i+4},()=>peca(corta(506,444,i+12,2),C.pap,txt(p,36,104,88)+txt(q,36,168,44,{f:'l'})+em(150,300,O.caixa('',C.mad),0,1.060)+(i?em(24,300,O.caminhao(0,'',C.pap),0,.2):''))+em(420,96,t>e[i]?luz2(t,i,.95):O.luz(0,C.am),0,1)):'').join(''))
   +[A,B].map((L,i)=>t>e[i]?poeTira(t,e[i],L[2],72,[330,930][i],[470,470][i],[-3,2][i],'perto',{cor:[C.ver,C.am][i],tin:[C.pap,C.tin][i]}):'').join('')},
// 3. avisar o quê?
(t,s)=>{const[a,b,c]=s.d,av=s.q('avisar')-.3,ma=s.f(1)-.1,di=s.q('dia')-.4;
  return voo(t,[560,320,1.060],[ma,680,320,1.040,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:90,y:220,w:270,h:320,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.gente({...GIRASSOL.renata,boca:t>di?3:t>av&&t<ma?1:0,olha:1,pisca:pisca(t)}),0,1.120))+O.madeira(540)
   +(t>av&&t<di+.25?bota(t,{x:470,y:170,w:640,h:200,g:-1.500,t0:av,de:'dir',dur:.36,t1:di-.1,para:'baixo',sd:5},()=>em(0,0,O.recado(t,'rascunho',b,620,{z:56,sd:4}))):'')
   +(t>di?em(620,486,O.amassado(62,C.ceu))+bota(t,{x:760,y:150,w:300,h:330,g:3,t0:di,de:'perto',dur:.3,sd:6},()=>em(0,0,O.calendario('?',C.tom,84),0,2.150)):''))
   +(t<di?poeTira(t,s.c+.15,a,62,640,34,-1.500,'esq',{cor:C.tin,tin:C.pap,t1:di-.05,para:'cima'}):poeTira(t,di+.1,c,80,640,32,-2,'perto',{cor:C.tin,tin:C.am}))},
// 4. primeiro, a transportadora
(t,s)=>{const[a,b,c]=s.d,pr=s.q('primeira')-.3,on=s.q('Onde')-.15,se=s.f(2)-.1,no=s.q('nome')-.2,va=s.q('valor')-.25;
  return voo(t,[640,320,1.020],[on,760,320,1.080,.8],[se,660,325,1.020,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))+O.pista(556,2600,0,-700)
   +bota(t,{x:40,y:300,w:460,h:260,t0:s.c+.1,de:'esq',dur:.5,sd:3},()=>em(0,72,O.caminhao(0,txt(a.split(' ')[0],212,84,66,{a:'middle',cor:C.tom})+txt(a.split(' ')[1],212,152,66,{a:'middle',cor:C.tom}),C.pap),0,.68))
   +(t>pr?bota(t,{x:540,y:126,w:680,h:330,g:.8,t0:pr,de:'dir',dur:.36,sd:5},()=>em(0,0,O.recado(t,'Renata',b,670,{z:52,n:t<on?1:Math.floor((t-on)*4.600)+2}))):''))
   +(t>se?bota(t,{x:560,y:440,w:290,h:96,g:-2,t0:se+.05,de:'baixo',dur:.3,sd:6},()=>peca(corta(290,92,8,1.700),C.tin,txt('cliente',145,61,48,{a:'middle',cor:C.pap})))+(t>no?risca(t,no+.1,.3,[[574,502],[700,480],[836,492]],{cor:C.tom,esp:15,s:3}):'')+bota(t,{x:900,y:440,w:260,h:96,g:2,t0:se+.2,de:'baixo',dur:.3,sd:7},()=>peca(corta(260,92,9,1.700),C.tin,txt('valor',130,61,48,{a:'middle',cor:C.pap})))+(t>va?risca(t,va+.1,.3,[[914,494],[1030,478],[1146,500]],{cor:C.tom,esp:15,s:4}):''):'')
   +(t>s.c+.1?poeTira(t,s.c+.2,'primeiro, a pergunta',50,290,22,-1.500,'esq',{cor:C.tin,tin:C.pap}):'')},
// 5. agora sim, o aviso
(t,s)=>{const[a,b,c]=s.d,sg=s.q('segunda-feira')-.35,ag=s.f(1)-.1,at=s.q('atrasou')-.15,re=s.f(2)-.1,ap=s.q('aprova')-.25;
  return voo(t,[640,330,1.040],[sg,560,310,1.120,.7],[ag,680,330,1.040,.8],[ap,760,380,1.080,.7])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +(t<ag+.3?bota(t,{x:460,y:130,w:360,h:400,g:-2,t0:s.c+.1,de:'cima',dur:.38,t1:ag-.03,para:'esq',sd:3},()=>peca(corta(356,392,11,1.800),C.pap,`<path d="${corta(356,96,12,1.300)}" fill="${C.tom}"/>`+txt('março',178,66,50,{a:'middle',cor:C.pap})+(t>sg?txt('1º',178,262,160,{a:'middle'})+txt('segunda',178,340,50,{a:'middle',f:'l'}):txt('?',178,290,190,{a:'middle',cor:C.cin})))):'')
   +(t>ag?bota(t,{x:80,y:210,w:270,h:320,t0:ag+.05,de:'esq',dur:.4,sd:4},()=>em(0,0,O.gente({...GIRASSOL.renata,boca:t>re?1:0,olha:1,pisca:pisca(t)}),0,1.120))+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 536)" fill="#4d6e47"/>`
     +bota(t,{x:430,y:110,w:740,h:330,g:.6,t0:ag+.1,de:'dir',dur:.38,sd:5},()=>em(0,0,O.recado(t,'para Rede Bom Preço',b,720,{z:52,n:t<at?2:Math.floor((t-at)*3.700)+3,marcas:[[5,9,s.q('segunda')]],id:'para Rede Bom Preço'})))
     +(t>re?em(840,456,O.botao(c,C.am,t>ap&&t<ap+.2?6:0,C.tin,52),-1,1.150)+em(mist(1400,1030,suave(lim((doze(t)-re)/.5))),470+(t>ap&&t<ap+.2?12:0),O.dedo('#c98a5e',C.tom),0,.95):''):''))
   +(t>sg&&t<ag?poeTira(t,sg+.2,a,66,640,28,-2,'perto',{cor:C.am,t1:ag-.05,para:'cima'}):'')},
// 6. antes de perguntar
(t,s)=>{const[a,b,c]=s.d,fi=s.q('sabendo')-.4,an=s.q('antes')-.25,ac=s.q('acalma')-.2,de=s.q('data')-.3;
  return voo(t,[560,320,1.060],[fi,620,320,1.080,.8],[ac,700,325,1.030,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +em(70,40,recorta(`<path d="M0 70H420V470H0Z" fill="${C.pet}"/><path d="M-20 40H440V96H-20Z" fill="${C.tom}"/>${lista(7,i=>`<path d="M${-20+i*66} 96h66v24q-33 26-66 0z" fill="${i%2?C.pap:C.tom}"/>`)}`)+txt(a,210,82,40,{a:'middle',cor:C.pap}))
   +em(150,236,O.gente({...BP,boca:t>ac?1:t>fi+.5?2:3,pisca:pisca(t)}),0,1.080)+O.madeira(526)
   +(t>fi?bota(t,{x:560,y:148,w:220,h:420,g:-4,t0:fi,de:'baixo',dur:.38,sd:4},()=>O.celular(em(12,40,peca(corta(146,120,5,1.200),C.fol,`<path d="M16 30H126M16 56H110M16 82H120" stroke="${C.pap}" stroke-width="9" stroke-linecap="round"/>`))+(t>fi+.8?em(26,184,peca(corta(140,64,6,1.200),C.am,`<path d="M16 32H120" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`)):''),210,400,C.pap,63)):'')
   +(t>fi+.7?bota(t,{x:810,y:130,w:360,h:170,g:2,t0:fi+.7,de:'perto',dur:.28,sd:6},()=>O.balao(b,350,48,C.pap,C.tin,'esq',5)):''))
   +(t>an?poeTira(t,an,c,58,900,30,1.500,'dir',{cor:C.fol,tin:C.pap}):'')
   +(t>de?bota(t,{x:850,y:370,w:200,h:200,g:-4,t0:de,de:'perto',dur:.28,sd:7},()=>em(0,0,O.calendario('1º',C.tom,64),0,1.420)):'')},
// 7. primeiro a informação
(t,s)=>{const[a,b,c]=s.d,h=[s.q('informação')-.6,s.q('aviso')-.5],la=s.f(1)-.1,cu=s.q('Cuidado')-.25,q=(doze(t)-la)*.9;
  return t<la+.3?voo(t,[480,320,1.080],[h[1],760,325,1.080,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
    +bota(t,{x:110,y:190,w:480,h:340,g:-2,t0:s.c+.05,de:'esq',dur:.36,t1:la-.03,para:'esq',sd:3},()=>peca(corta(476,330,8,2),C.pap,em(70,96,O.caminhao(0,'',C.mar),0,.36)+em(400,70,O.som(t,5,C.pet,40))+txt('Que dia chega?',238,280,50,{a:'middle'})))
    +(t>h[1]?bota(t,{x:690,y:190,w:480,h:340,g:2,t0:h[1],de:'dir',dur:.36,t1:la-.03,para:'dir',sd:4},()=>peca(corta(476,330,9,2),C.am,em(168,40,O.calendario('1º',C.tom,62),0,1.060)+txt('Chega na segunda',238,280,50,{a:'middle'})))+(t>h[1]+.3?seta(t,h[1]+.3,[592,350],[640,330],[690,352],{cor:C.pap,esp:14,s:4,t1:la}):''):''))
    +poeTira(t,h[0],a,56,340,64,-2,'esq',{cor:C.tin,tin:C.pap,t1:la-.05,para:'cima'})+(t>h[1]?poeTira(t,h[1]+.1,b,56,960,64,2,'dir',{cor:C.tin,tin:C.am,t1:la-.05,para:'cima'}):'')
   :voo(t,[640,325,1.040],[cu,760,330,1.080,.8])(O.listras('#2e4a6b','#35568a')+O.madeira(540)
    +bota(t,{x:120,y:170,w:420,h:350,t0:la+.05,de:'esq',dur:.4,sd:5},()=>O.note([0,1].map(i=>em(110+i*170,118,luz2(t,i,.86))).join('')+`<path d="M50 230H330" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`,430,310,C.pap,47))
    +(t>cu?bota(t,{x:700,y:140,w:360,h:400,g:3,t0:cu,de:'dir',dur:.38,sd:6},()=>em(0,0,O.calendario('?',C.ver,88),0,2.500)):''))
    +poeTira(t,la+.2,c,66,360,32,-2,'esq',{cor:C.am})+(t>s.q('ninguém')-.2?poeTira(t,s.q('ninguém')-.15,'sem confirmação',52,880,40,2,'perto',{cor:C.ver,tin:C.pap}):'')}];
CENAS['logistica-painel-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'baixo',5:'dir',6:'esq'};
CENAS['logistica-painel-exemplo'].capa={cena:1,t:s=>s.fim-.3};}
