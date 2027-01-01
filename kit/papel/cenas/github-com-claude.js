// Quem lê, quem muda e quem assina: os óculos e o lápis trabalham sozinhos, e uma coroa procura quem manda.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const EU=MOREIRA.ana,
 coroa=(z=1)=>em(0,0,recorta(`<path d="M0 84L8 14L40 50L66 0L92 50L124 14L132 84Z" fill="${C.am}"/><path d="M2 84H130V104H2Z" fill="#e0a526"/>`)+`<circle cx="66" cy="72" r="8" fill="${C.ver}"/><circle cx="32" cy="74" r="6" fill="${C.azu}"/><circle cx="100" cy="74" r="6" fill="${C.azu}"/>`,0,z),
 pasta=(t,cor=C.am,dx=0,cara=1)=>O.pasta(cor,cara?O.olhos(t,84,156,112,21,dx,3)+`<path d="M98 146q22 16 44 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`:'',24),
 oculos=(z=1)=>em(0,0,recorta(`<circle cx="62" cy="62" r="50" fill="none" stroke="${C.tin}" stroke-width="17"/><circle cx="198" cy="62" r="50" fill="none" stroke="${C.tin}" stroke-width="17"/><path d="M110 50Q130 34 150 50" fill="none" stroke="${C.tin}" stroke-width="15"/>`)+`<circle cx="62" cy="62" r="42" fill="#bfe0ea" opacity=".42"/><circle cx="198" cy="62" r="42" fill="#bfe0ea" opacity=".42"/><path d="M34 50q6-16 22-20M170 50q6-16 22-20" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`,0,z),
 linhas=(n,w,y0,p,sd,cor=C.cin)=>lista(n,i=>`<path d="M34 ${y0+i*p}h${n1((w-68)*(.62+.38*sem(sd+i)()))}" stroke="${cor}" stroke-width="14" stroke-linecap="round"/>`),
 doc=(w,h,sd,n,x='')=>peca(corta(w,h,sd,2),C.pap,linhas(n,w,46,40,sd)+x),
 caneta=(z=1)=>em(0,0,recorta(`<path d="M0 0L46-30L60-10Z" fill="${C.am}"/><path d="M46-30L176-122Q194-132 204-116Q212-102 196-90L60-10Z" fill="${C.azu}"/>`)+`<path d="M0 0L30-14" stroke="${C.tin}" stroke-width="5"/>`,0,z),
 assina='m0 0q14-44 24-12t26-16q8-20 14 10t44-14q20-6 18 12t40-8';
