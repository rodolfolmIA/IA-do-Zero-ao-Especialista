// O mesmo erro nos três degraus: 5 minutos, 8 minutos, ou 35 minutos e três clientes.
{const LIN=[['P-281','Separado','3 dias'],['P-282','Estoque','4 dias'],['P-283','Separado','1 dia'],['P-284','Pagamento','3 dias'],['P-285','Novo','hoje'],['P-286','Entregue',''],['P-287','Transporte','5 dias'],['P-288','Novo','1 dia']],PAR=[0,1,3,6];
const lista8=(t,h=[],z={})=>O.planilha([118,184,128],LIN,{h:46,z:27,cab:0,sd:22,pinta:(i,j)=>{const k=PAR.indexOf(i);return k>=0&&t>h[k]?C.am:0},...z});
// placar da cena: tempo e clientes, em duas etiquetas
const placar=(t,t0,a,b,cor)=>poeTira(t,t0,a,78,470,488,-2,'perto',{cor:C.am})+poeTira(t,t0+.45,b,62,850,496,2,'perto',{cor,tin:C.pap});
CENAS['autonomos-exemplo']=[
// 1. ninguém chegou, e ele já leu
(t,s)=>{const[a,h,b]=s.d,re=s.q('Renata')-.2,vi=s.q('Vigia')-.25,q=suave(lim((doze(t)-vi)/.45));
  return voo(t,[640,300,1.04],[vi,800,330,1.160,.9])(O.listras('#2e4a6b','#35568a')+O.madeira(520)
   +em(80,60,`<path d="M-10-10H290V230H-10Z" fill="${C.pap}"/><path d="M0 0H280V220H0Z" fill="#f3cf8a"/>`+em(200,150,`<circle r="46" fill="${C.am}"/>`)+`<path d="M0 220V170L60 150L110 176L170 140L230 168L280 150V220Z" fill="${C.fol}"/><path d="M140 0V220M0 110H280" stroke="${C.pap}" stroke-width="10"/>`)
   +em(520,150,O.relogio(8.117,78))
   +bota(t,{x:150,y:330,w:240,h:220,t0:s.c+.1,de:'baixo',sd:3,dur:.4},()=>recorta(`<path d="M30 0H190Q206 0 206 16V120H14V16Q14 0 30 0Z" fill="${C.tom}"/><path d="M0 116H220V146H0Z" fill="${C.tom}"/><path d="M100 146h20v44h-20zM50 190H170V204H50Z" fill="${C.tin}"/>`))
   +(t>re?bota(t,{x:196,y:236,w:120,h:120,t0:re,de:'perto',dur:.28,sd:5,mudo:1},()=>txt('?',60,96,120,{a:'middle',cor:C.am})):'')
   +bota(t,{x:660,y:150,w:470,h:400,t0:s.c+.2,de:'dir',dur:.44,sd:4},()=>O.note(em(18,14,lista8(t,PAR.map((_,i)=>vi+.7+i*.14)),0,.86),470,372,C.mar,46))
   +em(1040,mist(560,330,q),O.vigia(t,{olha:-1,dorme:t<vi}),0,.98)+O.madeira(540)
   +(t>vi+.5?poeTira(t,s.q('leu')-.15,b,54,760,520,-2,'baixo',{cor:C.am}):''))
   +poeTira(t,s.q('Distribuidora')-.15,a,44,360,22,-2,'esq',{cor:C.am})+poeTira(t,s.c+.1,h,58,820,28,3,'dir',{cor:C.tin,tin:C.pap})},
// 2. quatro parados
(t,s)=>{const[a,b,P,v,d]=s.d,ac=s.q('Achou')-.15,vi=s.q('vinte')-.25,co=s.q('Agora')-.05,h=PAR.map((_,i)=>ac+i*.16);
  return voo(t,[600,316,1.02],[s.q('mais')-.2,560,316,1.100,.9],[vi,680,322,1,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,20,7)+`<path d="${corta(3000,600,72,3)}" transform="translate(-900 560)" fill="${C.pap}" opacity=".5"/>`)
   +bota(t,{x:70,y:120,w:490,h:380,g:-1,t0:s.c+.06,de:'esq',dur:.42,sd:4},()=>lista8(t,h,{h:47,z:29}))
   +(t<ac?em(mist(210,430,(Math.sin(doze(t)*2.200)+1)/2),mist(190,420,((doze(t)-s.c)*.42)%1),O.lupa(70,`<circle r="70" fill="#fff" opacity=".35"/>`)):PAR.map((i,k)=>risca(t,h[k]+.1,.22,[[500,144+i*47],[514,158+i*47],[540,128+i*47]],{cor:C.fol,esp:10,s:k+3,mudo:k>1})).join(''))
   +(t>vi?bota(t,{x:680,y:150,w:300,h:150,g:-3,t0:vi,de:'dir',dur:.34,sd:6},()=>peca(corta(290,140,8,2),C.tin,txt(v,145,100,84,{a:'middle',cor:C.pap})))+(t>co?risca(t,co,.3,[[680,240],[820,214],[976,232]],{cor:C.tom,esp:14,s:7}):''):'')
   +(t>co?bota(t,{x:860,y:320,w:320,h:190,g:3,t0:co,de:'perto',dur:.3,sd:7},()=>peca(corta(300,170,9,2),C.fol,txt(d,150,122,108,{a:'middle',cor:C.pap}))):'')
   +(t<vi+.2?bota(t,{x:760,y:190,w:240,h:270,t0:s.c+.2,de:'dir',t1:vi-.05,para:'dir',sd:5},()=>em(0,0,O.vigia(t,{olha:-1}),0,1.150)):''))
   +poeTira(t,s.c+.14,a,58,280,30,-2,'esq',{cor:C.tom,tin:C.pap})+poeTira(t,s.q('mais')-.15,b,46,820,40,2,'dir',{cor:C.tin,tin:C.pap,t1:vi-.05,para:'cima'})},
// 3. a lista era a de ontem
(t,s)=>{const[a,b,c,r]=s.d,on=s.q('ontem')-.3,na=s.q('não')-.2,tr=s.q('Três')-.15,I=[0,3,6];
  return voo(t,[640,316,1.02],[on,560,290,1.100,.8],[tr,620,316,1.040,.8])(fundo(C.ver,pontos('#a3210d',-60,-60,44,32,21,8))
   +bota(t,{x:300,y:140,w:490,h:380,g:1,t0:s.c+.06,de:'baixo',dur:.42,sd:4},()=>lista8(t,PAR.map(()=>0),{h:47,z:29}))
   +(t>on?bota(t,{x:138,y:66,w:140,h:150,g:-8,t0:on,de:'cima',dur:.32,sd:5},()=>em(0,0,O.calendario('11',C.tin,64),0,1.100)):'')
   +bota(t,{x:880,y:210,w:240,h:260,t0:s.c+.2,de:'dir',dur:.4,sd:6},()=>em(0,0,O.vigia(t,{olha:t>na?.3:-1,alerta:t>tr}),0,1.180))
   +(t>tr?I.map((i,k)=>bota(t,{x:628,y:138+i*47,w:190,h:50,g:-2+k*2,t0:tr+.1+k*.28,de:'perto',dur:.24,sd:k+7},()=>peca(corta(190,48,k+7,1.200),C.fol,txt(r,95,34,31,{a:'middle',cor:C.pap}),0))).join(''):''))
   +poeTira(t,s.c+.12,a,64,860,22,-2,'dir',{cor:C.tin,tin:C.pap,t1:on-.05,para:'cima'})+(t>on?poeTira(t,on+.15,b,56,560,24,-2,'dir',{cor:C.am,t1:tr-.05,para:'cima'}):'')+(t>tr?poeTira(t,tr+.05,c,50,660,18,-1.500,'esq',{cor:C.am}):'')},
// 4. avisar: Renata descarta
(t,s)=>{const[a,b,m,z]=s.d,le=s.q('lê')-.15,de=s.q('descarta')-.15,ci=s.q('Cinco')-.15,ni=s.q('Ninguém')-.15;
  return voo(t,[640,320,1.02],[le,600,300,1.090,.8],[ci,640,330,1,.8])(fundo('#7f9a74',pontos('#8fab84',-60,-60,44,32,21,8))+O.madeira(516)
   +bota(t,{x:140,y:206,w:250,h:310,t0:s.c+.05,de:'esq',dur:.44,sd:3},()=>em(0,0,O.gente({...GIRASSOL.renata,boca:t>le&&t<de?3:0,olha:1,pisca:pisca(t)}),0,1.050))+O.madeira(516)
   +[0,1,2].map(i=>bota(t,{x:500+i*200,y:190+(i%2)*26,w:180,h:150,g:[-4,3,-2][i],t0:s.c+.3+i*.12,de:'dir',dur:.36,t1:de+i*.1,para:'baixo',sd:i+5},()=>peca(corta(176,146,i+12,1.800),C.am,em(18,16,O.ferramenta('campainha',.6))+txt(['P-281','P-284','P-287'][i],88,122,38,{a:'middle'})))+(t>de-.3+i*.08&&t<de+.3+i*.1?xis(t,de-.3+i*.08,588+i*200,262+(i%2)*26,46,{esp:16,s:i+2,mudo:i>0}):'')).join('')
   +(t>de+.2?bota(t,{x:620,y:330,w:200,h:190,t0:de+.1,de:'baixo',dur:.3,sd:8},()=>recorta(`<path d="M10 20H190L172 184H28Z" fill="${C.cin}"/><path d="M0 6H200V28H0Z" fill="#8d8a82"/><path d="M60 44L68 168M100 44V168M140 44L132 168" stroke="#8d8a82" stroke-width="8"/>`))+em(690,316,O.amassado(38,C.am))+em(760,322,O.amassado(32,C.am)):'')
   +(t>ci?placar(t,ci,m,z,C.fol):''))
   +poeTira(t,s.c+.1,a,84,300,30,-3,'esq',{cor:C.fol,tin:C.pap})+(t<ci?poeTira(t,s.c+.4,b,50,800,60,2,'dir',{cor:C.pap,t1:ci-.1,para:'cima'}):'')},
// 5. preparar: três rascunhos não aprovados
(t,s)=>{const[a,b,m,z]=s.d,tr=s.q('Três')-.15,le=s.q('lê')-.1,na=s.q('não')-.2,oi=s.q('Oito')-.15;
  return voo(t,[640,320,1.02],[tr,740,300,1.080,.8],[oi,640,330,1,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:206,w:250,h:310,t0:s.c+.05,de:'esq',dur:.44,sd:3},()=>em(0,0,O.gente({...GIRASSOL.renata,boca:t>na?3:t>le?1:0,olha:1,pisca:pisca(t)}),0,1.050))+O.madeira(516)
   +[0,1,2].map(i=>bota(t,{x:470+i*236,y:170+(i%2)*20,w:216,h:250,g:[-3,2,-2][i],t0:tr+i*.14,de:'cima',dur:.36,sd:i+5},()=>O.folha(212,240,{linhas:3,y0:78,tit:['P-281','P-284','P-287'][i],sd:i+4,x:em(18,166,O.botao(b,C.cin,0,C.tin,28))}))+(t>na+i*.16?xis(t,na+i*.16,576+i*236,290+(i%2)*20,58,{esp:18,s:i+3,mudo:i>1}):'')).join('')
   +(t>oi?placar(t,oi,m,z,C.fol):''))
   +poeTira(t,s.c+.1,a,84,320,30,-3,'esq',{cor:C.tin,tin:C.am})},
