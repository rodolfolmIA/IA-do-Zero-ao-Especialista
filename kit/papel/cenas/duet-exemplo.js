// O primeiro dia do Vasco com o Duet: a reunião esquecida, a apresentação, a página com as origens e o resumo que encolhe.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 rolo=(n,de0=0,w=330)=>peca(corta(w,n*48+24,de0+5,2),C.pap,lista(n,i=>txt(String(de0+i+1),40,50+i*48,32,{a:'middle',cor:C.tom})+`<path d="M78 ${40+i*48}H${w-40-((de0+i)*37)%110}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`));
CENAS['duet-exemplo']=[
// 1. a reunião
(t,s)=>{const[am,oq]=s.d,a=s.q('amanhã')-.5,c=s.q('cliente')-.5,d=s.q('meses')-.5,e=s.q('prometi')-1,pr=lim((t-s.c)/1.400);
  return voo(t,[400,344,1.090],[c-.1,640,344,1.035,.9])(claro()+O.madeira(604)
   +em(60,176,bota(t,{x:0,y:0,w:215,h:415,t0:s.c+.02,de:'baixo',dur:.32,sd:4},()=>e2(O.celular(em(10,70,e2(O.vigia(t,{dorme:pr<1?1:0}),.800))+`<path d="M20 290H160" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/><path d="M20 290H${n1(20+140*pr)}" stroke="${C.fol}" stroke-width="18" stroke-linecap="round"/>`,200,390,C.pap,76),1.050)))
   +(t>a?em(326,128,bota(t,{x:0,y:0,w:230,h:250,g:-2,t0:a,de:'cima',dur:.3,sd:5},()=>e2(O.calendario('10 h',C.ver,46),1.720)))+poeTira(t,a+.3,am,40,478,420,-2,'baixo',{cor:C.am}):'')
   +(t>c?em(620,100,bota(t,{x:0,y:0,w:270,h:310,g:3,t0:c,de:'perto',dur:.3,sd:6},()=>O.foto(em(20,-6,e2(O.gente({...P[3],boca:1}),.800)),'cliente',7)+(t>d?em(14,14,O.teia(120)):''))):'')
   +(t>e?em(918,262,bota(t,{x:0,y:0,w:330,h:345,t0:e,de:'dir',dur:.32,sd:7},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.080)))+em(916,70,bota(t,{x:0,y:0,w:310,h:190,t0:e+.3,de:'perto',dur:.3,sd:3},()=>recorta(`<path d="${corta(300,142,6,2,40)}" fill="${C.pap}"/>`)+`<circle cx="120" cy="164" r="12" fill="${C.pap}"/><circle cx="134" cy="190" r="8" fill="${C.pap}"/>`+['o que eu','prometi?'].map((l,i)=>txt(l,150,60+i*54,50,{a:'middle',cor:i?C.ver:C.tin})).join(''))):''))},
// 2. a apresentação
(t,s)=>{const[of,qi,oe]=s.d,a=s.q('apresentei')-.6,b=s.q('vendas')-.4,c=s.q('importa')-.6,d=s.q('clientes')-.4,e=s.q('diretora')-.4,f=s.q('esperar')-.6,g=s.q('sexta')-.4;
  return voo(t,[420,344,1.080],[f-.2,645,344,1.030,.9])(areia()+O.madeira(604)
   +em(66,140,bota(t,{x:0,y:0,w:310,h:390,t0:s.c+.02,de:'cima',dur:.34,sd:4},()=>`<g transform="rotate(${n1(Math.sin(t*2)*2)} 150 0)">${e2(O.cracha('Vasco',C.azu,42),2)}</g>`))+(t>a?poeTira(t,a,of,46,220,62,-2,'esq',{cor:C.ceu}):'')+(t>b?poeTira(t,b,'vendas',44,218,458,-3,'perto',{cor:C.am}):'')
   +(t>c?poeTira(t,c,qi,46,640,62,1.500,'cima',{cor:C.fol,tin:C.pap}):'')+(t>d?[0,1].map(i=>em(410+i*118,330,bota(t,{x:0,y:0,w:170,h:215,t0:d+i*.16,de:'baixo',dur:.28,sd:i+5},()=>e2(O.gente({...P[[0,2][i]],boca:1}),.700)))).join('')+poeTira(t,d+.3,'clientes',38,540,536,-1.500,'baixo',{cor:C.pap}):'')
   +(t>e?em(690,272,bota(t,{x:0,y:0,w:200,h:250,t0:e,de:'baixo',dur:.28,sd:6},()=>e2(O.gente({...P[1],boca:2}),.840)))+poeTira(t,e+.25,'diretora',38,800,520,2,'baixo',{cor:C.pap})+O.brilho(t,[[672,236,20],[900,262,24],[790,190,26]],C.am):'')
   +(t>f?poeTira(t,f,oe,46,1080,62,-1.500,'cima',{cor:C.cin,tin:C.tin})+em(946,330,bota(t,{x:0,y:0,w:280,h:270,t0:f+.15,de:'dir',dur:.3,sd:7},()=>em(34,20,e2(O.folha(200,250,{linhas:5}),.560),-8)+em(140,10,e2(O.folha(200,250,{linhas:5}),.560),6)+em(0,84,e2(O.caixote('depois',C.mad,40,160,C.pap),1.640)))):'')
   +(t>g?em(1034,140,bota(t,{x:0,y:0,w:170,h:180,g:3,t0:g,de:'cima',dur:.26,sd:5},()=>e2(O.calendario('sex',C.ver,54),1.200))):''))},
