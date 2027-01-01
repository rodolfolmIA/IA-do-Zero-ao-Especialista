// Quem escreveu não vê o próprio erro. Um ajudante com a mesa só dele, a missão por escrito e poucas chaves.
{const esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),mal=()=>fundo('#d9d3e3',pontos('#cbc3d8',-60,-60,44,32,21,8)),
 EU={pele:'#c98d62',cabelo:'#2a1a12',tipo:'cacho',roupa:C.ros,brinco:C.am},
 ag=(t,o={})=>O.gente({pele:'#a8693f',cabelo:'#1d120c',tipo:'curto',roupa:C.fol,oculos:1,boca:1,pisca:pisca(t+1.300),...o})+recorta(`<path d="M84 232H156V300H84Z" fill="${C.pap}"/><path d="M92 196L84 236M148 196L156 236" stroke="${C.pap}" stroke-width="9" stroke-linecap="round"/>`,5)+`<path d="M104 258h32v22h-32z" fill="none" stroke="${C.fol}" stroke-width="5"/>`,
 mesa=(w=430,cor=C.mad)=>O.escrivaninha(w,cor),pap=(x,y,g,s=.5,cor=C.pap,sd=3)=>em(x,y,O.folha(150,180,{linhas:4,sd,cor}),g,s);
