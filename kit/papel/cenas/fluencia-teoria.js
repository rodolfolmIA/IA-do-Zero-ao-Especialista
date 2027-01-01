// A bancada: uma tábua vira cadeira, e cada passo do método é um gesto de marcenaria.
{const ofi=()=>O.painel('#2c5a63','#244c54'),passo1=(t,t0,x,cx,y,o={})=>poeTira(t,t0,x,64,cx,y,-2,'cima',{cor:C.am,...o}),COR=[C.am,C.ceu,C.ros,'#a9cfae',C.mar],mestra=(t,o={})=>O.gente({pele:'#a8693f',cabelo:'#8d8a82',tipo:'coque',roupa:C.fol,oculos:1,pisca:pisca(t),...o}),ficha=(i=0)=>peca(corta(150,96,i+5,1.400),C.pap,`<path d="M0 0H150V24H0Z" fill="${C.ver}"/>${lista(3,k=>`<path d="M16 ${42+k*18}h${[108,92,64][k]}" stroke="${C.cin}" stroke-width="7" stroke-linecap="round"/>`)}`,0);
CENAS['fluencia-teoria']=[
// 1. não sai cortando: há uma ordem
(t,s)=>{const[sc,L]=s.d,n=s.q('não')-.25,g=s.q('Segue')-.25,c=s.q('cinco')-.45,a=t<n?doze(t)*260%360:0;
  return voo(t,[560,350,1.100],[g,640,344,1.030,.8])(ofi()+O.madeira(560)
   +(t<g+.34?bota(t,{x:440,y:250,w:420,h:330,t0:s.c+.02,t1:g,para:'baixo',de:'baixo',dur:.36,sd:3},()=>O.serra(a)+em(Math.min(0,-300+(doze(t)-s.c)*70)-250,104,O.tabua(420,58,6)))
     +(t>n?xis(t,n,650,330,150,{cor:C.ver,esp:26})+poeTira(t,n+.3,sc,66,650,84,-3,'cima',{cor:C.pap,t1:g,para:'cima'}):''):'')
   +(t>g+.1?L.map((x,i)=>{const h=i?c+i*.15:g+.25;return t>h?bota(t,{x:i%2?700:190,y:86+Math.floor(i/2)*150,w:400,h:126,g:[-1.500,1,1,-1,-1][i],t0:h,de:i%2?'dir':'esq',dur:.34,sd:i+3,mudo:0},()=>reta(`M60 4V-40M340 4V-40`,C.cin,4)+peca(corta(i===4?400:400,112,i+9,2),COR[i],`<circle cx="62" cy="56" r="36" fill="${C.tin}"/>`+txt(i+1,62,74,50,{a:'middle',cor:COR[i]})+txt(x,118,77,58))):''}).join(''):''))},
// 2. riscar antes de cortar
(t,s)=>{const[r,p,f]=s.d,a=s.q('antes')-.2,b=s.q('serve')-.5,c=s.q('fica')-.3,q=suave(lim((t-a)/2.4)),P=[[330,470],[330,300],[560,280],[790,300],[790,470]],i=Math.min(3,Math.floor(q*4)),k=q*4-i,x=mist(P[i][0],P[i+1][0],k),y=mist(P[i][1],P[i+1][1],k);
  return voo(t,[600,350,1.100],[b-.1,640,344,1.040,.9])(ofi()+O.madeira(590)
   +bota(t,{x:170,y:226,w:800,h:300,g:-1,t0:s.c+.02,de:'esq',dur:.38,sd:4},()=>O.tabua(800,300,8))
   +passo1(t,s.c+.1,r,300,88)
   +risca(t,a,2.4,P,{cor:C.azu,esp:10})+(t>a&&t<a+2.8?em(x-14,y-22,O.escreve(),0,1):'')
   +(t>a+2.2?risca(t,a+2.3,.3,[[330,380],[560,374],[790,380]],{cor:C.azu,esp:10,s:3}):'')
   +(t>b?bota(t,{x:850,y:74,w:330,h:190,g:3,t0:b,de:'dir',dur:.34,sd:6},()=>O.bilhete(p,320,182,C.am,{z:56})):'')
   +(t>c?bota(t,{x:880,y:316,w:330,h:190,g:-3,t0:c,de:'dir',dur:.34,sd:7},()=>O.bilhete(f,320,182,C.ceu,{z:56})):''))},
// 3. o que vai, o que fica e o que nunca sai
(t,s)=>{const[r,A,B,d,va,fi]=s.d,h=['Rascunho','resumo','comparação','conta'].map(w=>s.q(w)-.3),g=['Demissão','diagnóstico'].map(w=>s.q(w)-.3),c=s.f(2)-.1,e=s.q('sai')-.2,cx=(x,y,txt_,cor,tin)=>em(x,y,O.caixote(txt_,cor,27,250,tin),0,1.720);
  return voo(t,[640,344,1.040],[h[0]-.3,430,344,1.120,.8],[g[0]-.2,860,344,1.120,.9],[c,1720,344,1.060,1.100])(ofi()+O.madeira(588)+em(1500,0,O.madeira(588,C.mad,C.mae,71))
   +passo1(t,s.c+.1,r,640,70,{t1:h[0]-.1,para:'cima'})
   +[...A].map((x,i)=>t>h[i]?bota(t,{x:0,y:0,w:10,h:10,t0:h[i],de:'cima',dur:.34,sd:i+2},()=>{const z=tira(x,50,COR[i],C.tin,i+3);return em(345-z.w/2+[-14,18,-6,10][i],322-i*64,z.s,[-2,2,-1,1.500][i])}):'').join('')+bota(t,{x:130,y:386,w:430,h:200,t0:s.c+.3,de:'esq',dur:.36,sd:5,mudo:1},()=>cx(0,0,va,C.fol,C.pap))
   +(t>g[0]-.4?bota(t,{x:1020,y:216,w:200,h:260,t0:g[0]-.1,de:'dir',dur:.36,sd:8},()=>em(0,0,mestra(t,{boca:3,olha:-1}),0,.860)):'')
   +B.map((x,i)=>t>g[i]?bota(t,{x:0,y:0,w:10,h:10,t0:g[i],de:'cima',dur:.34,sd:i+6},()=>{const z=tira(x,50,C.pap,C.tin,i+5);return em(880-z.w/2,322-i*66,z.s,[1.500,-2][i])}):'').join('')+bota(t,{x:700,y:386,w:430,h:200,t0:s.c+.45,de:'dir',dur:.36,sd:6,mudo:1},()=>cx(0,0,fi,C.tom,C.pap))
   +(t>c-.2?bota(t,{x:1540,y:150,w:430,h:430,t0:-9,sd:9},()=>em(0,0,O.cofre(t>c+.9?Math.min(270,(doze(t)-c-.9)*420):0),0,1.800))+(t<c+1?salta(t,c+.25,.75,[1290,110],[1755,330],130,()=>{const z=tira(d,54,C.ver,C.pap,4);return em(-z.w/2,-36,z.s)},{fica:0}):'')+(t>e?bota(t,{x:1890,y:330,w:190,h:230,t0:e,de:'dir',dur:.3,sd:3},()=>em(0,0,O.tranca(t<e+.4?1:0),0,1.850)):''):''))},
// 4. três fichas ou trezentas
(t,s)=>{const[r,f3,m1,f300,h130]=s.d,a=s.q('teste')-.2,a3=s.q('três')-.35,b=s.q('um',1)-.3,c=s.q('trezentas')-.35,d=s.q('hora')-.5,q=suave(lim((doze(t)-d)/1)),H=440*q;
  return voo(t,[640,344,1.040],[a-.1,400,350,1.160,1],[c-.2,820,344,1.040,1])(fundo('#dfe9e6',pontos('#cbdad6',-60,-60,44,32,21,8))+`<path d="M60 548H1240" stroke="${C.tin}" stroke-width="6" stroke-linecap="round"/>`
   +passo1(t,s.c+.1,r,330,92,{t1:a3-.1,para:'cima'})
   +(t>a?lista(3,i=>bota(t,{x:120+i*30,y:420-i*26,w:150,h:96,g:[-5,2,6][i],t0:a+i*.1,de:'esq',dur:.3,sd:i+3,mudo:i>0},()=>ficha(i)))+(t>a3?poeTira(t,a3,f3,54,216,284,-2,'esq',{cor:C.ceu}):''):'')
   +(t>b?`<path d="M390 543h130v5h-130z" fill="${C.ver}"/>`+poeTira(t,b+.1,m1,58,455,440,2,'cima',{cor:C.pap}):'')
   +(t>c?bota(t,{x:640,y:120,w:210,h:430,t0:c,de:'baixo',dur:.4,sd:8},()=>em(20,428,O.pilha(38,170,5,10.500)))+poeTira(t,c+.35,f300,50,745,62,-2,'cima',{cor:C.ceu}):'')
   +(t>d?peca(`M0 0H130V${n1(Math.max(6,H))}H0Z`,C.ver,'',0).replace('<path','<path').split('<path').join(`<path transform="translate(910 ${n1(548-H)})" `).replace(/transform="translate\(910 [\d.]+\)"  ?d="([^"]+)" transform="translate\((\d+) (\d+)\)"/g,(m,dd,x,y)=>`d="${dd}" transform="translate(${910+ +x} ${n1(548-H+ +y)})"`):'')
   +(t>d+.7?poeTira(t,d+.7,h130,84,1176,150,4,'dir',{cor:C.am}):''))},
// 5. a pilha na mesa
(t,s)=>{const[f,re]=s.d,a=s.q('trezentas')-.3,b=s.q('resumir')-.35;
  return voo(t,[640,340,1.060],[a-.1,640,340,1.100,1.500])(ofi()+O.madeira(520)
   +bota(t,{x:160,y:150,w:300,h:375,t0:s.c+.03,de:'esq',dur:.38,sd:3},()=>em(0,0,mestra(t,{boca:4,olha:1}),0,1.250))
   +lista(3,k=>bota(t,{x:520+k*190,y:130,w:190,h:420,t0:s.c+.15+k*.14,de:'baixo',dur:.36,sd:k+5,mudo:k>0},()=>em(10,[412,426,414][k],O.pilha([26,31,22][k],170,k+5,10.500))))
   +(t>a?poeTira(t,a,f,66,800,70,-2,'cima',{cor:C.am}):'')+(t>b?bota(t,{x:960,y:190,w:230,h:170,g:6,t0:b,de:'dir',dur:.32,sd:7},()=>O.bilhete(re,220,150,C.ros,{z:62})):''))},
// 6. quanto maior o estrago, maior a régua
(t,s)=>{const[r,ca,ol,D,qm]=s.d,a=s.q('quanto')-.2,b=s.q('cardápio')-.45,c=s.q('olhada')-.35,d=['laudo','contrato','pagamento'].map(w=>s.q(w)-.3),e=s.q('entende')-.4,q=.18+.82*suave(lim((doze(t)-a-.3)/2)),reg=(x,h,w=74)=>em(x,548-h,peca(corta(w,Math.round(h),3,1.500),'#efd394',lista(Math.floor(h/22),i=>`<path d="M0 ${14+i*22}h${i%5?22:40}" stroke="${C.mae}" stroke-width="${i%5?3:6}"/>`),0));
  return voo(t,[640,344,1.060],[b-.1,420,344,1.060,.9],[d[0]-.2,860,344,1.040,1])(ofi()+O.madeira(548)
   +passo1(t,s.c+.1,r,640,66,{t1:b-.1,para:'cima'})
   +(t<b+.34?bota(t,{x:0,y:0,w:10,h:10,t0:s.c+.1,t1:b,para:'baixo',de:'baixo',dur:.34,sd:2},()=>em(430,548-360*q,peca(pol([[0,40],[46,0],[84,52],[130,10],[170,60],[170,360*q],[0,360*q]],4,3),C.ver,''))+txt('estrago',515,594,44,{a:'middle',cor:C.pap})+reg(700,360*q,120)+txt('régua',760,594,44,{a:'middle',cor:C.pap})):'')
   +(t>b?bota(t,{x:120,y:150,w:280,h:380,g:-3,t0:b,de:'esq',dur:.36,sd:4},()=>O.folha(280,370,{linhas:0,sd:6,x:quebra(ca,44,240,`700 44px ${TIT}`).map((l,i)=>txt(l,140,70+i*48,44,{a:'middle',cor:C.ver})).join('')+em(140,262,O.prato(),0,1)}))+reg(430,96):'')
   +(t>c?em(530,200,bota(t,{x:0,y:0,w:170,h:110,t0:c,de:'perto',dur:.26,sd:3},()=>em(0,0,O.olho(),0,1.150)))+poeTira(t,c+.1,ol,52,620,330,2,'baixo',{cor:C.ceu}):'')
   +D.map((x,i)=>t>d[i]?bota(t,{x:770+i*58,y:130+i*56,w:230,h:300,g:[-4,0,4][i],t0:d[i],de:'dir',dur:.34,sd:i+5},()=>O.contrato(x,{sd:i+4,linhas:6})):'').join('')
   +(t>d[2]+.3?bota(t,{x:0,y:0,w:10,h:10,t0:d[2]+.3,de:'baixo',dur:.36,sd:8},()=>reg(1140,440)):'')
   +(t>e?poeTira(t,e,qm,46,880,62,-1,'cima',{cor:C.am}):''))},
// 7. a cadeira pronta leva assinatura
(t,s)=>{const[r,vo]=s.d,a=s.q('assinar')+.1,b=s.q('você')-.45,fe=s.q('ferramenta')-.45,q=lim((t-a-.2)/1.100),S=[[596,420],[622,372],[640,430],[672,384],[690,428],[724,392],[744,424],[800,402]],i=Math.min(6,Math.floor(q*7)),k=q*7-i,x=mist(S[i][0],S[i+1][0],k),y=mist(S[i][1],S[i+1][1],k);
  return voo(t,[600,350,1.120],[b-.1,660,344,1.050,.8])(ofi()+O.madeira(560)
   +bota(t,{x:200,y:112,w:320,h:470,t0:s.c+.02,de:'esq',dur:.38,sd:4},()=>em(0,0,O.cadeira(1),0,1.230))
   +passo1(t,s.c+.1,r,690,92)
   +bota(t,{x:540,y:270,w:330,h:220,g:-2,t0:s.c+.25,de:'baixo',dur:.34,sd:5,mudo:1},()=>reta('M0 60L-120 20',C.tin,4)+peca(corta(320,210,8,1.600),C.pap,mao('feito por',110,60,48)+`<path d="M34 178H286" stroke="${C.tin}" stroke-width="5"/>`))
   +(t>a+.2?risca(t,a+.2,1.100,S,{cor:C.azu,esp:9}):'')+(t>a&&t<a+1.700?em(x-14,y-22,O.escreve(),0,.950):'')
   +(t>b?poeTira(t,b,vo,62,900,186,3,'dir',{cor:C.tom,tin:C.pap}):'')+(t>fe?bota(t,{x:950,y:330,w:250,h:200,t0:fe,de:'dir',dur:.34,sd:9},()=>em(0,0,O.serra(0),0,.620))+xis(t,fe+.35,1080,430,74,{cor:C.ver,esp:20}):''))},
// 8. os cinco, e o Vasco
(t,s)=>{const[L]=s.d,h=['Riscar','separar','provar','medir','assinar'].map(w=>s.q(w)-.25),v=s.q('Vasco')-.35,e=s.q('relatório')-.5;
  return voo(t,[520,344,1.080],[v-.1,640,344,1.030,.8])(ofi()+O.madeira(584)
   +L.map((x,i)=>t>h[i]?bota(t,{x:150+i*34,y:66+i*100,w:440,h:96,g:[-1,1,-1,1,-1][i],t0:h[i],de:'esq',dur:.3,sd:i+3},()=>peca(corta(430,88,i+9,2),COR[i],`<circle cx="52" cy="44" r="30" fill="${C.tin}"/>`+txt(i+1,52,60,44,{a:'middle',cor:COR[i]})+txt(x,104,62,54))):'').join('')
   +(t>e?bota(t,{x:960,y:80,w:230,h:290,g:5,t0:e,de:'dir',dur:.34,sd:7},()=>O.folha(230,280,{linhas:7,sd:4,tit:''})+em(130,120,O.lupa(50,'','l8'))):'')
   +(t>v?bota(t,{x:800,y:262,w:320,h:325,t0:v,de:'baixo',dur:.4,sd:5},()=>em(0,0,busto('exemplo',t),0,1.060)):''))}];
CENAS['fluencia-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['fluencia-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>ofi()+O.madeira(590)+em(60,160,O.cadeira(1),0,1.200)+em(830,230,mestra(1,{boca:1,olha:-1}),0,1.300),x:()=>em(420,48,tira('Meça antes',92,C.am,C.tin,4).s,-2)+em(450,178,tira('de cortar',92,C.tom,C.pap,6).s,1.500)};}