// 3. o achado
(t,s)=>{const[pe,ac]=s.d,a=s.q('página')-.4,b=s.q('origem')-.4,c=s.q('achado')-.6,d=s.q('prometi')-.3,e=s.q('nunca')-.4;
  return voo(t,[420,344,1.080],[a-.1,640,344,1.035,.9])(claro()+O.madeira(618)
   +em(56,92,O.recado(t,'eu',pe,690,{z:42,n:Math.floor((t-s.c-.1)*21)}))
   +em(822,64,bota(t,{x:0,y:0,w:400,h:520,g:1.500,t0:a,de:'dir',dur:.34,sd:5},()=>peca(corta(390,510,6,2),C.pap,txt('reunião',40,70,48)+[0,1,2,3,4,5].map(i=>{const w=lim((t-a-.3-i*.16)/.3);return w>0?`<path d="M40 ${128+i*62}H${n1(40+w*[220,180,232,200,160,224][i])}" stroke="${t>c&&i===3?C.ver:C.cin}" stroke-width="16" stroke-linecap="round"/>`+(t>b+i*.1?`<path d="M300 ${110+i*62}H362V${146+i*62}H300Z" fill="${[C.ceu,C.am,C.fol][i%3]}"/>`:''):''}).join(''))))
   +(t>c?em(56,360,O.recado(t,'Duet',ac,730,{z:42,n:Math.floor((t-c-.1)*23),cor:C.pap})):'')
   +(t>d?em(672,224,bota(t,{x:0,y:0,w:150,h:170,g:-4,t0:d,de:'cima',dur:.26,sd:3},()=>e2(O.calendario('ago',C.ver,50),1.060)+em(4,4,O.teia(60)))):'')
   +(t>e?em(884,420,bota(t,{x:0,y:0,w:330,h:100,g:-7,t0:e,de:'perto',dur:.22,sd:4},()=>O.marcaCarimbo('sem resposta',44,C.ver))):''))},
