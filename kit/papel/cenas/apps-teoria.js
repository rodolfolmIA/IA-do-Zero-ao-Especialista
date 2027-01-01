// Todo mundo quer um app: a encruzilhada, os três caminhos, as três portas, a volta curta, a chave fora do app e a nuvem que monta.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 tela=(cor=C.azu)=>`<path d="M0 0H200V84H0Z" fill="${cor}"/>`+lista(3,i=>`<path d="M16 ${104+i*84}H164V${172+i*84}H16Z" fill="${[C.ceu,C.am,C.ros][i]}"/>`),
 cod=(w=150,h=150)=>peca(corta(w,h,5,1.500),C.tin,lista(4,i=>`<path d="M${18+(i%3)*16} ${30+i*30}h${[78,52,84,60][i]}" stroke="${[C.am,C.ceu,C.ros][i%3]}" stroke-width="11" stroke-linecap="round"/>`)),
 cam=()=>recorta(`<path d="M14 30H56L68 8H112L124 30H166Q176 30 176 42V122Q176 132 166 132H14Q4 132 4 122V42Q4 30 14 30Z" fill="${C.tin}"/><circle cx="90" cy="80" r="40" fill="${C.pap}"/>`)+`<circle cx="90" cy="80" r="29" fill="${C.azu}"/><circle cx="80" cy="70" r="9" fill="${C.pap}"/>`,
 jogo=()=>recorta(`<path d="M44 20H146Q186 20 192 86Q196 128 166 128Q150 128 136 100H54Q40 128 24 128Q-6 128 -2 86Q4 20 44 20Z" fill="${C.ver}"/>`)+`<path d="M50 40V80M30 60H70" stroke="${C.pap}" stroke-width="15" stroke-linecap="round"/><circle cx="130" cy="72" r="11" fill="${C.am}"/><circle cx="156" cy="50" r="11" fill="${C.ceu}"/>`;
