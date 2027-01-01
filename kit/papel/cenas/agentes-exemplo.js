// Três propostas, 131 páginas e uma assembleia na quinta. Três agentes leem, um novo confere, e o erro plantado ensina.
{const claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),mal=()=>fundo('#d9d3e3',pontos('#cbc3d8',-60,-60,44,32,21,8)),
 GA=[{pele:'#8d5a3b',cabelo:'#1d120c',tipo:'chanel'},{pele:'#ecb48c',cabelo:'#8a3f1d',tipo:'topete'},{pele:'#6f452c',cabelo:'#1d120c',tipo:'coque',brinco:C.am}],NV={pele:'#c98d62',cabelo:'#8d8a82',tipo:'curto',oculos:1},
 ag=(t,o,rp=C.fol,k=0)=>O.gente({roupa:rp,boca:1,pisca:pisca(t+k*.7),...o})+recorta(`<path d="M84 232H156V300H84Z" fill="${C.pap}"/><path d="M92 196L84 236M148 196L156 236" stroke="${C.pap}" stroke-width="9" stroke-linecap="round"/>`,5),
 KP=[C.ceu,C.am,C.ros],let_=(l,c,z=64)=>peca(corta(z*1.250,z*1.250,4,2),c,txt(l,z*.625,z*.94,z*.95,{a:'middle'}));