// 4. as origens
(t,s)=>{const L=s.d,h=[s.q('prazo')-.5,s.q('compras')-.5,s.q('participa')-.6],g=[s.q('um')-.3,s.q('planilha')-.4,s.q('convite')-.4],cor=[C.ceu,C.am,'#c9dcb4'],R=['prazo prometido','compras em queda','quem participa'];
  return voo(t,[640,344,1.090],[h[0]+.2,645,344,1.030,.9])(rosa()+O.madeira(618)
   +em(436,64,bota(t,{x:0,y:0,w:420,h:530,t0:s.c+.02,de:'cima',dur:.32,sd:4},()=>peca(corta(410,520,7,2),C.pap,txt('reunião',205,66,48,{a:'middle'})+R.map((r,i)=>`<path d="M22 ${98+i*136}H388V${216+i*136}H22Z" fill="${t>h[i]?cor[i]:'#e9e2d0'}"/>`+(t>h[i]?txt(r,205,168+i*136,40,{a:'middle'}):`<path d="M60 ${146+i*136}H330M60 ${178+i*136}H270" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)).join(''))))
   +(t>g[0]?em(90,92,bota(t,{x:0,y:0,w:230,h:160,t0:g[0],de:'esq',dur:.28,sd:3},()=>e2(O.envelope(C.am,1),1.400)))+poeTira(t,g[0]+.2,L[0],38,206,252,-2,'esq',{cor:cor[0]})+risca(t,g[0]+.3,.5,[[312,160],[390,180],[462,222]],{cor:C.ver,esp:9}):'')
   +(t>g[1]?em(910,214,bota(t,{x:0,y:0,w:320,h:190,t0:g[1],de:'dir',dur:.28,sd:4},()=>peca(corta(310,180,5,2),C.pap,`<path d="M0 0H310V36H0Z" fill="${C.fol}"/>`+[130,104,84,60,42].map((v,i)=>`<path d="M${26+i*55} ${170-v}h38V170h-38Z" fill="${i>2?C.ver:C.azu}"/>`).join(''))))+poeTira(t,g[1]+.2,L[1],38,1068,410,2,'dir',{cor:cor[1]})+risca(t,g[1]+.3,.5,[[906,312],[870,330],[826,352]],{cor:C.ver,esp:9}):'')
   +(t>g[2]?em(128,342,bota(t,{x:0,y:0,w:160,h:170,t0:g[2],de:'esq',dur:.28,sd:5},()=>e2(O.calendario('10 h',C.azu,46),1.120)))+poeTira(t,g[2]+.2,L[2],38,206,506,-1.500,'esq',{cor:cor[2]})+risca(t,g[2]+.3,.5,[[282,420],[370,440],[462,484]],{cor:C.ver,esp:9}):''))},
// 5. o resumo que encolhe
(t,s)=>{const[ms,qi]=s.d,a=s.q('longo')-.5,b=s.q('corrigi')-.5,c=s.q('cinco')-.2,d=s.q('outro')-.5,e=s.q('quatro')-.5,q=lim((t-s.c)/2.200),n=Math.max(1,Math.round(q*14)),f=lim((t-c-.3)/.8);
  return voo(t,[360,344,1.090],[b-.1,640,344,1.035,.9])(areia()+O.madeira(604)
   +(t<d+.4?em(90-(t>d?(t-d)*900:0),40,t<c+.3?rolo(n):rolo(5)+(f<1?em(f*40,264+f*f*620,em(0,0,rolo(9,5),f*16)):'')):'')
   +(t>a&&t<b?em(470,200,bota(t,{x:0,y:0,w:330,h:345,t0:a,t1:b-.1,para:'dir',de:'baixo',dur:.3,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.100))):'')
   +(t>c&&t<d?risca(t,c,.3,[[70,300],[250,304],[440,298]],{cor:C.ver,esp:10}):'')
   +(t>b?em(476,106,O.recado(t,'eu',ms,750,{z:48,n:Math.floor((t-b)*18)})):'')
   +(t>d?em(110,64,bota(t,{x:0,y:0,w:340,h:380,g:-2,t0:d+.3,de:'cima',dur:.3,sd:5},()=>peca(corta(330,370,8,2),C.pap,txt('hoje',165,62,48,{a:'middle',cor:C.tom})+[0,1,2,3].map(i=>`<path d="M104 ${116+i*64}H${290-(i*41)%70}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`+(t>e+i*.14?certo(t,e+i*.14,56,112+i*64,22,{esp:11}):`<circle cx="56" cy="${114+i*64}" r="15" fill="none" stroke="${C.cin}" stroke-width="5"/>`)).join(''))))+(t>e+.3?poeTira(t,e+.3,qi,64,720,400,-3,'perto',{cor:C.fol,tin:C.pap}):'')+em(930,336,bota(t,{x:0,y:0,w:230,h:260,t0:d+.5,de:'dir',dur:.3,sd:6},()=>e2(O.vigia(t,{olha:-1}),1.120))):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('peça')-.35,s.q('corrija')-.35],v=s.q('vez')-.7;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[320,330,345][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(560,392,bota(t,{x:0,y:0,w:190,h:215,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.vigia(t,{}),.900))):''))}];
CENAS['duet-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['duet-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(604)+em(90,330,e2(O.calendario('10 h',C.ver,46),1.720),-3)+em(900,330,O.foto(em(20,-6,e2(O.gente({...P[3],boca:1}),.800)),'cliente',7)+em(14,14,O.teia(120)),4),x:()=>em(200,34,tira('O que foi que',110,C.am,C.tin,4).s,-2)+em(390,168,tira('eu prometi?',110,C.tom,C.pap,6).s,1.500)};}
