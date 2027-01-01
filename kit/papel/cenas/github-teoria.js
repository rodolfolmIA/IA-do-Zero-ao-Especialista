// Mudar sem medo de estragar: o medo é um rabisco com olhos, e a linha do projeto é um mapa só, filmado sem corte da cena 2 à 5.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 AUTOR={pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},REVE={pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am,oculos:1},Y=236,RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 olhos=(t,a,b,y,r,dx=0,dy=2,c=C.tin)=>pisca(t)?`<path d="M${n1(a-r)} ${n1(y)}h${n1(2*r)}M${n1(b-r)} ${n1(y)}h${n1(2*r)}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`:[a,b].map(x=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="#fff"/><circle cx="${n1(x+dx)}" cy="${n1(y+dy)}" r="${n1(r*.5)}" fill="${C.tin}"/>`).join(''),
 // o medo: q de 0 a 1 diz quanto do rabisco já existe
 bolo=(R,sd)=>memo('bolo'+[R,sd],()=>{const r=sem(sd);return Array.from({length:80},(_,i)=>{const a=i*1.94+(r()-.5)*.9,k=R*(.4+.6*r());return[Math.cos(a)*k*1.180,Math.sin(a)*k*.940]})}),
 medo=(t,x,y,R,q,z=1,treme=0)=>q<=0?'':em(x+Math.sin(t*26)*treme,y+Math.sin(t*2.300)*5,`<ellipse rx="${n1(R*.62)}" ry="${n1(R*.44)}" fill="${C.tin}" transform="scale(${lim((q-.25)/.35).toFixed(2)})"/>`+risca(q,0,1,bolo(R,7),{cor:C.tin,esp:10,mudo:1})+(q>.55?olhos(t,-R*.34,R*.34,-R*.1,R*.22,-R*.05,R*.07,'#fff'):''),0,z),
 arq=(s,z,w,sd,cor=C.pap)=>peca(corta(w,Math.round(z*1.620),sd,2),cor,em(z*.34,z*.24,`<path d="M0 0H${n1(z*.56)}L${n1(z*.84)} ${n1(z*.28)}V${n1(z*1.120)}H0Z" fill="${C.pap}" stroke="${C.azu}" stroke-width="${n1(z*.07)}"/><path d="M${n1(z*.18)} ${n1(z*.5)}h${n1(z*.46)}M${n1(z*.18)} ${n1(z*.78)}h${n1(z*.46)}" stroke="${C.azu}" stroke-width="${n1(z*.09)}"/>`)+txt(s,z*1.480,z*1.160,z)),
 // a folha do mapa, com dobras, rio, parque e quarteirões
 folhaMapa=()=>memo('mapa',()=>peca(corta(2440,690,14,3,60),'#dde6d3',`<path d="M1352 2C1312 120 1440 210 1392 330S1490 540 1440 688" fill="none" stroke="#bcd9dd" stroke-width="54"/><path d="M2170 380Q2300 350 2400 420V640Q2280 690 2180 640Z" fill="#c8daab"/><path d="M110 430h210v150h-210zM450 300h120v90h-120zM610 560h240v90h-240zM1900 440h150v180h-150zM2190 60h170v130h-170zM690 30h70v50h-70z" fill="#e9e6d2"/>`+[420,840,1260,1680,2100].map(x=>`<path d="M${x} 3V686" stroke="#071315" stroke-opacity=".09" stroke-width="5"/><path d="M${x+5} 3V686" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>`).join(''))),
 via=(d,cor,q=1,e=24)=>q<=0?'':`<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${q.toFixed(3)} 2"><path d="${d}" pathLength="1" stroke="#071315" stroke-opacity=".22" stroke-width="${e+10}" transform="translate(4 8)"/><path d="${d}" pathLength="1" stroke="${C.pap}" stroke-width="${e+12}"/><path d="${d}" pathLength="1" stroke="${cor}" stroke-width="${e}"/></g>`,
 est=(t,x,t0,cor,p=1e9)=>{if(t<t0)return'';ev(t0,'clique',.12);return em(x,Y,`<circle cx="3" cy="8" r="28" fill="#071315" opacity=".25"/><circle r="28" fill="${C.pap}"/><circle r="22" fill="${C.tin}"/><circle r="14" fill="${cor}"/>`,0,Math.max(.02,volta(lim((t-t0)/.3)))*(1+.55*Math.sin(3.1416*lim((t-p)/.4))))},
 // cartão de um commit: data em cima, explicação embaixo
 nota=(t,x,y,px,t0,dia,frase,cor,td,tf,sd)=>t<t0?'':`<path d="M${px} ${y>Y?Y+26:y+124}V${y>Y?y+4:Y-26}" stroke="${C.tin}" stroke-width="7"/>`+bota(t,{x:x-112,y,w:224,h:128,g:sd%2?-1.500:1.200,t0,de:y>Y?'baixo':'cima',dur:.26,sd},()=>peca(corta(224,128,sd,2),C.pap,`<path d="M0 0H224V50H0Z" fill="${cor}"/>`+(t>td?txt(dia,112,38,38,{a:'middle',cor:cor===C.am||cor===C.ceu?C.tin:C.pap}):'')+(t>tf?txt(frase,112,103,40,{a:'middle'}):`<path d="M30 90H194" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`))),
 loja=(p,barra,k=1,cor=C.pap)=>O.janela(320,268,{barra,sd:21,cor},em(75,10,O.pao())+em(160,196,txt(RS+p,0,0,88,{a:'middle'}),0,k)),
 tecla=(s,w,cor,ap)=>{const d=`M22 0H${w-22}Q${w} 0 ${w} 22V88Q${w} 110 ${w-22} 110H22Q0 110 0 88V22Q0 0 22 0Z`;return`<path d="${d}" transform="translate(5 14)" fill="#071315" opacity=".34"/>`+em(ap?4:0,ap?9:0,`<path d="${d}" fill="${cor}" stroke="${C.pap}" stroke-width="7"/>`+txt(s,w/2-26,83,84,{a:'middle',cor:C.pap}))},
 difere=()=>`<path d="M14 18H254V88H14Z" fill="#f2b9ad"/><path d="M14 104H254V176H14Z" fill="#c9dcb4"/>`+txt('- '+RS+'8',46,73,58,{cor:C.ver})+txt('+ '+RS+'9',40,160,58,{cor:'#33602b'}),
 // onde cada coisa mora no mapa: a cópia, a junção, a volta, o site e o cartão da conferência
 XC=1250,XM=1660,XR=1752,XS=1840,XD=1634,
 bz=u=>{const v=1-u,f=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;return[f(1565,1640,1595,XM),f(470,470,Y,Y)]},