// 6. fazer: o erro chega aos clientes
(t,s)=>{const[a,b,r,m,z]=s.d,sa=s.q('saem')-.2,qu=s.q('quem')-.2,tr=s.q('trinta')-.25,cl=s.q('três',1)-.2,G=[{pele:'#e6b08a',cabelo:'#6b3f22',tipo:'topete',roupa:C.fol,barba:'#6b3f22'},{pele:'#8a5535',cabelo:'#1d120c',tipo:'tranca',roupa:C.ros,brinco:C.am},{pele:'#c98e64',cabelo:'#d8d2c6',tipo:'careca',roupa:C.ceu,oculos:1,rugas:1}];
  return voo(t,[640,320,1.02],[sa,700,316,1.050,.8],[tr,660,340,.98,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +bota(t,{x:60,y:250,w:220,h:250,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.vigia(t,{olha:1}),0,1.050))
   +[0,1,2].map(i=>bota(t,{x:380+i*290,y:250,w:240,h:300,t0:s.c+.25+i*.12,de:'baixo',dur:.4,sd:i+4},()=>em(0,0,O.gente({...G[i],boca:t>qu+i*.12?[3,4,3][i]:0,pisca:pisca(t+i)}),0,1)+em(-10,300,`<path d="M0 0H260V80H0Z" fill="${C.pet}"/>`))
     +(t>sa+i*.16&&t<qu+.1?salta(t,sa+i*.16,.6,[240,300],[500+i*290,190],120,em(-60,-40,recorta(`<path d="M0 0H120V80H0Z" fill="${C.pap}"/><path d="M0 0L60 46L120 0" stroke="${C.cin}" stroke-width="6" fill="none"/>`)),{fica:0}):'')
     +(t>qu+i*.15?bota(t,{x:380+i*290,y:120,w:240,h:120,g:[-2,2,-1][i],t0:qu+i*.15,de:'perto',dur:.26,sd:i+6},()=>O.balao(i===1?r:'Hein?',i===1?250:190,i===1?34:44,C.pap,C.tin,i===2?'dir':'esq',i+4)):'')).join('')
   +(t>tr?poeTira(t,tr,m,84,470,486,-2,'perto',{cor:C.am})+poeTira(t,cl,z,66,880,496,2,'perto',{cor:C.ver,tin:C.pap}):''))
   +poeTira(t,s.c+.1,a,92,260,26,-3,'esq',{cor:C.tin,tin:C.tom})},
// 7. três estragos, e o laboratório
(t,s)=>{const[a,b,c,vc]=s.d,tr=s.q('três')-.2,qu=s.q('Quem')-.15,la=s.f(2)-.1,H=[34,54,236],V=['5 min','8 min','35 min'],N=['Avisar','Preparar','Fazer'],kk=Math.max(0,t-la)*1.200,k=t<la?-1:Math.floor(kk)%3,j=(k+2)%3,qq=suave(lim((kk%1)/.4));
  return voo(t,[640,320,1],[tr,680,330,1.060,.9],[la,640,322,1,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8)+`<path d="M200 520H1080" stroke="${C.pap}" stroke-width="7" stroke-linecap="round"/>`)
   +N.map((n,i)=>{const q=suave(lim((doze(t)-tr-i*.3)/.45)),h=Math.max(8,H[i]*q),x=270+i*270;return t>tr+i*.3-.05?em(x,516-h,`<path d="${corta(200,Math.round(h+4),i+31,1.600)}" fill="${[C.fol,C.am,C.tom][i]}" stroke="${C.pap}" stroke-width="${k===i?9:4}"/>`)+txt(q>.7?V[i]:'',x+100,498-h,58,{a:'middle',cor:C.pap})+txt(n,x+100,566,40,{a:'middle',cor:k===i?C.am:C.pap}):''}).join('')
   +(t>s.q('estragos')?[0,1,2].map(i=>bota(t,{x:826+i*62,y:t>0?352:0,w:60,h:90,t0:s.q('estragos')+i*.1,de:'cima',dur:.26,sd:i+8,mudo:i>0},()=>em(0,0,O.peao(C.pap),0,.8))).join(''):'')
   +(t>la?em(mist(j,k,qq)*270+308,mist(H[j],H[k],qq)*-1+296-Math.sin(qq*3.14)*50,O.vigia(t),0,.62):''))
   +(t<la?poeTira(t,s.c+.12,a,64,360,36,-2,'esq',{cor:C.pap})+poeTira(t,tr+.1,b,64,840,40,2,'dir',{cor:C.tom,tin:C.pap}):poeTira(t,s.q('laboratório')-.2,vc,84,420,60,-3,'esq',{cor:C.am}))+(t>qu&&t<la?poeTira(t,qu+.1,c,50,440,138,-1.500,'esq',{cor:C.am}):'')}];
CENAS['autonomos-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'dir',5:'dir',6:'baixo'};
CENAS['autonomos-exemplo'].capa={cena:6,t:s=>s.q('Quem')-.2};}