CENAS['agentes-exemplo']=[
// 1. três propostas grossas
(t,s)=>{const[pg,qu]=s.d,a=s.q('Três')-.1,b=s.q('Cento')-.2,c=s.q('assembleia')-.4,n=Math.round(131*suave(lim((t-b)/1.300)));
  return voo(t,[420,344,1.100],[b-.1,660,344,1.040,1])(claro()+O.madeira(604)
   +bota(t,{x:90,y:196,w:280,h:410,t0:s.c+.02,de:'baixo',dur:.36,sd:3},()=>O.predio(C.ros,4))+bota(t,{x:352,y:330,w:90,h:280,g:6,t0:s.c+.3,de:'cima',dur:.3,sd:4},()=>em(0,0,O.vassoura(C.tom),0,.760))+bota(t,{x:400,y:474,w:140,h:140,t0:s.c+.45,de:'esq',dur:.3,sd:5},()=>em(0,0,O.balde(C.azu),0,.900))
   +[0,1,2].map(i=>{const h=a+i*.28;return t>h?em(590+i*216,600,bota(t,{x:0,y:-290,w:190,h:290,t0:h,de:'cima',dur:.3,sd:i+5},()=>em(0,290,O.pilha([14,11,16][i],184,i+3))+em(52,290-[14,11,16][i]*9.700-80,let_('ABC'[i],KP[i],66),[-5,4,-3][i]))):''}).join('')
   +(t>b?bota(t,{x:560,y:74,w:440,h:120,g:-2,t0:b,de:'perto',dur:.28,sd:6},()=>tira(n+' '+pg.split(' ')[1],78,C.tom,C.pap,5).s):'')+(t>c?bota(t,{x:1060,y:74,w:160,h:170,g:5,t0:c,de:'cima',dur:.3,sd:7},()=>em(0,0,O.calendario(qu.slice(0,3),C.ver,46),0,1.150)):''))},
// 2. três mesas ao mesmo tempo
(t,s)=>{const[A,B,Cc,li]=s.d,a=s.q('agentes')-.5,c=s.q('mesma')-.45,X=[60,460,860];
  return voo(t,[640,300,1.120],[a,640,344,1.040,.9])(areia()+O.madeira(604)
   +X.map((x,i)=>{const h=a+i*.14,l=s.c+.2+i*.3;return(t>h?bota(t,{x:x+66,y:232,w:240,h:300,t0:h,de:'baixo',dur:.32,sd:i+3},()=>em(0,Math.sin(t*8+i*2)*2*(t>c),ag(t,{...GA[i],olha:t>c?(Math.floor(t*2+i)%2?1:-1):0},[C.pet,C.azu,C.fol][i],i),0,1)):'')
     +(t>h?bota(t,{x,y:474,w:370,h:150,t0:h+.06,de:'baixo',dur:.3,sd:i+5},()=>O.escrivaninha(370)):'')
     +(()=>{const q=suave(lim((t-h)/.4)),y0=300;return bota(t,{x:x+120,y:mist(y0-110,t>h?376:y0-110,q),w:130,h:130,g:[-3,3,-2][i],t0:l,de:'cima',dur:.26,sd:i+2},()=>em(0,0,O.folha(120,120,{linhas:0,sd:i+3,cor:KP[i],x:txt([A,B,Cc][i],60,84,80,{a:'middle'})}),0,mist(1.500,.840,q)))})()
     +(t>c+i*.16?bota(t,{x:x+256,y:322,w:120,h:150,g:5,t0:c+i*.16,de:'cima',dur:.26,sd:i+6},()=>O.folha(106,146,{linhas:0,sd:i+2,x:lista(8,k=>{const on=t>c+.5+k*.16+i*.05;return`<path d="M12 ${12+k*16}h10v10h-10z" fill="${on?C.fol:C.cin}"/><path d="M32 ${17+k*16}h60" stroke="${C.cin}" stroke-width="6" stroke-linecap="round"/>`})})):'')}).join('')
   +(t>c+.3?poeTira(t,c+.3,li,60,640,70,-1.500,'cima',{cor:C.tom,tin:C.pap}):''))},
// 3. três tabelas e o que não consta
(t,s)=>{const[nc,pg]=s.d,a=s.q('vieram')-.35,b=s.q('página')-.4,c=s.q('faltava')-.3,d=s.q('consta')-.5,IT=['preço','equipe','multa'];
  return voo(t,[330,344,1.120],[a,720,344,1.050,.9])(claro()+O.madeira(604)
   +bota(t,{x:60,y:272,w:300,h:330,t0:s.c+.02,de:'esq',dur:.34,sd:3},()=>em(0,0,busto('exemplo',t),0,1.060))+(t<a+.2?[0,1,2].map(i=>em(470+i*130,250+Math.sin(t*2+i)*8,let_('ABC'[i],KP[i],60),[-5,4,-3][i])).join(''):'')
   +[0,1,2].map(i=>{const h=a+i*.22;return t>h?bota(t,{x:400+i*272,y:92,w:260,h:470,g:[-1.500,1,-1][i],t0:h,de:'dir',dur:.34,sd:i+4},()=>peca(corta(254,462,i+5,2),C.pap,`<path d="M0 0H254V84H0Z" fill="${KP[i]}"/>`+txt('ABC'[i],127,64,66,{a:'middle'})+IT.map((n,k)=>{const fa=i===1&&k===2;return txt(n,22,134+k*116,30,{f:'l'})+(fa&&t>d?'':`<path d="M22 ${164+k*116}h${[150,120,140][(i+k)%3]}" stroke="${fa&&t>c?C.ver:C.tin}" stroke-opacity="${fa?.3:.6}" stroke-width="14" stroke-linecap="round"/>`)+(t>b+.1*(i+k)&&!fa?`<path d="M166 ${108+k*116}h76v34h-76z" fill="#ffe08a"/>`+txt('p. '+[12,4,31,7,12,19,3,22,9][i*3+k],204,133+k*116,24,{a:'middle',f:'l'}):'')}).join(''))):''}).join('')
   +(t>d?bota(t,{x:690,y:388,w:250,h:90,g:-5,t0:d,de:'perto',dur:.26,sd:7},()=>tira(nc,48,C.tom,C.pap,4).s):''))},
// 4. a mais barata que virou a mais cara
(t,s)=>{const[A,B,Cc,cab]=s.d,L=[A,B,Cc],a=s.q('B')-.35,b=s.q('barata')-.35,m=s.q('material')-.4,c=s.q('doze')-.4,d=s.q('cara')-.4,k=s.q('A')-.5,nu=(v,q)=>String(Math.round(+v.replace('.','')*q)).replace(/(\d)(\d{3})$/,'$1.$2');
  return voo(t,[520,344,1.100],[m,640,344,1.050,.9])(esc()+O.madeira(604)
   +bota(t,{x:110,y:74,w:780,h:520,g:-.6,t0:s.c+.02,de:'esq',dur:.34,sd:5},()=>peca(corta(770,510,7,2),C.pap,`<path d="M0 0H770V86H0Z" fill="${C.am}"/>`+txt(cab[0],34,60,42)+txt(cab[1],470,60,42,{a:'end'})+(t>c?txt(cab[2],738,60,42,{a:'end'}):'')
     +L.map((r,i)=>{const on=t>k+i*.2,bx=i===1,hi=bx&&t>b&&t<c,cr=bx&&t>d,q=suave(lim((t-c-.2-i*.15)/.8));return on?`<path d="M18 ${106+i*130}H752V${222+i*130}H18Z" fill="${cr?'#f3bfb0':hi?'#cfe5c8':i%2?'#f3e9d2':'#fbf6ea'}"/>`+em(44,122+i*130,let_(r[0],KP[i],60))+txt(r[1],470,188+i*130,62,{a:'end',cor:hi?C.fol:C.tin})+(t>c?txt(nu(r[2],q),738,188+i*130,62,{a:'end',cor:cr?C.ver:C.tin}):''):''}).join('')))
   +(t>b&&t<c?poeTira(t,b,'a mais barata',44,742,372,-3,'perto',{cor:C.fol,tin:C.pap,t1:c-.05,para:'dir'}):'')
   +(t>m?bota(t,{x:930,y:300,w:140,h:140,t0:m,de:'dir',dur:.3,sd:3},()=>O.balde(C.azu))+bota(t,{x:1070,y:214,w:90,h:270,g:8,t0:m+.1,de:'dir',dur:.3,sd:4},()=>em(0,0,O.vassoura(C.tom),0,.720))+poeTira(t,m+.25,'à parte',50,1040,500,-3,'baixo',{cor:C.am}):'')
   +(t>d?poeTira(t,d,'a mais cara',54,1080,126,4,'perto',{cor:C.tom,tin:C.pap}):''))},
// 5. o agente novo acha o quarto que não existe
(t,s)=>{const[q4,q3,pg]=s.d,a=s.q('montou')-.4,b=s.q('novo')-.6,c=s.q('achou')-.35,d=s.q('três')-.35,e=s.q('quatro')-.4,pe=(n,x,y)=>lista(n,i=>em(x+i*62,y,O.gente({pele:['#8d5a3b','#f0c8a0','#c98d62','#6f452c'][i],cabelo:'#2a1a12',tipo:['curto','coque','cacho','chanel'][i],roupa:C.ceu,boca:1,pisca:pisca(t+i)}),0,.300));
  return voo(t,[360,344,1.110],[b-.1,694,344,1.050,1])(mal()+O.madeira(604)
   +bota(t,{x:90,y:90,w:400,h:330,g:-1,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>O.folha(390,320,{linhas:0,sd:5,x:txt('Minha tabela',195,58,42,{a:'middle',cor:C.ver})+(t>d?`<path d="M20 84H368V290H20Z" fill="#f6e3dc"/>`+txt('C: '+q4,42,138,44):`<path d="M34 110h310M34 158h250M34 206h290M34 254h180" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`)}))
   +(t>e-.3?pe(4,118,262):'')+(t<b+.3?bota(t,{x:150,y:300,w:290,h:300,t0:s.c+.14,t1:b,para:'baixo',de:'baixo',dur:.34,sd:5},()=>em(0,0,busto('exemplo',t),0,1)):'')
   +(t>a&&t<b?poeTira(t,a,'não confere',52,640,200,-5,'perto',{cor:C.tom,tin:C.pap,t1:b-.04,para:'cima'}):'')
   +(t>b?bota(t,{x:mist(600,950,suave(lim((t-c)/.6))),y:276,w:280,h:330,t0:b,de:'dir',dur:.36,sd:6},()=>em(0,0,ag(t,{...NV,olha:t>d?-1:0,boca:t>c?2:1},C.tom,3),0,1.080)):'')
   +(t>c?bota(t,{x:540,y:90,w:400,h:330,g:1.500,t0:c,de:'baixo',dur:.34,sd:7},()=>O.folha(390,320,{linhas:0,sd:6,cor:KP[2],x:txt('Proposta C',195,58,42,{a:'middle',cor:C.ver})+`<path d="M248 262h122v40h-122z" fill="${C.pap}"/>`+txt(pg,309,290,26,{a:'middle',f:'l'})+(t>d?txt(q3,42,138,44):`<path d="M34 110h310M34 158h250" stroke="${C.pap}" stroke-width="14" stroke-linecap="round"/>`)}))+(t>d+.2?pe(3,600,256):''):'')
   +(t>e+.2?risca(t,e+.2,.4,laco(336,320,48,58,7),{cor:C.ver,esp:9}):''))},
// 6. três erros plantados
(t,s)=>{const[e1,e2,e3,ps]=s.d,a=s.q('provo')-.3,b=s.q('plantei')-.4,h=[s.q('preço')-.3,s.q('multa')-.3,s.q('conta')-.3],k=[s.q('achou')-.2,s.q('também')-.25,s.q('passou')-.25],L=[e1,e2,e3];
  return voo(t,[760,330,1.120],[a,600,344,1.060,.9],[k[2],640,344,1.040,.6])(areia()+O.madeira(604)
   +bota(t,{x:880,y:276,w:280,h:330,t0:s.c+.02,de:'dir',dur:.34,sd:4},()=>em(0,0,ag(t,{...NV,olha:-1,boca:t>k[2]?4:1},C.tom,3),0,1.080))+(t<a+.2?poeTira(t,s.c+.2,'dá para confiar?',56,620,250,-3,'esq',{cor:C.am,t1:a,para:'esq'}):'')
   +(t>a?bota(t,{x:150,y:72,w:640,h:530,g:-.8,t0:a,de:'esq',dur:.34,sd:5},()=>peca(corta(630,520,7,2),C.pap,`<path d="M0 0H630V78H0Z" fill="${C.cin}"/>`+txt('cópia',315,56,46,{a:'middle'})+L.map((n,i)=>{const y=96+i*138,o=t>h[i];return`<path d="M22 ${y}H608V${y+122}H22Z" fill="${t>k[i]?(i===2?'#f3bfb0':'#cfe5c8'):'#f3e9d2'}"/>`+(o?txt(n,150,y+78,50):`<path d="M150 ${y+62}h${[320,260,300][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)}).join(''))):'')
   +(t>b?[0,1,2].map(i=>{const hh=b+.15+i*.28,q=volta(lim((t-hh)/.4));return t>hh?em(232,mist(290,290,0)+i*138-62,`<g transform="scale(${n1(q*100)/100})"><path d="M-34 24Q0 6 34 24Z" fill="${C.mae}"/><path d="M0 18V-16" stroke="${C.fol}" stroke-width="8" stroke-linecap="round"/><path d="M0-12Q-30-14-34-40Q-6-38 0-12ZM0-16Q28-20 32-46Q4-42 0-16Z" fill="${C.fol}"/></g>`,Math.sin(t*3+i)*3):''}).join(''):'')
   +k.map((x,i)=>t>x?(i===2?bota(t,{x:606,y:452,w:230,h:90,g:-6,t0:x,de:'perto',dur:.24,sd:3},()=>tira(ps,54,C.ver,C.pap,4).s):certo(t,x,710,224+i*138,38,{esp:20})):'').join(''))},
// 7. uma linha a mais na missão
(t,s)=>{const[rf,tt]=s.d,a=s.q('linha')-.35,b=s.q('refaça')-.3,c=s.q('segunda')-.35,d=s.q('três')-.35;
  return voo(t,[480,344,1.110],[c,660,344,1.050,.9])(claro()+O.madeira(604)
   +bota(t,{x:140,y:76,w:620,h:490,g:-1,t0:s.c+.02,de:'esq',dur:.34,sd:5},()=>peca(corta(610,480,7,2),C.pap,txt('Missão',34,68,50,{cor:C.ver})+[0,1,2,3].map(i=>`<path d="M34 ${118+i*58}h${[440,360,400,300][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`).join('')+(t>a?`<path d="M20 342H592V440H20Z" fill="${C.am}"/>`:'')+(t>b?mao(rf.slice(0,Math.ceil(rf.length*lim((t-b)/.9))),40,412,64,C.ver,-.4,'start'):'')))
   +(t>a&&t<c?em(mist(200,600,lim((t-b)/.9)),480+Math.sin(t*26)*3*(t>b),O.lapis(C.tom),-36,1):'')
   +(t>c?bota(t,{x:870,y:276,w:280,h:330,t0:c,de:'dir',dur:.34,sd:6},()=>em(0,0,ag(t,{...NV,olha:-1,boca:t>d?2:1},C.tom,3),0,1.080))+[0,1,2].map(i=>t>d-.3+i*.2?em(840+i*130,238,bota(t,{x:-46,y:-46,w:92,h:92,t0:d-.3+i*.2,de:'perto',dur:.24,sd:i+2},()=>em(46,46,peca(roda(44,i+4),C.fol,`<path d="M-20 2l14 16 26-36" fill="none" stroke="${C.pap}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`)))):'').join('')+(t>d+.3?poeTira(t,d+.3,tt,66,970,74,-2,'cima',{cor:C.tom,tin:C.pap}):''):''))},
// 8. a assembleia decide
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('novo')-.4,s.q('decide')-.4],v=s.q('assembleia')-.5,P=['#8d5a3b','#f0c8a0','#c98d62','#6f452c','#ecb48c','#a8693f'],Q=['#1d120c','#8d8a82','#2a1a12','#1d120c','#8a3f1d','#2a1a12'],T=['coque','curto','cacho','black','liso','topete'],R=[C.tom,C.azu,C.fol,C.am,C.ros,C.pet];
  return voo(t,[620,344,1.070],[v,650,344,1.030,.8])(areia()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[58,54,54][i],[330,350,340][i],82+i*112,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:960,y:110,w:250,h:380,t0:s.c+.1,de:'dir',dur:.34,sd:3},()=>em(0,0,O.predio(C.ros,4),0,.940))
   +lista(6,i=>{const k=v+i*.09;return t>k?bota(t,{x:610+(i%3)*190+(i>2?-90:0),y:i>2?408:330,w:190,h:230,t0:k,de:'baixo',dur:.28,sd:i+4,mudo:i%2},()=>em(0,0,O.gente({pele:P[i],cabelo:Q[i],tipo:T[i],roupa:R[i],boca:i%2?1:2,pisca:pisca(t+i*.5)}),0,.700)+(i<5?'':em(120,90,O.folha(74,94,{linhas:3,sd:3}),8))):''}))}];
CENAS['agentes-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir',7:'baixo'};
CENAS['agentes-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+[0,1,2].map(i=>em([60,250,1030][i],586,O.pilha([14,10,15][i],176,i+3))+em([108,298,1078][i],586-[14,10,15][i]*9.700-80,let_('ABC'[i],KP[i],66),[-5,4,-3][i])).join(''),x:()=>em(300,44,tira('131 páginas.',112,C.am,C.tin,4).s,-2)+em(350,190,tira('Quem confere?',104,C.tom,C.pap,6).s,1.500)};}