mundo=t=>{const[,a,b,c,d]=PASSO,S=[a.q('vira')-.2,a.q('ponto')-.05,a.q('data')-.1],le=a.q('lembra')-.25,cm=a.q('commit')-.35,br=b.q('branch')-.3,cp=b.q('cópia')-.4,em0=b.q('Embaixo')-.35,mu=b.q('muda')-.05,ja=b.q('preço')-.25,
   al=c.q('Alguém')-.3,l2=c.q('linha',1),ap=c.q('Aprovou')-.05,mg=c.q('merge')-.05,so=c.q('sobe')-.45,T9=c.q('muda')-.15,er=d.q('errado')-.2,bt=d.q('botão')-.35,rv=d.q('Revert')-.05,pe=d.q('pedido')-.1,de=d.q('desfaz')-.15,T8=d.q('volta')-.15,hi=d.q('história')-.3,pul=i=>hi+.3+i*.22,
   aperta=S.some(x=>t>x-.1&&t<x+.13),vai=t>rv&&t<rv+.3,xe=anda(t,[[a.q('Cada')-.1,405],[S[0],560],[S[1]-.32,560],[S[1],800],[S[2]-.34,800],[S[2],1040],[b.c+.05,1040],[b.c+.95,XS+10]]),pr=t<T9?8:t<T8?9:8,tp=t<T9?-9:t<T8?T9:T8,ku=lim((t-so)/(T9-so)),pos=ku<.45?bz(ku/.45):[mist(XM,XS+150,(ku-.45)/.55),mist(Y,300,suave(lim((ku-.72)/.28)))],
   lx=anda(t,[[al+.35,XD+330],[c.q('linha')-.1,XD+70],[l2-.15,XD+206],[l2+.02,XD+70],[ap-.15,XD+206]]),ly=anda(t,[[l2-.15,446],[l2+.02,532]]);
  return esc()+voo(t,[400,330,1.140],[a.q('Cada')-.25,790,334,1.060,1.200],[cm-.15,900,308,1.160,.8],[b.c+.1,1540,336,1.015,1.300],[em0+.05,1400,394,1.200,.7],[b.q('cima')-.5,1540,336,1.015,.8],[al-.05,1805,418,1.280,.8],[c.q('Vem')-.15,1540,336,1.015,.8],[d.c+.05,1880,300,1.260,.6],[bt+.1,1540,336,1.015,.8],[hi-.2,1305,372,.730,1.100])(em(-60,10,folhaMapa())
   +(t>a.q('Cada')-.1?via(`M405 ${Y}H${n1(xe)}`,C.tom):'')
   +(t>c.q('pedido')-.25&&t<mg+.45?lista(8,i=>t>c.q('pedido')-.25+i*.07?`<circle cx="${n1(bz((i+.5)/8)[0])}" cy="${n1(bz((i+.5)/8)[1])}" r="11" fill="${C.azu}" stroke="${C.pap}" stroke-width="5"/>`:''):'')
   +via(`M1040 ${Y}C1120 ${Y} 1095 470 1190 470H${XC+10}`,C.azu,suave(lim((t-br)/.55)))+via(`M1565 470C1640 470 1595 ${Y} ${XM} ${Y}`,C.azu,suave(lim((t-mg)/.5)))
   +(t>c.q('juntar')-.2&&t<mg+.45?em(XM,Y,`<circle r="36" fill="${C.pap}"/><circle r="29" fill="${C.pap}" stroke="${C.azu}" stroke-width="7" stroke-dasharray="13 10"/>`+txt('?',0,17,48,{a:'middle',cor:C.azu}),0,volta(lim((t-c.q('juntar')+.2)/.3))):'')
   // a pasta que lembra de tudo
   +bota(t,{x:78,y:112,w:324,h:243,g:-2,t0:a.c+.02,de:'cima',dur:.3,sd:5},()=>e2(O.pasta(C.am,t>le?olhos(t,84,156,112,21,t>a.q('Cada')?8:-3)+`<path d="M98 146q22 16 44 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`:'',n1(44*suave(lim((t-le)/.3)))),1.350))
   +(t<a.q('Cada')+.4?poeTira(t,a.q('repositório')-.35,a.d[0],88,670,418,-2,'dir',{cor:C.tom,tin:C.pap,t1:a.q('Cada')-.15,para:'esq'}):'')
   // salvar cria o ponto
   +(t>a.q('mudança')-.35&&t<cm+.5?bota(t,{x:520,y:394,w:420,h:110,g:-1,t0:a.q('mudança')-.35,t1:cm-.1,de:'baixo',dur:.28,sd:6},()=>tecla('Salvar',420,C.fol,aperta))+bota(t,{x:aperta?858:896,y:416,w:300,h:150,t0:a.q('mudança')-.2,t1:cm-.1,para:'dir',de:'dir',dur:.3,sd:3},()=>O.dedo(AUTOR.pele,AUTOR.roupa)):'')
   +nota(t,560,62,560,S[0]+.05,'3 mar','foto nova',C.ceu,a.q('data')-.05,a.q('explicação')-.15,4)+nota(t,800,62,800,S[1]+.05,'9 mar','horário',C.am,a.q('data')+.05,a.q('explicação')-.05,5)+nota(t,1040,62,1040,S[2]+.05,'12 mar','pão a '+RS+'8',C.fol,a.q('data')+.15,a.q('explicação')+.05,6)
   +est(t,560,S[0],C.ceu,pul(0))+est(t,800,S[1],C.am,pul(1))+est(t,1040,S[2],C.fol,pul(2))+est(t,XM,mg+.45,C.azu,pul(3))+est(t,XR,de,C.ver,pul(4))
   +(t<b.c+1?poeTira(t,cm,a.d[1],120,860,366,-2,'baixo',{cor:C.am,t1:b.c+.5})+seta(t,cm+.25,[960,362],[1010,334],[1030,282],{cor:C.ver,esp:12,t1:b.c+.5})+risca(t,cm+.15,.5,laco(1040,Y,56,52,3),{cor:C.ver,esp:10,t1:b.c+.5}):'')
   // no ar
   +(t>b.c+.5?em(t>er&&t<bt+.2?Math.sin(t*40)*5:0,0,bota(t,{x:XS,y:102,w:320,h:268,g:1,t0:b.c+.55,de:'cima',dur:.34,sd:7},()=>loja(pr,C.pet,1+.5*(1-suave(lim((t-tp)/.4)))))+poeTira(t,b.c+1,b.d[1],50,XS+86,56,-3,'cima',{cor:C.fol,tin:C.pap})):'')
   +bota(t,{x:XS+42,y:390,w:240,h:300,t0:b.c+.75,t1:em0,de:'baixo',dur:.3,sd:4},()=>O.gente({...AUTOR,olha:-1,boca:t>b.q('ideia')-.4?2:0,pisca:pisca(t)}))
   +bota(t,{x:1575,y:400,w:290,h:150,t0:b.q('ideia')-.4,t1:em0,de:'perto',dur:.28,sd:5},()=>O.balao('e se for '+RS+'9?',290,50,C.pap,C.tin,'dir'))
   +bota(t,{x:XS+42,y:390,w:240,h:300,t0:b.q('cima')-.25,t1:al-.1,de:'baixo',dur:.3,sd:4},()=>O.gente({...AUTOR,olha:-1,boca:t>c.q('bom')-.3?2:0,pisca:pisca(t)}))
   // a cópia
   +poeTira(t,br,b.d[0],70,1087,500,-2,'esq',{cor:C.azu,tin:C.pap,t1:d.c+.1})
   +salta(t,cp,.6,[XS,102],[XC,340],70,()=>loja(8,C.azu,1,'#eaf1f3'),{g:-1.200})+poeTira(t,b.q('trabalho')-.15,b.d[2],50,XC+84,300,-3,'cima',{cor:C.ceu})
   +risca(t,mu,.34,[[XC+64,572],[XC+160,548],[XC+256,540]],{cor:C.ver,esp:16,t1:ja+.1})+poeTira(t,ja,RS+'9',94,XC+162,470,-4,'perto',{cor:C.am})
   +(t>mu-.5&&t<ja+.9?em(anda(t,[[mu-.02,XC+64],[mu+.34,XC+256],[mu+.6,XC+290]])-14,anda(t,[[mu-.45,1000],[mu-.1,566],[mu+.34,538],[ja+.2,560],[ja+.7,1000]])-22,O.escreve(AUTOR.pele,AUTOR.roupa,C.tom)):'')
   +risca(t,b.q('continua')-.15,.6,laco(XS+160,318,132,58,4),{cor:C.fol,esp:13,t1:c.c+.3})
   // o pedido, a conferência e a junção
   +certo(t,c.q('bom')-.25,XC+160,424,54,{esp:20,t1:al})+poeTira(t,c.q('pull')-.35,c.d[0],78,1440,74,-1.500,'cima',{cor:C.tom,tin:C.pap,t1:mg-.5,para:'cima'})
   +(t<d.c+.6?bota(t,{x:XD,y:392,w:268,h:196,g:0,t0:al,t1:d.c+.05,de:'baixo',dur:.3,sd:8},()=>peca(corta(268,196,8,2),C.pap,difere()))
    +bota(t,{x:XS+86,y:386,w:240,h:300,t0:al+.12,t1:d.c+.1,de:'dir',dur:.3,sd:9},()=>O.gente({...REVE,olha:-1,boca:t>ap?2:3,pisca:pisca(t)}))
    +(t>al+.35&&t<ap-.02?em(lx,ly,O.lupa(54,em((XD-lx)*1.400,(392-ly)*1.400,`<path d="M-90 -60H360V260H-90Z" fill="${C.pap}"/>`+difere(),0,1.400),'gt')):'')+poeTira(t,ap,c.d[1],64,XD+134,446,-9,'perto',{cor:C.fol,tin:C.pap,t1:d.c+.05}):'')
   +poeTira(t,mg-.25,c.d[2],112,1440,58,-2,'perto',{cor:C.azu,tin:C.pap,t1:d.c+.02,para:'cima'})
   +(t>so&&t<T9?em(pos[0]-82,pos[1]-40,tira(RS+'9',58,C.am,C.tin,3).s,Math.sin(t*9)*3):'')+(t>T9&&t<T9+1?O.brilho(t,[[XS+20,262,30],[XS+298,250,26],[XS+282,352,20]],C.am):'')
   // o medo espia, e voltar atrás também vira ponto
   +medo(t,anda(t,[[er-.25,2520],[er+.15,2268]]),262,78,t>er-.3&&t<bt+1.200?1:0,1,2.500)+xis(t,er,XS+160,316,66,{esp:17,t1:T8})
   +nota(t,1650,62,XM,d.c+.3,'14 mar','pão a '+RS+'9',C.azu,0,0,7)+nota(t,1728,274,XR,de+.05,'15 mar','desfeito',C.ver,0,0,8)
   +(t>bt&&t<hi+.5?bota(t,{x:1592,y:426,w:400,h:110,g:-1,t0:bt,t1:hi-.1,de:'baixo',dur:.28,sd:6},()=>tecla(d.d[0],400,C.tom,vai))+bota(t,{x:vai?1908:1946,y:448,w:300,h:150,t0:bt+.2,t1:pe+.5,para:'dir',de:'dir',dur:.3,sd:3},()=>O.dedo(AUTOR.pele,AUTOR.roupa)):'')
   +seta(t,pe,[1530,104],[1348,62],[1170,110],{cor:C.ver,esp:15,ponta:34})+risca(t,T8+.1,.5,laco(XS+160,318,132,58,6),{cor:C.fol,esp:13})
   +poeTira(t,hi,d.d[1],124,742,292,-2,'esq',{cor:C.am})+poeTira(t,d.q('fica')-.25,d.d[2],90,766,474,1.500,'esq',{cor:C.tom,tin:C.pap}))};