CENAS['agentes-teoria']=[
// 1. o erro que ninguém viu
(t,s)=>{const[fr,vi]=s.d,a=s.q('Viu')-.25,b=s.q('Quem')-.3,c=s.q('escreve')-.35,d=s.q('quis')-.3;
  return voo(t,[640,330,1.120],[b,560,300,1.230,2.600],[d,560,300,1.300,1.200])(esc()
   +bota(t,{x:120,y:170,w:1040,h:250,g:-1.500,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>peca(corta(1040,230,6,2.400),C.pap,txt(fr,520,142,70,{a:'middle'})))
   +(t>a?poeTira(t,a,vi,66,420,440,-3,'baixo',{cor:C.am}):'')+(t>c?bota(t,{x:880,y:360,w:180,h:120,g:-8,t0:c,de:'dir',dur:.3,sd:3},()=>O.lapis(C.am)):'')
   +(t>d?risca(t,d,.5,laco(578,290,92,52,24),{cor:C.tom,esp:12}):''))},
// 2. a mesa só dele
(t,s)=>{const[ms,mz,rs]=s.d,a=s.q('ajudante')-.4,b=s.q('missão')-.4,c=s.q('mesa')-.4,d=s.q('Ele')-.2,e=s.q('devolve')-.5,f=s.q('bagunça')-.5,n=Math.floor(lim((t-d)/1.600)*9);
  return voo(t,[520,344,1.090],[c,700,344,1.040,.9],[e,640,344,1.040,.6])(claro()+O.madeira(598)
   +bota(t,{x:70,y:226,w:280,h:300,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>em(0,0,O.gente({...EU,boca:1,pisca:pisca(t),olha:1}),0,.930))+em(50,470,bota(t,{x:0,y:0,w:330,h:150,t0:s.c+.1,de:'baixo',dur:.3,sd:4},()=>mesa(330,C.mae)))
   +(t>a?bota(t,{x:760,y:212,w:280,h:300,t0:a,de:'dir',dur:.34,sd:5},()=>em(0,Math.sin(t*9)*2*(t>d&&t<e),ag(t,{olha:t>d&&t<e?(Math.floor(t*2)%2?1:-1):-1}),0,1)):'')+(t>c?bota(t,{x:650,y:450,w:520,h:170,t0:c,de:'baixo',dur:.34,sd:6},()=>mesa(520)):'')
   +lista(n,i=>bota(t,{x:640+(i*97)%470,y:[402,420,384][i%3]-(i>5?34:0),w:80,h:90,g:(i*37)%50-25,t0:d+i*.178,de:'cima',dur:.2,sd:i+2,mudo:i%2},()=>pap(0,0,0,.460,[C.pap,C.am,C.ceu,C.ros][i%4],i+2)))
   +(t>b?salta(t,b,.7,[330,300],[760,140],120,peca(corta(170,90,4,2),C.am,txt(ms,85,56,34,{a:'middle'})),{g:-4,fica:t<d?1:0}):'')+(t>c+.3?poeTira(t,c+.3,mz,52,1030,96,-2,'cima',{cor:C.am,t1:e,para:'cima'}):'')
   +(t>e?salta(t,e,.8,[780,330],[380,300],150,peca(corta(170,110,6,2),C.pap,`<path d="M24 34h110M24 60h80" stroke="${C.fol}" stroke-width="12" stroke-linecap="round"/><path d="M110 84l12 12 24-30" fill="none" stroke="${C.fol}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`),{g:3})+poeTira(t,e+.5,rs,52,420,200,-3,'perto',{cor:C.fol,tin:C.pap}):''))},
// 3. olhos novos acham o preço trocado
(t,s)=>{const[a1,a2,pt]=s.d,a=s.q('preço')-.4,b=s.q('chegou')-.4,c=s.q('compara')-.3,d=s.q('acha')-.35,L=[['Entrada','R$ 20'],['Salada','R$ 32'],['Bolo',0],['Suco','R$ 12'],['Café','R$ 8']],q=t>b?lim((t-c)/(d-c)):0,yl=t>c?214+Math.min(2,q*2.600)*72:130;
  const T=(k,x,g,h)=>bota(t,{x,y:96,w:390,h:470,g,t0:h,de:k?'dir':'esq',dur:.34,sd:k+4},()=>O.folha(380,460,{linhas:0,sd:k+5,x:txt(k?'Tabela nova':'Cardápio',190,62,42,{a:'middle',cor:C.ver})+L.map(([n,v],i)=>txt(n,28,138+i*72,34,{f:'l'})+txt(v||(k?a2:a1),352,138+i*72,36,{a:'end',cor:!v&&t>d?C.ver:C.tin})+`<path d="M24 ${158+i*72}h332" stroke="${C.cin}" stroke-width="3"/>`).join('')}));
  return voo(t,[500,344,1.110],[b,700,344,1.040,.9])(areia()+O.madeira(598)+T(0,110,-1,s.c+.03)+T(1,530,1,s.c+.2)
   +(t<b+.2?bota(t,{x:950,y:300,w:260,h:300,t0:s.c+.3,t1:b,para:'dir',de:'dir',dur:.3,sd:3},()=>em(0,0,O.gente({...EU,boca:1,pisca:t>a-.3?.9:pisca(t),olha:-1}),0,1)):'')
   +(t>b?bota(t,{x:950,y:292,w:260,h:300,t0:b,de:'baixo',dur:.34,sd:5},()=>em(0,0,ag(t,{olha:-1,boca:t>d?2:1}),0,1.020)):'')
   +(t>c-.1&&t<d+.1?em(mist(300,720,(Math.sin(t*5)+1)/2),yl,O.lupa(48,'','li'),0,.900):'')+(t>d?risca(t,d,.35,laco(430,364,76,36,31),{cor:C.ver,esp:9})+risca(t,d+.15,.35,laco(850,368,76,36,32),{cor:C.ver,esp:9})+poeTira(t,d+.3,pt,58,1000,110,-3,'dir',{cor:C.tom,tin:C.pap}):''))},
// 4. quatro linhas
(t,s)=>{const L=s.d,a=s.q('conversa')-.5,b=s.q('Quatro')-.4,h=[s.q('procurar')-.35,s.q('onde')-.2,s.q('entregar')-.4,s.q('proibido')-.35];
  return voo(t,[420,330,1.130],[b-.1,640,344,1.050,.9])(mal()+O.madeira(598)
   +(t<b+.2?bota(t,{x:110,y:110,w:420,h:380,t0:s.c+.03,t1:b,para:'esq',de:'esq',dur:.32,sd:4},()=>O.janela(410,370,{barra:C.pet},[0,1,2].map(i=>`<path d="${corta(i%2?250:220,68,i+2,1.500)}" transform="translate(${i%2?136:22} ${26+i*92})" fill="${i%2?C.am:C.ceu}"/><path d="M${i%2?160:46} ${60+i*92}h${i%2?160:130}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`).join('')))+bota(t,{x:640,y:280,w:280,h:310,t0:s.c+.16,t1:b,para:'dir',de:'dir',dur:.32,sd:5},()=>em(0,0,ag(t,{boca:3,olha:-1}),0,1.040))
     +(t>a?em(560,120,bota(t,{x:0,y:0,w:60,h:460,t0:a,t1:b,para:'cima',de:'cima',dur:.26,sd:2},()=>peca(corta(54,460,5,2),C.noi)))+poeTira(t,a+.3,'não viu',58,800,200,4,'perto',{cor:C.tom,tin:C.pap,t1:b,para:'cima'}):''):'')
   +(t>b?bota(t,{x:220,y:70,w:640,h:530,g:-1,t0:b,de:'baixo',dur:.34,sd:6},()=>peca(corta(630,510,7,2),C.pap,L.map(([x,y],i)=>t>h[i]?`<path d="M28 ${24+i*120}H602V${128+i*120}H28Z" fill="${[C.am,C.ceu,C.mos,'#f0c0b2'][i]}"/>`+txt(x,48,62+i*120,36,{cor:C.ver})+mao(y.slice(0,Math.ceil(y.length*lim((t-h[i]-.1)/.55))),48,110+i*120,48,C.tin,-.4,'start'):'').join('')))+bota(t,{x:910,y:300,w:270,h:300,t0:b+.2,de:'dir',dur:.34,sd:5},()=>em(0,0,ag(t,{boca:t>h[3]?2:1,olha:-1}),0,1)):''))},
// 5. o combinado que ele não conhecia
(t,s)=>{const[pd,ou]=s.d,a=s.q('conferiu')-.35,b=s.q('outra')-.3;
  return voo(t,[620,330,1.120],[a,660,344,1.060,.7])(esc()+O.madeira(598)
   +bota(t,{x:100,y:130,w:610,h:180,g:-1,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>O.recado(t,'Você',pd,600,{z:54,n:Math.floor((t-s.c-.2)*6)}))+bota(t,{x:850,y:280,w:290,h:315,t0:s.c+.15,de:'dir',dur:.34,sd:5},()=>em(0,0,ag(t,{boca:t>a?4:1,olha:-1}),0,1.060))
   +(t>a?[0,1,2].map(i=>bota(t,{x:140+i*190,y:410,w:150,h:170,g:[-5,3,-2][i],t0:a+i*.14,de:'dir',dur:.26,sd:i+4},()=>O.folha(150,170,{linhas:4,sd:i+3,cor:[C.pap,C.ros,C.ceu][i]})+(t>b?`<path d="M100 118l14 16 28-36" fill="none" stroke="${C.fol}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`:''))).join(''):'')+(t>b?poeTira(t,b+.1,ou,54,430,328,-3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 6. as três chaves
(t,s)=>{const L=s.d,a=s.q('chaves')-.45,b=s.q('lê')-.3,c=s.q('mudar')-.5,d=s.q('poucos')-.4,e=s.q('olhando')-.4,K=[C.fol,C.azu,C.ver];
  return voo(t,[560,344,1.090],[c,700,344,1.050,.8])(areia()+O.madeira(598)
   +bota(t,{x:200,y:92,w:800,h:50,t0:s.c+.02,de:'cima',dur:.3,sd:3},()=>peca(corta(800,46,4,2),C.mae))
   +L.map((n,i)=>{const h=a+i*.16,v=i===2&&t>c?suave(lim((t-c)/.5)):0,sw=Math.sin(t*2.400+i)*5,x=290+i*270;return t>h?em(x,128,em(0,0,`<path d="M0 0V40" stroke="${C.tin}" stroke-width="7"/>`+em(0,34,bota(t,{x:-75,y:0,w:150,h:200,t0:h,de:'cima',dur:.28,sd:i+2},()=>em(104,0,O.chave(K[i]),90,1.150)+em(0,176,peca(corta(150,62,i+3,1.800),t>b&&i<2?C.am:C.pap,txt(n,75,43,36,{a:'middle'}))))),sw)):''}).join('')
   +(t>b&&t<c?certo(t,b,290,420,44,{esp:20})+certo(t,b+.2,560,420,44,{esp:20}):'')
   +(t>d?bota(t,{x:660,y:396,w:260,h:210,t0:d,de:'baixo',dur:.3,sd:6},()=>em(20,10,O.tranca(0),0,1.200)):'')+(t>e?bota(t,{x:960,y:300,w:270,h:300,t0:e,de:'dir',dur:.32,sd:7},()=>em(0,0,O.gente({...EU,boca:1,pisca:pisca(t),olha:-1}),0,1))+em(1010,172,bota(t,{x:0,y:0,w:170,h:110,t0:e+.15,de:'perto',dur:.24,sd:2},()=>em(0,0,O.olho(),0,1))):''))},
// 7. chamar ou ficar
(t,s)=>{const[m1,m2,m3,m4]=s.d,a=s.q('leitura')-.55,b=s.q('conferir')-.55,c=s.q('Ajuste')-.3,d=s.q('Fique')-.25;
  return voo(t,[640,344,1.060],[a,380,344,1.110,.8],[c,880,344,1.110,.8],[s.fim-.8,640,344,1.030,.6])(claro()+`<g transform="translate(640 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="#f0cfc4"/></g>`
   +bota(t,{x:220,y:310,w:260,h:300,t0:s.c+.03,de:'baixo',dur:.34,sd:3},()=>em(0,0,ag(t,{olha:1}),0,1))+bota(t,{x:830,y:310,w:260,h:300,t0:s.c+.14,de:'baixo',dur:.34,sd:4},()=>em(0,0,O.gente({...EU,boca:t>d?2:1,pisca:pisca(t),olha:-1}),0,1))
   +(t>a?em(118,590,bota(t,{x:-60,y:-250,w:150,h:250,t0:a,de:'cima',dur:.3,sd:5},()=>em(60,250,O.pilha(9,130,4))))+poeTira(t,a+.2,m1,56,330,80,-2,'cima',{cor:C.am}):'')+(t>b?poeTira(t,b,m2,52,330,186,2,'esq',{cor:C.ceu})+em(500,330,bota(t,{x:0,y:0,w:120,h:150,t0:b+.15,de:'dir',dur:.28,sd:2},()=>O.lupa(40,'','ch'))):'')
   +(t>c?poeTira(t,c,m3,56,940,80,2,'cima',{cor:C.am})+em(1080,390,bota(t,{x:0,y:0,w:150,h:60,t0:c+.2,de:'dir',dur:.28,sd:3},()=>em(0,0,O.lapis(C.tom),-20,.700))):'')+(t>d?poeTira(t,d,m4,52,930,186,-2,'dir',{cor:C.fol,tin:C.pap}):''))},
// 8. três cuidados, três erros de propósito
(t,s)=>{const L=s.d,h=[s.q('Missão')-.25,s.q('chaves')-.55,s.q('plante')-.35],v=s.q('Vasco')-.4,e=s.q('três')-.35;
  return voo(t,[520,344,1.090],[v-.1,680,344,1.030,.9])(areia()+O.madeira(598)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[350,310,330][i],82+i*116,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:690,y:92,w:340,h:400,g:2,t0:s.c+.1,de:'dir',dur:.34,sd:5},()=>O.folha(330,390,{linhas:8,y0:50,passo:42,sd:6}))+(t>h[2]?[0,1,2].map(i=>{const k=i?e+i*.14:h[2]+.35;return t>k?em(760+[0,150,60][i],190+i*100,bota(t,{x:-26,y:-26,w:52,h:52,t0:k,de:'cima',dur:.22,sd:i+2},()=>em(26,26,peca(roda(25,4),C.tom,txt('!',0,15,44,{a:'middle',cor:C.pap}))))):''}).join(''):'')
   +(t>v?bota(t,{x:940,y:276,w:310,h:325,t0:v,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t),0,1.050)):''))}];
CENAS['agentes-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir',7:'baixo'};
CENAS['agentes-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(90,186,ag(1),0,1.200)+em(40,440,O.escrivaninha(440),0,1)+pap(880,360,-12,.62)+pap(1040,330,10,.62,C.am)+pap(960,420,-4,.56,C.ceu),x:()=>em(240,36,tira('Um ajudante',116,C.am,C.tin,4).s,-2)+em(450,176,tira('só para isso.',104,C.tom,C.pap,6).s,1.500)};}
