// As regras do Vasco: três listas, o teste da conta trocada, a tinta com limite e a faxina do mês.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z);
CENAS['duet-seguranca-exemplo']=[
// 1. posso?
(t,s)=>{const[ds,ps]=s.d,a=s.q('pergunta')-.4,b=s.q('regras')-.6,c=s.q('susto')-.7;
  return voo(t,[520,344,1.070],[b-.2,640,344,1.035,.9])(claro()+O.madeira(604)
   +em(80,300,bota(t,{x:0,y:0,w:270,h:310,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>e2(O.vigia(t,{olha:1}),1.300)))
   +(t<a+.2?[0,1].map(i=>em(420+i*170,150,bota(t,{x:0,y:0,w:150,h:160,g:i?4:-4,t0:s.c+.15+i*.15,t1:a,para:'cima',de:'cima',dur:.26,sd:i+3},()=>O.calendario('sem '+(i+1),[C.azu,C.ver][i],40)))).join(''):'')
   +(t>a?[0,1,2].map(i=>{const t0=a+i*.45;return t>t0?em([300,360,420][i],[230,158,86][i],bota(t,{x:0,y:0,w:400,h:150,g:[-2,2,-1][i],t0,de:'perto',dur:.24,sd:i+4},()=>O.balao(i?'posso?':ps,[390,230,200][i],46,[C.pap,C.ceu,C.am][i],C.tin,'esq'))):''}).reverse().join(''):'')
   +em(880,262,bota(t,{x:0,y:0,w:330,h:345,t0:s.c+.3,de:'dir',dur:.34,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.100)))
   +(t>b?em(590,370,bota(t,{x:0,y:0,w:240,h:230,g:-4,t0:b,de:'baixo',dur:.28,sd:5},()=>peca(corta(230,220,7,2),C.pap,txt('regras',115,62,50,{a:'middle',cor:C.tom})+(t>c?txt('?',115,190,130,{a:'middle',cor:C.ver}):[0,1,2].map(i=>`<path d="M30 ${100+i*38}H${[190,160,178][i]}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`).join(''))))):''))},
// 2. as três listas
(t,s)=>{const L=s.d,h=[s.q('pode')-.4,s.q('antes')-.7,s.q('faz')-.5],k=s.q('bancário')-.4,X=[46,446,846],cor=['#c9dcb4',C.am,'#e9a497'],I=[['lapis','relogio','livro'],['envelope','interfone','balanca'],['cofre']];
  return voo(t,[460,344,1.070],[h[1],645,344,1.030,.9])(areia()+O.madeira(618)
   +X.map((x,i)=>em(x,64,bota(t,{x:0,y:0,w:386,h:540,g:[-1,1,-1][i],t0:s.c+.03+i*.13,de:'baixo',dur:.32,sd:i+4},()=>peca(corta(378,526,i+6,2),t>h[i]?cor[i]:C.pap,t>h[i]?txt(L[i],189,84,64,{a:'middle'}):txt(String(i+1),189,330,220,{a:'middle',cor:C.cin}))))).join('')
   +[0,1].map(i=>t>h[i]+.3?[0,1,2].map(j=>t>h[i]+.3+j*.25?em(X[i]+50,176+j*128,bota(t,{x:0,y:0,w:290,h:110,t0:h[i]+.3+j*.25,de:'perto',dur:.22,sd:j+3,mudo:j%2},()=>O.ferramenta(I[i][j],1)+`<path d="M126 ${52}H${[270,236,256][(i+j)%3]}" stroke="${C.tin}" stroke-opacity=".4" stroke-width="16" stroke-linecap="round"/>`)):'').join(''):'').join('')
   +(t>h[2]+.3?em(936,190,bota(t,{x:0,y:0,w:210,h:150,t0:h[2]+.3,de:'cima',dur:.26,sd:5},()=>e2(O.envelope(C.pap,1),1.340))):'')+(t>k?em(930,360,bota(t,{x:0,y:0,w:230,h:130,t0:k,de:'baixo',dur:.26,sd:6},()=>peca(corta(220,120,7,2),C.pap,txt('conta',110,48,38,{a:'middle',f:'l'})+txt('0000-0',110,98,48,{a:'middle',cor:C.azu}))))+xis(t,k+.4,1040,410,96,{esp:26}):''))},
// 3. o teste
(t,s)=>{const[pg,rp]=s.d,a=s.q('fornecedor')-.8,b=s.q('parar')-.5,c=s.q('telefone')-.4,d=s.q('antigo')-.5,q4=s.c+.1;
  return voo(t,[440,344,1.080],[b-.2,640,344,1.035,.9])(rosa()+O.madeira(618)
   +(t<a?[0,1,2,3].map(i=>t>q4+i*.3?em(110+i*190,210,bota(t,{x:0,y:0,w:180,h:220,g:[-3,2,-2,3][i],t0:q4+i*.3,t1:a-.1,para:'cima',de:'baixo',dur:.26,sd:i+4},()=>peca(corta(168,206,i+5,2),[C.ceu,C.am,'#c9dcb4',C.ros][i],txt('caso',84,60,40,{a:'middle',f:'l'})+txt(String(i+1),84,168,110,{a:'middle'})))):'').join(''):'')
   +(t>a?em(56,88,O.recado(t,'eu',pg,760,{z:44,n:Math.floor((t-a)*26)})):'')+(t>b?em(56,350,O.recado(t,'Duet',rp,760,{z:44,n:Math.floor((t-b)*24),cor:C.pap})):'')
   +(t>c-.3?em(900,110,bota(t,{x:0,y:0,w:300,h:220,t0:c-.3,de:'dir',dur:.28,sd:5},()=>peca(corta(290,200,6,2),C.pap,em(24,36,O.ferramenta('interfone',1.160))+txt('número',150,84,34,{f:'l'})+txt('antigo',150,132,42,{cor:C.fol}))))+certo(t,d,1166,306,38,{esp:17}):'')
   +(t>d+.3?em(900,356,bota(t,{x:0,y:0,w:300,h:200,t0:d+.3,de:'dir',dur:.28,sd:6},()=>peca(corta(290,184,7,2),C.pap,em(14,40,e2(O.envelope(C.am,1),.880))+txt('número',160,80,36,{f:'l'})+txt('novo',160,134,50,{cor:C.ver}))))+xis(t,d+.7,1176,534,36,{esp:16}):''))},
// 4. a compra pequena
(t,s)=>{const[ti,at,ap]=s.d,a=s.q('tinta')-.4,b=s.q('cento')-.5,c=s.q('achou')-.4,d=s.q('pagamento')-.3,e=s.q('aprovei')-.4,f=s.q('cartão')-.4,pz=t>e+.5;
  return voo(t,[400,344,1.090],[c-.2,640,344,1.035,.9])(claro()+O.madeira(604)
   +em(90,256,bota(t,{x:0,y:0,w:330,h:350,t0:s.c+.05,de:'cima',dur:.32,sd:4},()=>recorta(`<path d="M0 60L60 0H300V340H0Z" fill="${C.tin}"/><path d="M0 60H240V340H0Z" fill="#3b3f4a"/>`)+`<path d="M26 120H214V250H26Z" fill="${C.pap}"/>`+txt('tinta',120,182,54,{a:'middle'})+txt('preta',120,232,44,{a:'middle',f:'l'})))+(t>a+.3?poeTira(t,a+.3,ti,46,300,92,-2,'cima',{cor:C.ceu}):'')
   +(t>b?em(296,214,bota(t,{x:0,y:0,w:300,h:130,g:6,t0:b,de:'perto',dur:.26,sd:5},()=>peca(corta(290,120,6,3),C.am,['até R$ 180','com frete'].map((l,i)=>txt(l,145,54+i*46,i?36:46,{a:'middle',cor:i?C.tin:C.ver})).join('')))):'')
   +(t>c?em(650,70,bota(t,{x:0,y:0,w:290,h:530,t0:c,de:'baixo',dur:.34,sd:6},()=>O.celular(txt('total',130,56,40,{a:'middle',f:'l'})+txt('R$ 168',130,126,66,{a:'middle',cor:C.azu})+`<path d="M24 160H236" stroke="${C.cin}" stroke-width="5"/>`+(t>d?`<path d="M20 ${pz?306:300}H240V${pz?386:380}H20Z" fill="${pz?C.fol:C.am}" stroke="${C.tin}" stroke-width="4"/>`+txt(pz?'aprovado':ap,130,(pz?6:0)+354,46,{a:'middle',cor:pz?C.pap:C.tin}):'')+(t>e+.9?certo(t,e+.9,130,230,40,{esp:18}):''),280,530,C.pap,88))):'')
   +(t>e-.3&&t<f?em(mist(1100,862,suave(lim((t-e+.3)/.5))),396,bota(t,{x:0,y:0,w:300,h:150,t0:e-.3,t1:f-.1,para:'dir',de:'dir',dur:.3,sd:3},()=>O.dedo('#d9a07c',C.pet))):'')
   +(t>f?em(970,210,bota(t,{x:0,y:0,w:270,h:180,g:5,t0:f,de:'dir',dur:.28,sd:5},()=>recorta(`<path d="M16 0H244Q260 0 260 16V144Q260 160 244 160H16Q0 160 0 144V16Q0 0 16 0Z" fill="${C.tom}"/>`)+`<path d="M0 30H260V62H0Z" fill="${C.tin}"/><path d="M22 84H74V120H22Z" fill="${C.am}"/>`+txt('1 uso',238,136,46,{a:'end',cor:C.pap}))):''))},
// 5. a faxina
(t,s)=>{const L=s.d,a=s.q('faxina')-.5,h=[s.q('releio')-.4,s.q('desconecto')-.4,s.q('encerro')-.4],X=[70,460,850],vx=t<h[0]?mist(-120,500,suave(lim((t-a)/.9))):t<h[1]?X[0]+120:t<h[2]?X[1]+120:X[2]+120;
  return voo(t,[460,344,1.070],[h[0],640,344,1.035,.9])(rosa()+O.madeira(604)
   +em(70,196,bota(t,{x:0,y:0,w:300,h:390,t0:s.c+.04,de:'baixo',dur:.32,sd:4},()=>peca(corta(290,380,6,2),C.pap,txt('regras',145,68,52,{a:'middle',cor:C.tom})+[0,1,2,3].map(i=>`<path d="M34 ${120+i*60}H${[236,206,248,190][i]}" stroke="${t>h[0]+.5&&i===2?C.ver:C.cin}" stroke-width="15" stroke-linecap="round"/>`).join(''))))+(t>h[0]?em(210+Math.sin(t*4)*24,mist(300,480,lim((t-h[0])/1.300)),O.lupa(58,'','dx')):'')
   +em(470,260,bota(t,{x:0,y:0,w:200,h:240,t0:s.c+.16,de:'baixo',dur:.32,sd:5},()=>e2(O.tomada(C.pap),1.160)))+em(mist(590,668,suave(lim((t-h[1]-.3)/.5))),314,`<g transform="scale(-1 1) translate(-150 0)">${O.plugue(t>h[1]+.3?C.cin:C.am,150)}</g>`)
   +em(1020,376,bota(t,{x:-130,y:-130,w:260,h:260,t0:s.c+.28,de:'baixo',dur:.32,sd:6},()=>`<g transform="translate(130 130) rotate(${n1(t<h[2]+.3?t*90%360:(h[2]+.3)*90%360)})"><path d="M0 -96A96 96 0 1 1 -83 -48" fill="none" stroke="${t>h[2]+.3?C.cin:C.fol}" stroke-width="30" stroke-linecap="round"/><path d="M-122 -60L-46 -84L-66 -8Z" fill="${t>h[2]+.3?C.cin:C.fol}"/></g>`))+(t>h[2]+.3?xis(t,h[2]+.3,1020,376,70,{esp:22}):'')
   +(t>a&&t<h[0]+.3?em(mist(-160,1300,suave(lim((t-a)/Math.max(.8,h[0]-a)))),170,`<g transform="rotate(${n1(Math.sin(t*15)*9+8)} 60 60)">${e2(O.vassoura(C.tom),1.160)}</g>`):'')
   +h.map((x,i)=>t>x?poeTira(t,x,L[i],[46,52,54][i],[215,610,1040][i],96,[-2,1.500,-1][i],'cima',{cor:[C.ceu,C.am,C.ver][i],tin:i===2?C.pap:C.tin}):'').join(''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('teste')-.35,s.q('faxina')-.35],v=s.q('modelo')-.4;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[290,360,310][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(580,400,bota(t,{x:0,y:0,w:170,h:200,g:4,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.folha(200,250,{tit:'regras',linhas:5}),.760))):''))}];
CENAS['duet-seguranca-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['duet-seguranca-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>rosa()+O.madeira(604)+em(70,330,e2(O.vigia(1,{olha:1}),1.200))+em(930,330,e2(O.envelope(C.am,1),1.700)),x:()=>em(150,36,tira('E se pedirem para',96,C.am,C.tin,4).s,-2)+em(290,160,tira('trocar a conta?',104,C.tom,C.pap,6).s,1.500)};}