CENAS['github-teoria']=[
// 1. a pasta bagunçada e o medo
(t,s)=>{const L=s.d,h=[s.q('Relatório')-.28,s.q('Relatório',1)-.28,s.q('Agora')-.28],c=s.q('copia')-.25,m=s.q('medo')-.5,e=s.q('E')-.15,N=['final final','agora vai 2','não mexer','esse sim','final 3','cópia da cópia','usar este','o último','o último 2'],X=[[44,440,-8],[340,70,5],[520,306,-6],[210,330,8],[600,462,4],[64,206,10],[450,166,-10],[46,112,-4],[330,500,3]];if(t>e)ev(e,'folha',.5);
  return voo(t,[372,320,1.140],[c-.1,640,344,1.035,.9],[e+.1,610,344,1.060,.9])(claro()+O.madeira(604)
   +bota(t,{x:940,y:300,w:240,h:300,t0:-9,sd:2},()=>e2(O.gente({...AUTOR,olha:-1,boca:t<c?3:t<e?4:t>s.q('mudar')?1:3,pisca:pisca(t)}),1.040))
   +bota(t,{x:50,y:60,w:640,h:470,g:-1,t0:-9,t1:e,sd:4},()=>O.janela(640,470,{tit:'Documentos',sd:12},L.slice(0,3).map((x,i)=>bota(t,{x:22,y:22+i*126,w:596,h:100,t0:h[i],de:['cima','esq','dir'][i],dur:.28,g:[-.6,.6,-1.500][i],sd:i+3},()=>arq(x,62,596,i+4,['#cfe2e8','#f6dfa6','#f0bfae'][i]))).join('')))
   +N.map((x,i)=>{const w=Math.round(mede(x,`700 46px ${TIT}`)+100);return bota(t,{x:X[i][0],y:X[i][1],w,h:75,g:X[i][2],t0:c+i*.1,t1:e+i*.015,de:['esq','cima','baixo','dir'][i%4],dur:.26,sd:i+6,mudo:i%2},()=>arq(x,46,w,i+5,[C.pap,C.am,C.ros,C.ceu,'#c9dcb4'][i%5]))}).join('')
   +medo(t,1066,186,104,lim((t-m)/.8),anda(t,[[e,1],[e+.5,.860]]),t>m+.7&&t<e?3:0)+(t>m?(ev(m,'lapis',.7),''):'')
   +poeTira(t,s.q('mudar')-.35,L[3],136,300,92,-3,'esq',{cor:C.am})+poeTira(t,s.q('sem')-.35,L[4],136,420,296,2,'esq',{cor:C.tom,tin:C.pap}))},
// 2 a 5. o mapa, de uma vez só
t=>mundo(t),t=>mundo(t),t=>mundo(t),t=>mundo(t),
// 6. Git e GitHub
(t,s)=>{const[g,h,pr,si]=s.d,k=s.q('confunda')-.3,p=s.q('Git')-.5,a=s.q('programa')-.35,gu=s.q('guarda')-.15,b=s.q('site')-.4,T=doze(t),A=tira(g,124,C.am,C.tin,5),B=tira(h,124,C.azu,C.pap,6),u=suave(lim((t-p)/.45)),
   gx=anda(T,[[k,400],[k+.45,850],[k+.8,850],[k+1.250,400],[p,400],[p+.45,330]]),hx=anda(T,[[k,850],[k+.45,400],[k+.8,400],[k+1.250,850],[p,850],[p+.45,950]]),gy=anda(T,[[k,176],[k+.22,90],[k+.45,176],[k+.8,176],[k+1.020,300],[k+1.250,176],[p,176],[p+.45,62]]),hy=anda(T,[[k,176],[k+.22,300],[k+.45,176],[k+.8,176],[k+1.020,90],[k+1.250,176],[p,176],[p+.45,62]]);if(t>k)ev(k,'papel');if(t>k+.8)ev(k+.8,'papel');
  return voo(t,[620,330,1.100],[p,640,344,1.035,.7])(rosa()+(u>0?em(mist(1340,646,u),-60,peca(corta(900,800,9,3),'#cfe2e8','')):'')+O.madeira(618)
   +(t>k&&t<p+.1?txt('?',628,566+Math.sin(t*5)*8,210,{a:'middle',cor:C.ver}):'')
   +bota(t,{x:hx-B.w/2,y:hy,w:B.w,h:B.h,g:2,t0:s.c+.1,de:'dir',dur:.3,sd:3},B.s)+bota(t,{x:gx-A.w/2,y:gy,w:A.w,h:A.h,g:-2,t0:s.c+.02,de:'esq',dur:.3,sd:4},A.s)
   +poeTira(t,a,pr,56,330,232,1,'esq',{cor:C.pap})+[0,1,2].map(i=>{const t0=gu+i*.42;return salta(t,t0,.4,[190,410],[[362,312],[500,384],[374,452]][i],90,()=>peca(corta(128,146,i+3,1.600),C.pap,`<path d="M12 12H116V104H12Z" fill="${[C.ceu,C.am,C.tom][i]}"/>`+txt(String(i+1),64,86,76,{a:'middle',cor:i===2?C.pap:C.tin})+`<path d="M24 124H104" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`),{gira:-50,g:[-6,5,8][i],z0:.4})}).join('')
   +bota(t,{x:64,y:338,w:270,h:226,g:-2,t0:a+.1,de:'baixo',dur:.3,sd:5},()=>recorta(`<path d="M72 0H176L194 38H54Z" fill="${C.cin}"/><path d="M16 30H254Q270 30 270 46V210Q270 226 254 226H16Q0 226 0 210V46Q0 30 16 30Z" fill="${C.pet}"/><path d="M24 14H66V32H24Z" fill="${C.tom}"/>`)+`<path d="M0 84H270V172H0Z" fill="#071315" opacity=".3"/><circle cx="135" cy="130" r="72" fill="${C.pap}"/><circle cx="135" cy="130" r="62" fill="${C.tin}"/><circle cx="135" cy="130" r="43" fill="${C.azu}"/><circle cx="118" cy="112" r="14" fill="${C.ceu}"/><path d="M206 46H252V76H206Z" fill="${[0,1,2].some(i=>t>gu+i*.42&&t<gu+i*.42+.14)?'#fff':C.am}"/>`)
   +poeTira(t,b+.1,si,56,950,232,-1,'dir',{cor:C.pap})+bota(t,{x:690,y:312,w:530,h:318,g:1,t0:b,de:'dir',dur:.32,sd:6},()=>O.janela(530,318,{end:'github.com',sd:31},`<path d="M4 4H526V190H4Z" fill="#e3eef2"/><path d="M4 184H526V264H4Z" fill="#b9d09a"/>`+bota(t,{x:44,y:2,w:204,h:255,t0:s.q('onde')-.3,de:'perto',dur:.3,sd:7},()=>e2(O.casinha(t>s.q('mora')-.3?1:0,C.ros),.850))
    +salta(t,s.q('projeto')-.4,.5,[560,-60],[276,74],120,()=>e2(O.pasta(C.am,olhos(t,84,156,112,21,t>s.q('mora')-.2?-7:0)+`<path d="M98 146q22 16 44 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`,20),.940),{gira:24}))))},
// 7. o primeiro dia, e o medo indo embora
(t,s)=>{const L=s.d,k=[s.q('verificação')-.4,s.q('repositório')-.4,s.q('mudança')-.4],du=s.q('duas')-.3,pv=s.q('privado')-.35,df=s.q('desfazer')-.3,pa=s.q('passa')-.45,x=[54,342,630],cor=[C.ceu,'#f6dfa6','#c9dcb4'];if(t>pa)ev(pa,'lapis',.6);
  return voo(t,[640,344,1.070],[k[0]-.3,640,344,1.035,.9])(areia()+O.madeira(618)+poeTira(t,s.c+.05,L[0],74,350,62,-1.500,'esq',{cor:C.tom,tin:C.pap})
   +x.map((X,i)=>bota(t,{x:X,y:176,w:276,h:372,g:[-1,1,-1][i],t0:s.q('três')-.35+i*.13,de:'baixo',dur:.3,sd:i+4},()=>{const on=t>k[i];return peca(corta(276,372,i+6,2),on?cor[i]:C.pap,on?[()=>em(28,64,e2(O.tranca(0,C.am),1.260))+bota(t,{x:148,y:34,w:112,h:214,g:5,t0:du,de:'cima',dur:.26,sd:5},()=>O.celular(txt('482',46,102,42,{a:'middle',cor:C.azu})+`<path d="M14 132H78" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`,112,214,C.pap,71)),
      ()=>em(32,58,e2(O.pasta(C.tom,olhos(t,84,156,112,21,3),0),.880))+bota(t,{x:96,y:150,w:96,h:114,t0:pv,de:'cima',dur:.24,sd:6},()=>e2(O.tranca(0,C.am),.960)),
      ()=>txt(RS+'8',138,98,66,{a:'middle'})+txt(RS+'9',138,246,66,{a:'middle'})+seta(t,k[2]+.1,[56,104],[36,164],[60,222],{cor:C.azu,esp:12,ponta:24})+seta(t,df,[222,222],[246,160],[220,102],{cor:C.ver,esp:14,ponta:26})][i]()+(t>[du,pv,df][i]?txt(L[i+1],138,332,44,{a:'middle'}):''):txt(String(i+1),138,262,210,{a:'middle',cor:C.cin}))})).join('')
   +bota(t,{x:944,y:312,w:240,h:300,t0:-9,sd:2},()=>e2(O.gente({...AUTOR,olha:t<pa?-1:0,boca:t>pa?2:t>k[2]?0:3,pisca:pisca(t)}),1.040))
   +medo(t,1068,196-60*suave(lim((t-pa)/.7)),100,1-lim((t-pa)/.65),anda(t,[[k[0],1],[k[0]+.5,.840],[k[1],.840],[k[1]+.5,.680],[k[2],.680],[k[2]+.5,.520]]),t>k[0]&&t<pa?1.600:0)+(t>pa+.4?O.brilho(t,[[938,300,30],[1206,290,34],[1070,232,26]],C.am):''))},
// 8. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('peça')-.35,s.q('desfaça')-.35],v=s.q('sem',1)-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(claro()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[330,330,390][i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?bota(t,{x:500,y:432,w:250,h:170,g:2,t0:v,de:'baixo',dur:.28,sd:5},()=>O.janela(250,170,{sd:41},em(22,6,O.ferramenta('lapis',1.050))+`<path d="M130 40H222M130 72H${n1(130+70*lim((t-v-.4)/.5))}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)):''))}];
CENAS['github-teoria'].vira={1:'dir',2:'corte',3:'corte',4:'corte',5:'baixo',6:'dir',7:'esq'};
CENAS['github-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(604)+em(40,512,arq('relatório final',46,420,4,C.pap),-2)+em(56,424,arq('final final',46,350,6,C.am),3)+em(28,352,arq('agora vai',46,310,5,C.ros),-5)+em(930,314,e2(O.gente({...AUTOR,olha:-1,boca:0}),1)),x:()=>medo(1,436,404,62,1,1)+em(216,26,tira('Mudar sem medo',108,C.am,C.tin,4).s,-2)+em(300,160,tira('de estragar',108,C.tom,C.pap,6).s,1.500)};}