CENAS['apps-teoria']=[
// 1. a encruzilhada
(t,s)=>{const[ap,qc]=s.d,d=s.q('app')-.4,a=s.q('decisão')-.6,b=s.q('meses')-.6,M=['jan','fev','mar','abr','mai','jun'];
  return voo(t,[640,344,1.110],[a,640,344,1.040,.8])(claro()+O.madeira(604)
   +(t<a+.3?P.map((p,i)=>bota(t,{x:110+i*390,y:250,w:280,h:350,t0:s.c+.02+i*.1,t1:a,para:'baixo',de:'baixo',dur:.3,sd:i+4},()=>e2(O.gente({...p,boca:2}),1.120)+em(196,mist(60,-46,volta(lim((t-s.c-.3-i*.2)/.4)))+Math.sin(t*5+i*2)*9,e2(O.celular(tela([C.azu,C.tom,C.fol][i])),.420),8))).join('')+(t>d?poeTira(t,d,ap,90,640,130,-2,'perto',{cor:C.am,t1:a,para:'cima'}):''):'')
   +(t>a?bota(t,{x:0,y:0,w:1280,h:640,t0:a,de:'baixo',dur:.36,sd:6},()=>`<path d="M640 660Q620 470 190 330M640 660V310M640 660Q660 470 1090 330" fill="none" stroke="${C.pap}" stroke-width="92" stroke-linecap="round"/><path d="M640 660Q620 470 190 330M640 660V310M640 660Q660 470 1090 330" fill="none" stroke="${C.cin}" stroke-width="7" stroke-dasharray="24 20"/>`)
     +[190,640,1090].map((x,i)=>em(x,[300,280,300][i],bota(t,{x:-60,y:-60,w:120,h:120,t0:a+.3+i*.14,de:'perto',dur:.24,sd:i+3},()=>em(60,60,peca(roda(58,i+4),[C.ceu,C.am,C.ros][i],txt('?',0,30,88,{a:'middle',cor:C.ver})))))).join('')
     +em(606+Math.sin(t*3.200)*26,470,O.peao(C.ver))+poeTira(t,a+.2,qc,70,640,118,-1.500,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>b?M.map((m,i)=>em(64+i*100+(i>2?560:0),mist(-200,430+(i%2)*14,volta(lim((t-b-i*.12)/.42))),e2(O.calendario(m,C.ver,44),.760),(i%2?4:-5))).join(''):''))},
// 2. três pistas
(t,s)=>{const L=s.d,h=[s.q('site')-.5,s.q('código')-.6,s.q('nativo')-.5],ic=s.q('ícone')-.5,sl=s.q('Sem')-.3,lo=s.q('lojas')-.8,pr=s.q('projetos')-.6,Y=[76,254,432],
  fone=(x,y,cor,t0,sd)=>t>t0?em(x,y,bota(t,{x:0,y:0,w:80,h:150,t0,de:'dir',dur:.28,sd},()=>e2(O.celular(tela(cor)),.390))):'';
  return voo(t,[640,344,1.015],[h[1],640,344,1.045,3])(areia()+O.madeira(618)
   +Y.map((y,i)=>bota(t,{x:30,y,w:1220,h:166,t0:s.c+.05+i*.16,de:i%2?'dir':'esq',dur:.32,sd:i+4},()=>peca(corta(1216,162,i+5,2),C.pap,txt(String(i+1),600,118,110,{a:'middle',cor:C.cin})))).join('')
   +Y.map((y,i)=>t>h[i]?bota(t,{x:30,y,w:1220,h:166,t0:h[i],de:'esq',dur:.34,sd:i+4},()=>peca(corta(1216,162,i+5,2),[C.ceu,C.am,'#c9dcb4'][i],quebra(L[i],46,300,`700 46px ${TIT}`).map((l,j,A)=>txt(l,34,(A.length>1?72:100)+j*50,46,{cor:C.tin})).join(''))):'').join('')
   +(t>h[0]+.3?em(400,92,bota(t,{x:0,y:0,w:210,h:140,t0:h[0]+.3,de:'perto',dur:.24,sd:5},()=>e2(O.janela(300,190,{barra:C.azu},`<path d="M20 16H280V60H20ZM20 76H140V122H20ZM160 76H280V122H160Z" fill="${C.ceu}"/>`),.680))):'')
   +(t>ic?seta(t,ic,[640,160],[690,130],[744,158],{cor:C.ver,esp:9})+fone(776,84,C.azu,ic+.2,3):'')+(t>sl?poeTira(t,sl,'sem loja',50,1060,158,-3,'perto',{cor:C.pap}):'')
   +(t>h[1]+.3?em(430,262,bota(t,{x:0,y:0,w:150,h:150,t0:h[1]+.3,de:'perto',dur:.24,sd:6},()=>cod())):'')+(t>lo?seta(t,lo,[606,330],[680,290],[756,330],{cor:C.ver,esp:9})+fone(790,262,C.tom,lo+.2,4)+fone(900,262,C.tom,lo+.35,5)+poeTira(t,lo+.5,'duas lojas',46,1116,336,2,'perto',{cor:C.pap}):'')
   +(t>pr?[0,1].map(i=>em([400,790][i],440,bota(t,{x:0,y:0,w:150,h:150,t0:pr+i*.2,de:'perto',dur:.24,sd:i+6},()=>cod()))+seta(t,pr+.3+i*.2,[[564,960][i],512],[[590,986][i],494],[[626,1022][i],512],{cor:C.ver,esp:9})+fone([644,1040][i],440,[C.fol,C.azu][i],pr+.45+i*.2,i+6)).join(''):''))},
// 3. três portas
(t,s)=>{const L=s.d,h=[s.q('semana')-.6,s.q('Câmera')-.3,s.q('Vídeo')-.3],g=[s.q('site')-.3,s.q('código')-.5,s.q('nativo')-.3],R=['site instalável','um código','nativo'],X=[90,530,970],I=[()=>e2(O.calendario('sex',C.ver,46),.960),()=>e2(cam(),.800),()=>e2(jogo(),.760)];
  return voo(t,[560,344,1.080],[h[1]-.2,650,344,1.030,.9])(rosa()+O.madeira(604)
   +X.map((x,i)=>{const k=doze(lim((t-g[i])/.45)),w=suave(lim((t-g[i]-.15)/.5));return em(x,212,bota(t,{x:0,y:0,w:230,h:390,t0:s.c+.04+i*.12,de:'baixo',dur:.32,sd:i+4},()=>e2(O.porta(k,[C.azu,C.tom,C.fol][i],'#f3e3c0'),1.090)))
     +(t>h[i]?em(mist(x+[54,48,44][i],x+84,w),mist([262,290,296][i],380,w),`<g transform="scale(${n1(1-w*.45)})">${bota(t,{x:0,y:0,w:150,h:140,t0:h[i],de:'perto',dur:.26,sd:i+3},()=>I[i]())}</g>`):'')
     +(t>h[i]?poeTira(t,h[i]+.1,L[i],[36,36,32][i],x+[136,120,92][i],110,[-2,1.500,-1][i],'cima',{cor:C.pap}):'')+(t>g[i]+.1?poeTira(t,g[i]+.1,R[i],[40,48,54][i],x+122,540,[2,-2,1.500][i],'perto',{cor:C.am}):'')}).join(''))},
// 4. a rede de padarias
(t,s)=>{const[cf,dp]=s.d,a=s.q('cartão')-.5,b=s.q('lojas')-.6,c=s.q('equipe')-.5,d=s.q('pessoas')-.3;
  return voo(t,[440,344,1.090],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(50,256,bota(t,{x:0,y:0,w:330,h:350,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.padaria(),.890)))+(t<a+.3?em(430,256,bota(t,{x:0,y:0,w:330,h:350,t0:s.c+.2,t1:a,para:'baixo',de:'baixo',dur:.34,sd:5},()=>e2(O.padaria(),.890))):'')
   +(t>a?em(430,96,bota(t,{x:0,y:0,w:400,h:250,g:-3,t0:a,de:'perto',dur:.3,sd:6},()=>peca(corta(390,240,6,2),C.am,txt(cf,195,56,42,{a:'middle',cor:C.ver})+lista(10,i=>{const k=t>a+.5+i*.12;return`<circle cx="${51+(i%5)*72}" cy="${112+(i/5|0)*76}" r="28" fill="${C.pap}" stroke="${C.tin}" stroke-width="4"/>`+(k&&i<8?em(33+(i%5)*72,94+(i/5|0)*76,e2(O.ferramenta('carimbo',1),.360)):'')})))):'')
   +(t>b?[0,1].map(i=>em(900+i*150,84,bota(t,{x:0,y:0,w:130,h:240,t0:b+i*.18,de:'dir',dur:.28,sd:i+4},()=>e2(O.celular(tela([C.tom,C.fol][i])),.600)))).join(''):'')
   +(t>c?[0,1].map(i=>em(560+i*210,366,bota(t,{x:0,y:0,w:200,h:240,t0:c+i*.16,de:'baixo',dur:.28,sd:i+6},()=>e2(O.gente({...P[i],boca:1}),.800)))).join(''):'')+(t>d?poeTira(t,d,dp,52,1076,420,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 5. a volta curta
(t,s)=>{const L=s.d,h=[s.q('tela')-.4,s.q('Teste')-.35,s.q('Corrija')-.35,s.q('Guarde')-.35],n=s.q('próxima')-.6,k=h.slice(1).concat(n).reduce((a,x)=>a+(t>x?suave(lim((t-x)/.55)):0),0),an=Math.PI+k*Math.PI/2,cx=640,cy=330,rx=430,ry=168,S=[[210,330],[640,162],[1070,330],[640,498]],I=['lapis','lupa','chave','gaveta'];
  return voo(t,[640,344,1.100],[h[1],640,344,1.040,.9])(areia()+O.madeira(618)
   +`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.pap}" stroke-width="74"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.cin}" stroke-width="6" stroke-dasharray="24 20"/>`
   +S.map(([x,y],i)=>em(x,y,peca(roda(56,i+4,2),t>h[i]?[C.ceu,C.am,C.tom,C.fol][i]:C.pap,t>h[i]?em(-38,-38,O.ferramenta(I[i],.760)):txt(String(i+1),0,20,60,{a:'middle',cor:C.cin})))).join('')
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i]+.1,x,52,[250,640,1030,830][i],[440,272,440,392][i],[-2,1,2,-1][i],'perto',{cor:[C.ceu,C.am,C.tom,C.fol][i],tin:i>1?C.pap:C.tin}):'').join('')
   +em(cx+Math.cos(an)*rx-30,cy+Math.sin(an)*ry-118,bota(t,{x:0,y:0,w:62,h:120,t0:s.c+.1,de:'cima',dur:.3,sd:4},()=>e2(O.celular(tela(t>n?C.fol:C.azu)),.310)))
   +(t>n?poeTira(t,n,'a próxima',46,440,330,-3,'perto',{cor:C.ver,tin:C.am}):''))},
// 6. a chave fora do app
(t,s)=>{const[l1,l2]=s.d,a=s.q('abrir')-.4,b=s.q('dentro')-.6,c=s.q('chave')-.4,d=s.q('servidor')-.4,f=s.q('telas')-.5,ab=t>f?1-suave(lim((t-f)/.4)):suave(lim((t-a)/.5));
  return voo(t,[440,344,1.090],[c-.1,640,344,1.040,.9])(esc()+O.madeira(604)
   +em(230,96,bota(t,{x:0,y:0,w:260,h:500,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.celular(`<rect width="200" height="400" fill="#2b2a28"/>`+lista(5,i=>`<path d="M12 ${46+i*66}H${[150,120,164,140,110][i]}" stroke="${[C.ceu,C.cin,C.ros,C.ceu,C.cin][i]}" stroke-width="10" stroke-linecap="round" opacity=".75"/>`)+`<g transform="scale(${n1(Math.max(.02,1-ab*.92))} 1)"><rect width="200" height="400" fill="${C.pap}"/>${tela(C.azu)}</g>`),1.260)))
   +(t>a+.2&&t<c+.2?em(310,300,bota(t,{x:0,y:0,w:160,h:70,t0:a+.2,de:'perto',dur:.24,sd:3},()=>O.chave(C.am))):'')
   +(t<a+.1?[0,1,2].map(i=>t>s.q('prejuízo')-.4+i*.14?em(700+i*170+Math.sin(t*3+i)*20,mist(-160,760,lim((t-s.q('prejuízo')+.4-i*.14)/1.900)),O.cedula('100','#8fc29a'),Math.sin(t*4+i*2)*14):'').join(''):'')+(t>s.q('baixa')-.3&&t<c+.3?em(890,270,bota(t,{x:0,y:0,w:260,h:340,t0:s.q('baixa')-.3,t1:c,para:'dir',de:'dir',dur:.32,sd:7},()=>e2(O.gente({...P[1],boca:1,olha:-1}),1.120))):'')+(t>b&&t<c+.3?em(mist(760,392,volta(lim((t-b)/.6))),330+Math.sin(t*3)*5,bota(t,{x:-110,y:-110,w:220,h:240,t0:b,t1:c,para:'dir',de:'dir',dur:.3,sd:5},()=>em(110,110,O.lupa(96,em(-76,-32,O.chave(C.am)),'at')))):'')
   +(t>c-.4?em(800,186,bota(t,{x:0,y:0,w:330,h:330,t0:c-.4,de:'dir',dur:.32,sd:6},()=>e2(O.cofre(t>d?(t-d)*220:0),1.330))):'')
   +(t>c?salta(t,c,.8,[310,300],[890,300],150,()=>O.chave(C.am),{gira:360,fica:t<d+.2?1:0}):'')
   +(t>d?poeTira(t,d+.1,l2,44,960,552,-1.500,'dir',{cor:C.am}):'')+(t>f?poeTira(t,f,l1,44,640,108,2,'perto',{cor:C.pap}):''))},
// 7. a nuvem monta
(t,s)=>{const[sm]=s.d,a=s.q('Mac')-.7,b=s.q('nuvem')-.5,c=s.q('monta')-.3,d=s.q('conta')-.6,e=s.q('obrigatória')-.5;
  return voo(t,[400,344,1.090],[b-.1,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(90,270,bota(t,{x:0,y:0,w:470,h:330,t0:s.c+.04,de:'esq',dur:.34,sd:4},()=>O.note(em(40,28,e2(cod(200,200),.900))+em(260,40,e2(tela(C.azu),.500)))))
   +(t>s.q('notícia')-.3&&t<b+.1?poeTira(t,s.q('notícia')-.3,'boa notícia',58,790,170,2,'dir',{cor:C.am,t1:b-.2,para:'cima'}):'')+(t>s.q('iPhone')-.4&&t<c+.4?`<rect x="738" y="302" width="144" height="284" rx="18" fill="none" stroke="${C.tin}" stroke-width="5" stroke-dasharray="18 12" stroke-dashoffset="${n1(-t*24)}"/>`:'')+(t>a?poeTira(t,a,sm,58,330,160,-2,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>b?em(600,70+Math.sin(t*1.600)*6,bota(t,{x:0,y:0,w:400,h:190,t0:b,de:'cima',dur:.34,sd:5},()=>O.nuvem(2.500)+em(104,56,`<g transform="rotate(${n1(t*90%360)} 50 50)">${O.ferramenta('engrenagem',1)}</g>`)+em(196,72,`<g transform="rotate(${n1(-t*90%360)} 42 42)">${O.ferramenta('engrenagem',.840)}</g>`)))+seta(t,b+.3,[520,300],[560,210],[610,180],{cor:C.ver,esp:10}):'')
   +(t>c?em(736,mist(200,300,volta(lim((t-c)/.5))),`<g transform="scale(${n1(lim((t-c)/.3))})">${e2(O.celular(tela(C.fol)),.740)}</g>`):'')
   +(t>d?em(1000,200,bota(t,{x:0,y:0,w:240,h:330,g:3,t0:d,de:'dir',dur:.32,sd:6},()=>e2(O.cracha('conta',C.azu,44),1.420)))+poeTira(t,d+.2,'desenvolvedor',38,1100,516,-2,'baixo',{cor:C.pap}):'')+(t>e?em(960,90,bota(t,{x:0,y:0,w:280,h:90,g:-5,t0:e,de:'perto',dur:.24,sd:3},()=>O.marcaCarimbo('obrigatória',46,C.ver))):''))},
// 8. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('tela')-.5,s.q('chave')-.4],v=s.q('galpão')-.7;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[370,360,385][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(330,440,bota(t,{x:0,y:0,w:330,h:170,t0:v,de:'baixo',dur:.28,sd:5},()=>[0,1,2].map(i=>em(i*104,40,e2(O.caixa('',[C.am,C.tom,C.fol][i],20,C.mae),.680))).join(''))):''))}];
CENAS['apps-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir',7:'esq'};
CENAS['apps-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(100,262,e2(O.celular(tela(C.azu)),.860),-6)+em(1010,262,e2(O.celular(tela(C.tom)),.860),6),x:()=>em(250,40,tira('Quer um app?',116,C.am,C.tin,4).s,-2)+em(210,190,tira('Escolha o caminho.',92,C.tom,C.pap,6).s,1.500)};}
