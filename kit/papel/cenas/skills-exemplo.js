// Toda sexta o mesmo relatório, até ele escrever a receita uma vez. A skill acorda com a frase dele e ainda pergunta.
{const tarde=()=>fundo('#f2cda0',pontos('#e8bd88',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 rel=(sd=3,w=230,h=290)=>O.folha(w,h,{linhas:0,sd,x:`<path d="M24 28H${w-70}" stroke="${C.ver}" stroke-width="16" stroke-linecap="round"/>`+[60,100,76].map((a,i)=>`<path d="M${30+i*58} ${190-a}h38V190h-38z" fill="${[C.ceu,C.am,C.tom][i]}"/>`).join('')+`<path d="M24 218H${w-28}M24 246H${w-80}" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`});
CENAS['skills-exemplo']=[
// 1. a mesma folha, toda sexta
(t,s)=>{const[sx,mr]=s.d,a=s.q('escrevia')-.3,b=s.q('mesmo')-.35,c=s.q('cansar')-.3,n=Math.floor(lim((t-a)/2.400)*7);
  return voo(t,[420,344,1.110],[a,660,344,1.050,1],[c,640,344,1.040,.6])(tarde()+O.madeira(598)
   +bota(t,{x:70,y:70,w:190,h:190,t0:s.c+.06,de:'cima',dur:.3,sd:3},()=>em(0,0,O.calendario(sx.slice(0,3),C.ver,46),-4,1.260))+em(420,160,bota(t,{x:-80,y:-80,w:160,h:160,t0:s.c+.2,de:'perto',dur:.28,sd:4},()=>em(80,80,O.relogio(16.500+lim((t-s.c)/5)*1.500,76,C.tom))))
   +bota(t,{x:190,y:214,w:330,h:320,t0:s.c+.02,de:'baixo',dur:.34,sd:5},()=>em(0,t<c?Math.sin(t*12)*2*(t>a):8,busto('exemplo',t),0,1.060))+em(110,500,bota(t,{x:0,y:0,w:480,h:150,t0:s.c+.1,de:'baixo',dur:.3,sd:6},()=>O.escrivaninha(480)))
   +lista(n,i=>bota(t,{x:660+(i%4)*132+(i>3?60:0),y:i>3?300:92,w:230,h:290,g:[-5,4,-3,5,-4,3,-2][i],t0:a+i*.34,de:'dir',dur:.24,sd:i+2},()=>em(0,0,rel(i%2+3),0,.920)))+(t>b?poeTira(t,b,mr,60,900,498,-3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. a etiqueta
(t,s)=>{const[nm,f1,f2]=s.d,a=s.q('etiqueta')-.4,b=s.q('fechar')-.3,c=s.q('frases')-.4,d=s.q('falo')-.1,bal=Math.sin(t*1.700)*2.200;
  return voo(t,[640,330,1.100],[c,640,344,1.040,.8])(claro()+`<path d="M640 -80V96" stroke="${C.tin}" stroke-width="8"/>`
   +bota(t,{x:230,y:84,w:820,h:210,t0:s.c+.05,de:'cima',dur:.36,sd:4},()=>em(410,0,em(-410,0,peca(pol([[0,104],[90,6],[812,0],[818,204],[90,208]],5,2.400),C.am,`<circle cx="74" cy="106" r="20" fill="#cfe2e8" stroke="${C.tin}" stroke-opacity=".3" stroke-width="5"/>`+(t>b?txt(nm.slice(0,Math.ceil(nm.length*lim((t-b)/.9))),136,140,98,{cor:C.ver}):`<path d="M140 120H${n1(200+Math.abs(Math.sin(t*2.400))*420)}" stroke="${C.tin}" stroke-opacity=".3" stroke-width="16" stroke-linecap="round"/>`))),bal))
   +bota(t,{x:480,y:344,w:330,h:250,t0:s.c+.16,t1:c-.05,para:'baixo',de:'baixo',dur:.34,sd:6},()=>em(0,0,O.pasta(C.ceu,'',24),0,1.320))+(t>b&&t<c?em(mist(400,1010,lim((t-b)/.9)),200+Math.sin(t*26)*3,O.lapis(C.tom),-36,1):'')
   +(t>c?[f1,f2].map((f,i)=>{const h=i?s.q('vida')-.35:d;return t>h?bota(t,{x:[130,680][i],y:[350,370][i],w:[440,500][i],h:130,g:[-2,2][i],t0:h,de:i?'dir':'esq',dur:.3,sd:i+5},()=>O.balao(f,[430,500][i],54,i?C.pap:C.ceu,C.tin,i?'esq':'dir',i+3)):''}).join('')+bota(t,{x:500,y:426,w:270,h:200,t0:c,de:'baixo',dur:.34,sd:7},()=>em(0,0,busto('exemplo',t),0,.720)):''))},
// 3. cinco passos
(t,s)=>{const L=s.d,h=[s.q('Leia')-.25,s.q('Compare')-.25,s.q('Mostre')-.25,s.q('Liste')-.25,s.q('faltar')-.45],e=s.q('pergunte')-.4,
  M=[()=>peca(corta(140,92,3,1.800),C.pap,`<path d="M0 0H140V24H0Z" fill="${C.fol}"/><path d="M0 46H140M0 68H140M46 0V92M92 0V92" stroke="${C.cin}" stroke-width="4"/><path d="M98 74h34" stroke="${C.ver}" stroke-width="9" stroke-linecap="round"/>`),()=>em(0,0,O.calendario('sex',C.ver,46),-5,.560)+em(66,14,O.calendario('sex',C.azu,46),5,.560),()=>em(22,0,O.calculadora('4%',60),0,.400),()=>em(18,0,O.folha(100,110,{linhas:0,sd:2,x:[0,1,2].map(i=>certinho(18,26+i*32)).join('')})),()=>em(66,48,peca(roda(44,5),C.pap,txt('?',0,26,76,{a:'middle',cor:C.ver})))];
  function certinho(x,y){return`<path d="M${x} ${y}l8 9 15-18M${x+34} ${y}h34" fill="none" stroke="${C.fol}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`}
  return voo(t,[560,300,1.130],[h[2],620,350,1.080,1.400],[e,640,344,1.040,.8])(areia()+O.madeira(604)
   +bota(t,{x:200,y:62,w:880,h:540,g:-.6,t0:s.c+.02,de:'baixo',dur:.34,sd:5},()=>peca(corta(870,530,7,2),C.pap,L.map((x,i)=>{const on=t>h[i],u=i===4&&t>e;return on?`<path d="M26 ${16+i*102}H844V${106+i*102}H26Z" fill="${u?C.am:i%2?'#f3e9d2':'#fbf6ea'}"/><circle cx="76" cy="${61+i*102}" r="31" fill="${u?C.ver:C.pet}"/>`+txt(String(i+1),76,76+i*102,42,{a:'middle',cor:C.pap})+txt(x,130,78+i*102,50,{cor:u?C.ver:C.tin}):`<circle cx="76" cy="${61+i*102}" r="31" fill="none" stroke="${C.cin}" stroke-width="6"/>`}).join('')))
   +M.map((f,i)=>t>h[i]+.18?em(900,78+i*102,bota(t,{x:0,y:0,w:150,h:100,t0:h[i]+.18,de:'dir',dur:.24,sd:i+2,mudo:i%2},f),0,.900):'').join(''))},
// 4. a frase do jeito dele, e ela acorda
(t,s)=>{const[fr,nm]=s.d,a=s.q('fecha')-.35,b=s.q('acordou')-.4,o=t>b+.1,pl=o?Math.abs(Math.sin((t-b)*5.500))*22*Math.max(0,1-(t-b)/1.600):0;
  return voo(t,[570,344,1.050],[b-.2,660,344,1.080,.8])(tarde()+O.madeira(598)
   +bota(t,{x:90,y:96,w:600,h:420,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>O.janela(590,410,{barra:C.pet},em(28,50,O.recado(t,'Você',fr,530,{z:52,n:Math.floor((t-a)*22)}))))
   +bota(t,{x:770,y:190,w:400,h:400,t0:s.c+.16,de:'dir',dur:.34,sd:5},()=>em(0,40-pl,O.pasta(C.am)+em(16,74,peca(corta(208,58,4,1.500),C.pap,txt(nm,104,40,28,{a:'middle',cor:C.ver})))+(o?[78,162].map(x=>`<ellipse cx="${x}" cy="153" rx="15" ry="${n1(15*(1-.9*pisca(t)))}" fill="${C.pap}"/><circle cx="${x+3}" cy="155" r="${n1(7*(1-pisca(t)))}" fill="${C.tin}"/>`).join(''):`<path d="M64 156q14 10 28 0M148 156q14 10 28 0" fill="none" stroke="${C.tin}" stroke-width="6" stroke-linecap="round"/>`),0,1.560)
     +(!o?[0,1,2].map(i=>{const u=(t*.5+i*.33)%1;return`<g opacity="${n1((1-u)*100)/100}">`+txt('z',300+i*24+u*26,70-u*60-i*6,46+i*16,{cor:C.ver})+'</g>'}).join(''):''))
   +(t>b+.1?O.brilho(t,[[760,190,28],[1180,210,32],[1190,520,24]],C.tom)+risca(t,b,.35,[[700,360],[740,350],[766,356]],{cor:C.ver,esp:9}):''))},
// 5. o número, a conta e a pergunta
(t,s)=>{const[vl,pc,ct,pg]=s.d,a=s.c+.15,b=s.q('alta')-.3,c=s.q('conta')-.4,d=s.q('quem')-.4,e=s.q('esquecido')-.5,q=suave(lim((t-b)/.6));
  return voo(t,[430,344,1.120],[d-.1,700,344,1.040,.9])(claro()+O.madeira(598)
   +bota(t,{x:110,y:70,w:600,h:530,g:-1,t0:s.c+.02,de:'baixo',dur:.34,sd:5},()=>peca(corta(590,520,7,2),C.pap,txt('Semana fechada',36,66,44,{cor:C.ver})+txt('R$ '+String(Math.round(18200*suave(lim((t-a)/1.300)))).replace(/(\d)(\d{3})$/,'$1.$2'),36,178,100)
     +`<path d="M36 208h518" stroke="${C.cin}" stroke-width="5"/>`+`<path d="M60 430V${n1(430-150*lim((t-a)/.5))}h110V430z" fill="${C.ceu}"/>`+`<path d="M200 430V${n1(430-190*q)}h110V430z" fill="${C.fol}"/>`+(t>b?txt(pc,372,330,84,{a:'start',cor:C.fol}):'')+`<path d="M44 432h290" stroke="${C.tin}" stroke-width="6"/>`
     +(t>c?marca(t,c,34,448,420,56,{cor:'#ffe08a'})+mao(ct.slice(0,Math.ceil(ct.length*lim((t-c)/.7))),48,492,50,C.tin,0,'start'):'')))
   +(t>d?bota(t,{x:740,y:74,w:470,h:200,g:2,t0:d,de:'dir',dur:.32,sd:6},()=>O.balao(pg,460,52,C.am,C.tin,'dir',4)):'')+(t>d-.2?bota(t,{x:840,y:290,w:330,h:310,t0:d-.2,de:'baixo',dur:.34,sd:7},()=>em(0,0,busto('exemplo',t),0,1.040)):'')
   +(t>e?poeTira(t,e,'esqueci!',46,800,392,-8,'perto',{cor:C.tom,tin:C.pap}):''))},
// 6. saindo na hora
(t,s)=>{const L=s.d,h=[s.q('Frases')-.25,s.q('passos')-.3,s.q('licença')-.35],v=s.q('Sexta')-.35,q=suave(lim((t-v)/2.400));
  return voo(t,[610,344,1.050],[v-.1,660,344,1.030,.9])(tarde()+O.madeira(598)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[60,60,50][i],[330,330,350][i],82+i*112,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +em(820,170,bota(t,{x:-90,y:-90,w:180,h:180,t0:s.c+.12,de:'cima',dur:.3,sd:4},()=>em(90,90,O.relogio(18,84,C.tom))))+bota(t,{x:990,y:204,w:230,h:400,t0:s.c+.2,de:'dir',dur:.34,sd:5},()=>em(0,0,O.porta(t>v?suave(lim((t-v)/.5)):0,C.pet,'#ffe2a6'),0,1.060))
   +(t>v?em(mist(600,890,q),290,O.anda(q<1?t:0,{pele:'#f0c8a0',cabelo:'#5b3a22',tipo:'curto',barba:1,oculos:1,roupa:C.azu,boca:1,pisca:pisca(t)},'',0),0,.600):''))}];
CENAS['skills-exemplo'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'baixo'};
CENAS['skills-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>tarde()+O.madeira(590)+em(40,290,rel(3),-6,1)+em(150,300,rel(4),5,1)+em(940,250,O.pasta(C.am)+em(16,74,peca(corta(208,58,4,1.500),C.pap,txt('fechar-semana',104,40,28,{a:'middle',cor:C.ver}))),5,1.240),x:()=>em(270,44,tira('Sexta de novo?',104,C.am,C.tin,4).s,-2)+em(330,186,tira('Deixa com ela.',104,C.tom,C.pap,6).s,1.500)};}
