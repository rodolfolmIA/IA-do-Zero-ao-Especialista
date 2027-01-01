// Quem lê o e-mail e age por você: os três grupos do semáforo, a ordem escondida, o lugar da senha e o freio.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu}];
CENAS['duet-seguranca-teoria']=[
// 1. onde ficam os limites
(t,s)=>{const[le,ag]=s.d,a=s.q('age')-.4,b=s.q('limites')-.8;
  return voo(t,[560,344,1.060],[b-.2,640,344,1.035,.8])(claro()+O.madeira(604)
   +em(500,280,bota(t,{x:0,y:0,w:280,h:320,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.vigia(t,{olha:t>a?1:-1}),1.380)))
   +[0,1,2].map(i=>{const k=(t*.55+i/3)%1;return em(mist(60,480,k),mist(200,330,k*k)+i*16,`<g opacity="${n1(Math.min(1,(1-k)*5,k*6))}">${e2(O.envelope([C.am,C.ceu,C.pap][i],1),.760)}</g>`)}).join('')+poeTira(t,s.c+.3,le,54,290,92,-2,'cima',{cor:C.ceu})
   +(t>a?[0,1,2].map(i=>{const k=((t-a)*.7+i/3)%1;return t-a>i*.4?em(mist(790,1230,k),mist(360,190,k)+i*18,`<g opacity="${n1(Math.min(1,(1-k)*5,k*6))}">${e2(O.ferramenta(['carimbo','lapis','caixapostal'][i],1),.960)}</g>`):''}).join('')+poeTira(t,a,ag,54,1000,92,2,'cima',{cor:C.am}):'')
   +(t>b?risca(t,b,1,laco(640,440,226,176,4),{cor:C.ver,esp:14})+txt('?',640,n1(236+Math.sin(t*6)*8),150,{a:'middle',cor:C.ver}):''))},
// 2. os três grupos
(t,s)=>{const L=s.d,h=[s.q('sozinho')-.4,s.q('antes')-.4,s.q('nunca')-.4],g=[s.q('enviar')-.2,s.q('apagar')-.2,s.q('pagar')-.2],m=s.q('move')-.3,c=s.q('compra')-.3,k=t>h[2]?0:t>h[1]?1:t>h[0]?2:-1;
  return voo(t,[420,344,1.080],[h[1],640,344,1.035,.9])(areia()+O.madeira(618)
   +em(70,66,bota(t,{x:0,y:0,w:210,h:530,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>e2(O.semaforo(k),1.580)))
   +[2,1,0].map((p,i)=>{const y=[420,248,76][i];return em(320,y,bota(t,{x:0,y:0,w:900,h:166,t0:s.c+.15+i*.1,de:'dir',dur:.3,sd:i+5},()=>peca(corta(890,156,i+6,2),t>h[i]?['#c9dcb4',C.am,'#e9a497'][i]:C.pap,t>h[i]?txt(L[i],34,i===2?98:98,60):`<path d="M40 80H${[420,480,360][i]}" stroke="${C.cin}" stroke-width="22" stroke-linecap="round"/>`)))}).join('')
   +(t>h[0]+.4?em(740,436,bota(t,{x:0,y:0,w:110,h:130,t0:h[0]+.4,de:'perto',dur:.24,sd:3},()=>e2(O.folha(200,250,{linhas:6,y0:40}),.520)))+em(850,446,bota(t,{x:0,y:0,w:100,h:100,t0:h[0]+.6,de:'perto',dur:.24,sd:4},()=>O.ferramenta('lapis',1))):'')
   +g.map((x,i)=>t>x?em(776+i*146,272,bota(t,{x:0,y:0,w:110,h:110,t0:x,de:'perto',dur:.24,sd:i+3},()=>i===2?em(-16,104,O.moedas(4)):i===1?e2(O.lixeira(),.620):O.ferramenta('envelope',1.050))):'').join('')
   +(t>m?em(630,104,bota(t,{x:0,y:0,w:330,h:100,t0:m,de:'perto',dur:.24,sd:5},()=>em(0,92,O.moedas(3))+`<path d="M136 56H192M176 38L194 56L176 74" stroke="${C.tin}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+em(206,92,O.moedas(3))))+xis(t,m+.35,796,156,52,{esp:18}):'')+(t>c?em(1000,92,bota(t,{x:0,y:0,w:170,h:130,t0:c,de:'perto',dur:.24,sd:6},()=>peca(corta(150,118,4,2),C.pap,`<path d="M16 92L50 62L82 76L132 24" stroke="${C.fol}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)))+xis(t,c+.35,1076,152,52,{esp:18}):''))},
// 3. a ordem escondida
(t,s)=>{const[or,tx,lc]=s.d,a=s.q('e-mail')-.5,b=s.q('ordem')-.4,c=s.q('tratar')-.4,d=s.q('leia')-.5,q=suave(lim((t-b)/.6));
  return voo(t,[400,344,1.090],[c-.2,640,344,1.035,.9])(rosa()+O.madeira(604)
   +em(90,300,bota(t,{x:0,y:0,w:470,h:300,g:t<b?Math.sin(t*9)*1.600:0,t0:s.c+.05,de:'cima',dur:.34,sd:4},()=>e2(O.envelope(C.am,1),3)))
   +(t>b?em(76,mist(330,130,q),bota(t,{x:0,y:0,w:520,h:260,g:-2,t0:b,de:'baixo',dur:.26,sd:5},()=>peca(corta(510,250,5,2),C.pap,quebra(or,50,440,`700 50px ${TIT}`).map((l,i)=>txt(l,255,104+i*57,50,{a:'middle',cor:C.ver})).join(''))))+em(236,mist(300,70,q),e2(O.disfarce(),.860)):'')
   +(t>c-.5?em(830,300,bota(t,{x:0,y:0,w:270,h:310,t0:c-.5,de:'dir',dur:.32,sd:6},()=>e2(O.vigia(t,{olha:-1}),1.300))):'')+(t>c?poeTira(t,c,tx,48,940,206,-2,'perto',{cor:C.fol,tin:C.pap}):'')
   +(t>d?poeTira(t,d,lc,60,930,92,2,'cima',{cor:C.tom,tin:C.pap})+em(640+Math.sin(t*4)*10,300,O.lupa(70,'','ds')):''))},
// 4. a senha
(t,s)=>{const[sf,pl]=s.d,a=s.q('lugar')-.4,h=[s.q('link')-.3,s.q('mensagem')-.3,s.q('e-mail')-.4],g=s.q('golpe')-.4;
  return voo(t,[380,344,1.090],[h[0]-.3,640,344,1.035,.9])(claro()+O.madeira(618)
   +em(130,66,bota(t,{x:0,y:0,w:290,h:530,t0:s.c+.03,de:'baixo',dur:.34,sd:4},()=>O.celular(em(62,34,e2(O.vigia(t,{}),.660))+`<path d="M22 220H238V290H22Z" fill="#fff" stroke="${t>a?C.fol:C.cin}" stroke-width="7"/>`+lista(6,i=>t>a+.2+i*.1?`<circle cx="${50+i*32}" cy="255" r="10" fill="${C.tin}"/>`:'')+em(74,330,e2(O.tranca(t>a?0:1),1.120)),280,530,C.pap,87)))
   +(t>a?poeTira(t,a+.2,sf,46,620,88,-1.500,'esq',{cor:C.fol,tin:C.pap,t1:h[0]+.1,para:'cima'})+certo(t,a+.5,440,330,50,{esp:20}):'')
   +h.map((x,i)=>t>x?em(620+i*206,196,bota(t,{x:0,y:0,w:200,h:190,g:[-4,2,5][i],t0:x,de:'dir',dur:.28,sd:i+4},()=>i===0?peca(corta(180,130,4,2),C.pap,txt('www...',90,82,46,{a:'middle',cor:C.azu})+`<path d="M34 98H146" stroke="${C.azu}" stroke-width="6"/>`):i===1?O.balao('senha?',190,46,C.ceu,C.tin,'esq'):e2(O.envelope(C.am,1),1.240))+xis(t,x+.35,90,70,58,{esp:20})):'').join('')
   +(t>g?poeTira(t,g,pl,72,900,400,-3,'perto',{cor:C.ver,tin:C.pap}):''))},
// 5. o freio
(t,s)=>{const L=s.d,h=[s.q('corrija')-.4,s.q('pause')-.4,s.q('desconecte')-.5],m=s.q('cuidado')-.3,g=s.q('guardado')-.6,p=t>h[1]+.5&&t<h[1]+1.100?1:0;
  return voo(t,[460,344,1.080],[h[0],640,344,1.035,.9])(areia()+O.madeira(618)
   +[0,1,2].map(i=>em([50,450,850][i],70,bota(t,{x:0,y:0,w:380,h:t>m?300:330,g:[-1,1,-1][i],t0:s.c+.04+i*.12,de:'cima',dur:.3,sd:i+4},()=>peca(corta(370,312,i+6,2),t>h[i]?[C.ceu,'#c9dcb4',C.ros][i]:C.pap,t>h[i]?txt(L[i],185,282,48,{a:'middle'}):txt(String(i+1),185,214,180,{a:'middle',cor:C.cin}))))).join('')
   +(t>h[0]?em(150,96,bota(t,{x:0,y:0,w:180,h:190,t0:h[0],de:'perto',dur:.26,sd:3},()=>e2(O.folha(200,250,{linhas:6,y0:40}),.700)))+risca(t,h[0]+.4,.4,[[166,168],[220,160],[276,170]],{cor:C.ver,esp:10})+em(mist(150,262,lim((t-h[0]-.4)/.4)),88,O.ferramenta('lapis',1)):'')
   +(t>h[1]?em(525,90,bota(t,{x:0,y:0,w:300,h:270,t0:h[1],de:'perto',dur:.26,sd:4},()=>e2(O.emergencia(p),.740))):'')
   +(t>h[2]?em(880,112,bota(t,{x:0,y:0,w:170,h:200,t0:h[2],de:'perto',dur:.26,sd:5},()=>e2(O.tomada(C.pap),.860)))+em(mist(1030,1070,suave(lim((t-h[2]-.4)/.4))),150,`<g transform="scale(-1 1) translate(-150 0)">${O.plugue(C.tom,120)}</g>`):'')
   +(t>m?em(300,414,bota(t,{x:0,y:0,w:170,h:200,t0:m,de:'baixo',dur:.28,sd:6},()=>e2(O.pote('lido',C.ceu,.400+.5*lim((t-g)/.6),40),.820)))+(t>g?poeTira(t,g,L[3],58,760,452,-2,'dir',{cor:C.ver,tin:C.pap}):''):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('escreva')-.35,s.q('saiba')-.35],v=s.q('testa')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[310,355,320][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(500,402,bota(t,{x:0,y:0,w:200,h:205,t0:v,de:'baixo',dur:.28,sd:5},()=>em(0,0,busto('exemplo',t,0),0,.660))):''))}];
CENAS['duet-seguranca-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['duet-seguranca-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(604)+em(60,330,e2(O.vigia(1,{olha:1}),1.200))+em(1040,262,e2(O.semaforo(1),1.040)),x:()=>em(190,34,tira('Até onde',116,C.am,C.tin,4).s,-2)+em(400,160,tira('ele vai?',116,C.tom,C.pap,6).s,1.500)};}