CENAS['github-com-claude']=[
// 1. lê, explica, muda. Quem manda?
(t,s)=>{const L=s.d,l=s.q('lê')-.3,x=s.q('Explica')-.3,m=s.q('mudar')-.5,q=s.q('quem')-.4,R=(t-l)*330,f=t>l&&t<x+.1?[120+((R%300)+300)%300,150+40*Math.min(6,Math.floor(R/300))]:[210,anda(t,[[x,190],[m,190],[m+.4,110],[q-.1,110],[q+.35,420]])];
  return voo(t,[400,330,1.160],[q-.15,640,344,1.035,.9])(claro()+O.madeira(604)
   +bota(t,{x:96,y:84,w:470,h:480,g:-1.500,t0:-9,sd:4},()=>doc(470,480,4,10,t>m+.25?`<path d="M34 286H${n1(34+300*lim((t-m-.25)/.5))}" stroke="${C.tom}" stroke-width="18" stroke-linecap="round"/>`:''))
   +em(f[0]-40,f[1]-10+Math.sin(t*5)*5,oculos(1.050),-4)
   +(t>m-.3?em(anda(t,[[m-.3,760],[m+.2,140],[m+.25,140],[m+.75,440],[m+1.100,560]]),anda(t,[[m-.3,90],[m+.2,372],[m+.75,366],[m+1.100,330]])+Math.sin(t*6)*5,em(0,0,O.lapis(C.tom),38,1.250)):'')
   +poeTira(t,l,L[0],96,690,96,-3,'dir',{cor:C.ceu,t1:q-.1,para:'cima'})+poeTira(t,x,L[1],96,760,232,2,'dir',{cor:C.am,t1:q-.1,para:'cima'})+poeTira(t,m,L[2],96,730,368,-2,'dir',{cor:C.tom,tin:C.pap,t1:q-.1,para:'cima'})
   +bota(t,{x:930,y:272,w:260,h:330,t0:q-.05,de:'dir',dur:.34,sd:3},()=>gente(t,EU,{olha:-1,boca:3},1.120))
   +(t>q?em(anda(t,[[q,640],[q+1.100,640],[q+1.700,760],[q+2.400,640],[q+3.100,760]]),anda(t,[[q,-160],[q+.35,300],[q+.55,280]])+Math.sin(t*4)*12,coroa(1.350),Math.sin(t*3)*9):'')+poeTira(t,q+.1,L[3],112,760,92,-2,'cima',{cor:C.am}))},
// 2. três papéis, três paradas, e a visão do alto
(t,s)=>{const L=s.d,a=s.q('conversa')-.4,b=s.q('Code')-.7,mu=s.q('mudança')-.3,c=s.q('assina')-.5,si=s.q('você')-.3,an=s.q('Antes')-.2,nd=s.q('nada')-.3,R=(t-a)*300;
  return esc()+voo(t,[960,330,.700],[a-.1,352,330,1.240,.8],[b-.1,992,330,1.240,.8],[c-.1,1640,330,1.240,.8],[an-.05,990,336,.690,1])(
   [[60,'#cfe2e8'],[700,'#f6dfa6'],[1348,'#c9dcb4']].map(([x,c],i)=>bota(t,{x,y:54,w:584,h:526,t0:-9,sd:i+3},()=>peca(corta(584,526,i+4,3),c))).join('')
   +em(60,0,bota(t,{x:44,y:212,w:300,h:330,g:-2,t0:-9,sd:4},()=>doc(300,330,8,7))+em(t>a&&t<b?100+(R%170+170)%170-70:90,t>a&&t<b?250+40*(Math.floor(Math.max(0,R)/170)%6):330,oculos(.860),-4)+(t>s.q('explica')-.35?bota(t,{x:352,y:250,w:210,h:190,t0:s.q('explica')-.35,de:'perto',dur:.28,sd:5},()=>O.balao('é o manual de entregas',216,38,C.pap,C.tin,'esq')):''))
   +em(700,0,O.via('M30 262H552',C.tom,1,18)+O.via('M120 262C190 262 160 430 240 430H470',C.azu,suave(lim((t-b-.2)/.6)),18)+bota(t,{x:300,y:330,w:236,h:200,g:1,t0:s.q('cópia')-.4,de:'baixo',dur:.3,sd:7},()=>O.janela(236,190,{barra:C.azu,sd:61},txt('cópia',118,86,56,{a:'middle'})))+(t>b?em(anda(t,[[b,560],[b+.5,150],[mu,150],[mu+.8,430],[c,430]]),anda(t,[[b,180],[b+.5,240],[mu,260],[mu+.5,410],[mu+.8,410]])+Math.sin(t*6)*5,em(0,0,O.lapis(C.tom),-146,1.150)):''))
   +em(1348,0,bota(t,{x:30,y:204,w:300,h:340,g:-2,t0:-9,sd:6},()=>doc(300,340,9,4,`<path d="M34 290H266" stroke="${C.tin}" stroke-width="6"/>`)+(t>si?`<g transform="translate(54 276) scale(1.050)"><path d="${assina}" pathLength="1" stroke-dasharray="${lim((t-si)/.7).toFixed(3)} 2" fill="none" stroke="${C.azu}" stroke-width="9" stroke-linecap="round"/></g>`:''))
     +bota(t,{x:326,y:266,w:240,h:300,t0:-9,sd:4},()=>gente(t,EU,{olha:-1,boca:t>si?2:0},1.040))+(t>c?em(374,anda(t,[[c,-200],[c+.4,198]]),coroa(1.150),-3):'')+(t>c-.1?em(anda(t,[[c,420],[si,90],[si+.7,240],[si+1.300,470]]),anda(t,[[c,620],[si,484],[si+.7,470],[si+1.300,1100]]),caneta(1)):''))
   +poeTira(t,a+.15,L[0],128,352,76,-2,'cima',{cor:C.ceu})+poeTira(t,mu-.1,L[1],128,992,76,1.500,'cima',{cor:C.am})+poeTira(t,c,L[2],128,1640,74,-1.500,'cima',{cor:C.fol,tin:C.pap})
   +poeTira(t,nd,'sem assinar, nada vale',100,990,556,-1,'baixo',{cor:C.tom,tin:C.pap}))},
// 3. um repositório só, e a fonte de cada resposta
(t,s)=>{const L=s.d,li=s.q('Ligue')-.3,lb=s.q('libere')-.3,so=s.q('só')-.35,p=s.q('Pergunte')-.4,f=s.q('arquivo')-.3,ab=s.q('Abra')-.35,cf=s.q('confira')-.3,X=[70,360,650,940];
  return voo(t,[640,330,1.060],[p-.1,640,344,1.035,.7],[ab-.05,800,330,1.120,.8])(areia()+O.madeira(604)
   +X.map((x,i)=>bota(t,{x,y:330,w:250,h:190,g:[-1,1,-1,2][i],t0:-9,t1:i===1?1e9:p-.05,para:i?'dir':'esq',sd:i+2},()=>pasta(t,[C.ceu,C.am,C.ros,C.fol][i],0,i===1)+(i!==1&&t>lb?bota(t,{x:72,y:60,w:100,h:120,t0:lb+i*.12,de:'cima',dur:.26,sd:i+4},()=>O.tranca(0,C.tin)):''))).join('').replace(/^/,'')
   +(t<p+.3?bota(t,{x:anda(t,[[li,700],[lb-.05,300]]),y:214,w:190,h:90,t0:li-.1,t1:p-.1,de:'cima',para:'cima',dur:.3,sd:6},()=>em(0,0,O.plugue(C.tom,420),0,1)):'')+(t>so?'':'')
   +poeTira(t,so,L[0],92,640,90,-2,'cima',{cor:C.am,t1:p-.1,para:'cima'})
   +bota(t,{x:60,y:76,w:600,h:150,g:-1,t0:p,de:'esq',dur:.3,sd:3},()=>O.recado(t,'Você','O que é este projeto?',560,{z:50}))
   +bota(t,{x:646,y:196,w:600,h:200,g:1,t0:s.q('projeto')+.1,t1:ab+.05,para:'dir',de:'dir',dur:.3,sd:5},()=>O.recado(t,'Claude','É o manual de entregas da empresa.',560,{z:50}))
   +poeTira(t,f,L[1],54,334,222,-2,'esq',{cor:C.ceu})+bota(t,{x:800,y:384,w:420,h:80,g:-2,t0:s.q('saiu')-.1,t1:ab+.2,para:'esq',de:'dir',dur:.3,sd:7},()=>O.arquivo('README.md',56,390,5,C.am))
   +(t>ab?bota(t,{x:690,y:130,w:430,h:450,g:1,t0:ab,de:'baixo',dur:.32,sd:8},()=>peca(corta(430,450,8,2),C.pap,`<path d="M0 0H430V74H0Z" fill="${C.am}"/>`+txt('README.md',215,54,50,{a:'middle'})+`<path d="M26 104H404V166H26Z" fill="${t>cf?'#f6dfa6':C.pap}"/>`+txt('Manual de entregas',34,150,40)+linhas(6,430,210,40,5))):'')
   +(t>ab+.3?em(anda(t,[[ab+.3,1180],[cf,740],[cf+.8,960]]),220+Math.sin(t*5)*4,oculos(.820),-5):'')+certo(t,cf+.15,1100,190,54,{esp:22}))},
// 4. o que ele vê na mesa, e o que fica na gaveta
(t,s)=>{const L=s.d,tr=s.q('tropeça')-.1,v=s.q('vê')-.5,a=s.q('arquivos')-.3,q=s.q('Quem')-.25,h=s.q('histórico')-.35,c=s.q('Cole')-.15,K=['quem','quando','por quê'],T=[q,s.q('quando')-.25,s.q('por')-.25],px=anda(t,[[s.c-.4,60],[tr,470]]),cai=lim((t-tr)/.4);
  return voo(t,[520,330,1.080],[v,640,344,1.035,.8],[c-.1,640,330,1.060,.7])(rosa()+O.madeira(604)
   +(t<v+.4?bota(t,{x:px,y:96+cai*cai*120,w:200,h:520,g:cai*64,t0:-9,t1:v,para:'baixo',sd:1},()=>O.anda(t<tr?t:0,{...EU,boca:t>tr?4:0}))+em(640,566,recorta(`<path d="M0 44Q6 4 46 0Q92 2 100 44Z" fill="#8d8a82"/>`))+(t>tr+.2?O.brilho(t,[[930,360,34],[1000,430,26],[880,300,24]],C.am):''):'')
   +bota(t,{x:70,y:220,w:620,h:330,t0:v+.05,de:'esq',dur:.32,sd:3},()=>O.janela(620,320,{tit:'O que ele vê',sd:51},['README.md','regras.md','prazos.md'].map((x,i)=>em(22,12+i*84,O.arquivo(x,48,t>a+i*.15?560:420,i+3,[C.ceu,'#f6dfa6','#c9dcb4'][i]))).join('')))
   +(t>v?em(anda(t,[[v,700],[v+.5,130],[a+.9,390],[h,390],[h+.6,500]]),anda(t,[[v,60],[v+.5,250],[a+.9,410],[h,410],[h+.6,330]])+Math.sin(t*4)*5,oculos(.950),t>h?8:-4):'')
   +poeTira(t,a,L[0],78,330,104,-2,'cima',{cor:C.ceu})
   +bota(t,{x:770,y:276,w:460,h:320,t0:q-.2,de:'dir',dur:.32,sd:5},()=>O.gaveta('',K.map((k,i)=>bota(t,{x:16+i*142,y:[4,-34,0][i],w:150,h:150,g:[-5,2,6][i],t0:T[i],t1:c+i*.12,para:'esq',de:'baixo',dur:.28,sd:i+3},()=>peca(corta(146,170,i+3,2),[C.am,C.ceu,C.ros][i],txt(k,73,64,k.length>6?36:42,{a:'middle'})))).join(''),C.mad)+(t>h?em(30,196,poeTira(t,h,L[1],78,200,0,-2,'perto',{cor:C.tom,tin:C.pap})):''))
   +bota(t,{x:120,y:388,w:560,h:170,g:-1,t0:c-.1,de:'baixo',dur:.3,sd:8},()=>O.recado(t,'Você','Veja o que mudou:',540,{z:48})+K.map((k,i)=>t>c+.3+i*.12?em(24+i*166,96,tira(k,40,[C.am,C.ceu,C.ros][i],C.tin,i+4).s,[-3,2,-2][i]):'').join('')))},
// 5. o pedido fraco, o pedido forte e a placa de pare
(t,s)=>{const L=s.d,a=s.q('Arrume')-.35,nd=s.q('onde')-.25,ne=s.q('onde',1)-.3,tr=s.q('Troque')-.35,tt=s.q('trinta')-.3,br=s.q('branch')-.35,pr=s.q('pull')-.3,f=s.q('fim')-.3,nj=s.q('junte')-.45,g=Math.sin(t*9)*(t<tr?1:0);if(t>nj)ev(nj+.1,'carimbo',.3);
  return voo(t,[520,330,1.110],[tr-.1,640,344,1.035,.8],[f,700,338,1.050,.7])(areia()+O.madeira(604)
   +bota(t,{x:90,y:110,w:560,h:130,g:-3,t0:-9,t1:tr-.05,para:'esq',sd:3},()=>peca(corta(560,130,5,2),C.pap,t>a?txt(L[0].slice(0,Math.ceil((t-a)*18)),30,88,72):t%1<.5?`<path d="M34 34v62" stroke="${C.tom}" stroke-width="8"/>`:''))
   +(t>nd&&t<tr?txt('onde?',330,360+Math.sin(t*5)*6,104,{a:'middle',cor:C.ver}):'')+(t>ne&&t<tr?txt('até onde?',640,500+Math.sin(t*5+1)*6,104,{a:'middle',cor:C.ver}):'')
   +(t<tr+.4?em(anda(t,[[s.c,900],[a-.1,180],[a+.75,660],[nd,980],[ne,780],[tr,1000],[tr+.3,1500]]),anda(t,[[s.c,330],[a-.1,250],[a+.75,240],[nd,330]])+Math.sin(t*7)*(t>a-.1&&t<a+.75?8:26),em(0,0,O.lapis(C.tom),t<nd?38+g*8:200+g*26,1.500)):'')
   +bota(t,{x:60,y:80,w:690,h:400,g:-1,t0:tr,de:'esq',dur:.32,sd:6},()=>O.janela(690,400,{tit:'O pedido',sd:52},txt('Troque',36,92,64)+em(300,16,tira(L[1],84,C.pap,C.tin,3).s)+(t>tt-.15?risca(t,tt-.15,.2,[[306,84],[392,62]],{cor:C.ver,esp:14})+seta(t,tt-.05,[412,72],[436,62],[462,70],{cor:C.azu,esp:12,ponta:24}):'')+(t>tt?em(470,12,tira('30',88,C.am,C.tin,4).s,-3):'')
     +(t>br?txt('em uma branch',36,200,58,{cor:C.azu}):'')+(t>pr?txt('e abra um pull request.',36,292,54):'')))
   +(t>nj-.05?poeTira(t,nj,'Não junte.',86,400,452,-2,'baixo',{cor:C.tom,tin:C.pap}):'')
   +bota(t,{x:850,y:120,w:320,h:470,t0:f-.1,de:'dir',dur:.3,sd:4},()=>recorta(`<path d="M150 300H172V480H150Z" fill="#8d8a82"/><path d="M95 0H225L320 95V225L225 320H95L0 225V95Z" fill="${C.pap}"/><path d="M102 16H218L304 102V218L218 304H102L16 218V102Z" fill="${C.ver}"/>`)+(t>nj-.1?em(160,142,txt('não',0,0,92,{a:'middle',cor:C.pap})+txt('junte',0,84,92,{a:'middle',cor:C.pap}),0,Math.max(.1,volta(lim((t-nj+.1)/.3)))):'')))},
// 6. a cópia, o pedido, a espera e a junção
(t,s)=>{const L=s.d,b=s.q('branch')-.35,p=s.q('pull')-.3,e=s.q('espera')-.35,v=s.q('Você')-.4,l=s.q('lê')-.2,j=s.q('junta')-.3,k=anda(t,[[b,0],[p-.1,1]]);
  return esc()+voo(t,[560,330,1.060],[p-.1,640,344,1.035,.7])(O.via('M-200 170H1500',C.tom)+O.estacao(t,230,170,-9,C.am)+O.via('M230 170C330 170 280 420 400 420H700',C.azu,suave(lim((t-b)/.7)))+O.via('M700 420C860 420 800 170 940 170',C.azu,suave(lim((t-j-.15)/.5)))
   +(t>p&&t<j+.4?lista(7,i=>t>p+i*.06?`<circle cx="${n1(mist(740,930,i/6))}" cy="${n1(mist(412,196,suave(i/6)))}" r="11" fill="${C.azu}" stroke="${C.pap}" stroke-width="5"/>`:''):'')+O.estacao(t,940,170,j+.55,C.azu)
   +bota(t,{x:400,y:330,w:300,h:210,g:-1,t0:b+.3,de:'baixo',dur:.3,sd:7},()=>O.janela(300,210,{barra:C.azu,sd:62},`<path d="M28 34H${n1(28+220*lim((t-b-.4)/.6))}M28 76H${n1(28+180*lim((t-b-.7)/.5))}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/><path d="M28 120H${n1(28+236*k)}" stroke="${C.tom}" stroke-width="18" stroke-linecap="round"/>`))
   +em(anda(t,[[b,140],[b+.5,430],[p,650],[e,720],[e+.4,735]]),anda(t,[[b,150],[b+.5,490],[p,500],[e,520],[e+.4,566]])+(t<e?Math.sin(t*12)*6:0),em(0,0,O.lapis(C.tom),t<e?-38:0,1.150))+(t>e&&t<v+.5?lista(3,i=>t>e+.2+i*.2?`<circle cx="${810+i*44}" cy="520" r="13" fill="${C.pap}"/>`:''):'')
   +poeTira(t,b,L[0],78,210,300,-3,'esq',{cor:C.azu,tin:C.pap})+poeTira(t,p,L[1],70,660,66,2,'cima',{cor:C.ceu,t1:j,para:'cima'})
   +bota(t,{x:950,y:290,w:250,h:320,t0:v,de:'dir',dur:.34,sd:4},()=>gente(t,EU,{olha:-1,boca:t>j?2:3},1.080))+(t>v+.1?em(1014,anda(t,[[v+.1,-200],[v+.45,214]]),coroa(1.080),3):'')+(t>l&&t<j+.1?em(anda(t,[[l,760],[l+.9,470]]),410,oculos(.900),-4):'')
   +poeTira(t,j,L[2],104,620,54,-2,'perto',{cor:C.am})+(t>j+.5?O.brilho(t,[[880,120,26],[1000,120,30],[960,230,22]],C.am):''))},
// 7. fecho
fecho(claro,'teoria',['Mude',['Assine',0]],[300,320,310],66,'cinco',(t,o)=>bota(t,{x:440,y:440,w:280,h:150,g:-3,t0:o,de:'baixo',dur:.28,sd:5},()=>em(0,0,tira('5 olhadas',58,C.am,C.tin,6).s)+em(210,-6,O.lupa(40,'','g5')))) ];
CENAS['github-com-claude'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo',6:'esq'};
capa('github-com-claude',()=>claro()+O.madeira(604),['Quem lê, quem muda',100,60,30,C.am,C.tin,-1.500],['e quem assina',100,310,168,C.tom,C.pap,1.500],()=>em(66,318,doc(330,290,4,6),-3)+em(110,350,oculos(.900),-4)+em(300,600,em(0,0,O.lapis(C.tom),-136,1.200))+em(930,330,gente(1,EU,{olha:-1,boca:0},1))+em(984,288,coroa(1.050),3));}
