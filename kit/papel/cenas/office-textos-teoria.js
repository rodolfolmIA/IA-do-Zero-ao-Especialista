// Contrato à vista, slide no modelo: um rolo de trinta páginas à meia-noite que vira trecho, bandeirinha e cinco slides.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const ADV={pele:'#8a5a3c',cabelo:'#1c1512',tipo:'coque',roupa:C.tin,gola:C.pap,brinco:1,oculos:1},
 lua=(t,dorme)=>recorta(`<circle r="62" fill="${C.am}"/>`)+`<circle cx="-26" cy="-30" r="11" fill="#e2ab00"/><circle cx="34" cy="26" r="14" fill="#e2ab00"/><circle cx="22" cy="-38" r="7" fill="#e2ab00"/>`+O.olhos(t,-22,22,-4,13,0,2,C.tin,dorme)+(dorme?`<ellipse cx="0" cy="28" rx="11" ry="14" fill="${C.tin}"/>`:`<path d="M-15 24q15 11 30 0" stroke="${C.tin}" stroke-width="6" fill="none" stroke-linecap="round"/>`),
 estrelas=t=>lista(16,i=>`<circle cx="${(i*263)%1290-20}" cy="${40+(i*97)%250}" r="${3+i%3}" fill="${C.pap}" opacity="${n1(.45+.4*Math.abs(Math.sin(t*1.400+i)))}"/>`),
 linhas=(x,y,w,n,cor=C.cin,sd=1,e=14,p=34)=>lista(n,i=>`<path d="M${x} ${y+i*p}h${n1(w*[1,.92,.98,.86,.95,.62][(i+sd)%6])}" stroke="${cor}" stroke-width="${e}" stroke-linecap="round"/>`),
 // slide em branco ou com a cara da empresa. q = quanto já foi pintado (0 a 2)
 slide=(w,h,q,dentro='',sd=5)=>peca(corta(w,h,sd,1.800),'#fff',(q>0?`<path d="M0 0H${n1(w*lim(q))}V${n1(h*.17)}H0Z" fill="${C.pet}"/>`+(q>=1?`<path d="M0 ${h-16}H${w}V${h}H0Z" fill="${C.tom}"/>`:''):'')+dentro);
CENAS['office-textos-teoria']=[
// 1. de noite, com trinta páginas e uma apresentação
(t,s)=>{const L=s.d,c=s.q('contrato')-.55,tr=s.q('trinta')-.35,ap=s.q('apresentação')-.5,pa=s.q('ontem')-.5,no=s.q('noite')-.5,q=suave(lim((t-c)/.9)),n=Math.max(1,Math.min(30,Math.ceil((t-c)*17))),rola=Math.min((t-c)*300,620),k=Math.max(0,Math.min(7,Math.floor((t-c-.5)*6)));
  return voo(t,[620,344,1.070],[ap-.2,640,344,1.035,.8])(esc()+estrelas(t)+em(anda(t,[[s.c-.3,930],[s.fim,1150]]),anda(t,[[s.c-.3,150],[s.fim,120]]),lua(t,t>no+.2))+O.madeira(604)
   +bota(t,{x:870,y:292,w:290,h:318,t0:-9,sd:5},()=>quem(t,'teoria',1.050))
   +(t>c?`<clipPath id="rolo1"><path d="M110-100H450V${n1(-60+654*q)}H110Z"/></clipPath>`+peca(`M110-100H450V${n1(-60+654*q)}H110Z`,C.pap,'')+`<g clip-path="url(#rolo1)">`+lista(7,i=>{const y=-140+i*240+(620-rola)%240-240;return txt('§ '+(i+1),140,y+40,44)+linhas(140,y+78,270,4,C.cin,i)})+'</g>':'')
   +lista(k,i=>`<path d="M${92+(i%2)*14} ${590-i*13}h${352+(i*17)%24}v15h-${352+(i*17)%24}z" fill="${i%2?'#efe6d3':C.pap}" stroke="#b9ad93" stroke-width="2"/>`)
   +(t>tr-.5?poeTira(t,tr-.5,n+' páginas',74,290,330,-4,'perto',{cor:C.am}):'')
   +bota(t,{x:500,y:210,w:330,h:380,g:1.500,t0:ap,de:'cima',dur:.34,sd:6},()=>recorta(`<path d="M70 230L30 390H50L96 230ZM240 230L284 390H264L214 230Z" fill="${C.mae}"/>`)+slide(320,236,1,txt('?',160,186,150,{a:'middle',cor:C.cin}),4))
   +poeTira(t,pa,L[1],80,664,74,3,'perto',{cor:C.tom,tin:C.pap}))},
// 2. no Word: perguntar, marcar um trecho, aprovar cada mudança
(t,s)=>{const L=s.d,qm=s.q('qual')-.35,se=s.q('seção')-.4,cl=s.q('clique')-.05,ma=s.q('Marque')-.4,mu=s.q('mudar')-.5,re=s.q('resto')-.3,co=s.q('controle')-.45,li=s.q('ligado')-.2,ca=s.q('cada')-.4,si=s.q('sim')-.25,y0=anda(t,[[cl+.15,0],[cl+.85,-1760]]),P3=t>co;if(t>cl)ev(cl,'clique',.8);if(t>li)ev(li,'clique',.8);if(t>si)ev(si,'carimbo',.6);
  const par=(y,i)=>txt('Seção '+i,40,y+44,46,{cor:C.azu})+linhas(40,y+84,530,3,C.cin,i,15,36);
  return claro()+voo(t,[620,344,1.050],[ma-.1,640,344,1.035,.7])(O.madeira(604)
   +em(50,74,peca(corta(650,540,11,1.800),C.pap,`<clipPath id="pag2"><path d="M6 6H644V534H6Z"/></clipPath><g clip-path="url(#pag2)">`+(P3?'':em(0,y0,lista(14,i=>par(14+i*176,i+1))+`<path d="M34 ${14+10*176+70}h${n1(540*lim((t-cl-.9)/.35))}v42h-${n1(540*lim((t-cl-.9)/.35))}z" fill="${C.am}"/>`+(t>cl+.9?txt('multa de 20%',44,14+10*176+106,46):'')
       +(t>ma?`<path d="M30 ${14+11*176+64}h${n1(570*lim((t-ma)/.5))}v112h-${n1(570*lim((t-ma)/.5))}z" fill="#ffe083" opacity=".9"/>`+(t>mu?linhas(40,14+11*176+84,500*Math.max(.02,lim((t-mu)/.8)),3,C.fol,3,16,36):linhas(40,14+11*176+84,530,3,C.cin,12,15,36)):'')))
       +(P3?txt('Seção 5',40,62,46,{cor:C.azu})+[0,1].map(i=>{const y=90+i*226,ok=i===0&&t>si;return linhas(40,y+14,530,1,C.cin,i,15)+(ok?`<path d="M30 ${y+40}h500v56h-500z" fill="#c9dcb4"/>`+linhas(44,y+68,460,1,C.fol,2,17):`<path d="M30 ${y+40}h500v52h-500z" fill="#f2b9ad"/>`+linhas(44,y+66,430,1,C.ver,2,15)+`<path d="M30 ${y+104}h500v52h-500z" fill="#c9dcb4"/>`+linhas(44,y+130,470,1,C.fol,4,15))+(t>ca+i*.15?em(584,y+98,`<circle r="36" fill="${ok?C.fol:C.pap}" stroke="${C.fol}" stroke-width="7"/><path d="M-15 0l11 13 20-25" stroke="${ok?C.pap:C.fol}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):'')}).join(''):'')+'</g>'))
   +(t>mu&&t<co?em(anda(t,[[mu,90],[mu+.8,560]]),356+Math.sin(t*26)*5,O.escreve('#b87650',C.ver,C.fol)):'')
   +(t>re&&t<co?[118,474].map((y,i)=>bota(t,{x:576,y,w:80,h:96,t0:re+i*.14,t1:co-.1,para:'dir',de:'perto',dur:.24,sd:i+4},()=>e2(O.tranca(0,C.ceu),.760))).join(''):'')
   // à direita, o que se pede
   +poeTira(t,qm,L[0],58,966,84,2,'dir',{cor:C.ceu,t1:ma,para:'dir'})
   +bota(t,{x:760,y:236,w:440,h:200,g:-1,t0:se,t1:ma,para:'dir',de:'dir',dur:.3,sd:4},()=>peca(corta(430,190,4,2),C.pap,txt('Seção 11',34,92,80,{cor:C.azu})+`<path d="M34 108H352" stroke="${C.azu}" stroke-width="8"/>`+txt('multa',34,162,48,{f:'l'})))+(t>se+.2&&t<ma?em(anda(t,[[se+.2,1180],[cl,1010]]),anda(t,[[se+.2,560],[cl,312]]),O.cursor(1.100)):'')
   +poeTira(t,ma+.1,L[1],76,980,84,-2,'dir',{cor:C.am,t1:co,para:'dir'})+bota(t,{x:760,y:240,w:440,h:230,t0:mu-.3,t1:co,para:'dir',de:'dir',dur:.3,sd:5},()=>O.recado(t,'Você','Deixe este trecho mais claro.',430,{z:50}))
   +poeTira(t,co+.05,'controle de alterações',44,976,84,-1,'dir',{cor:C.pet,tin:C.pap})+bota(t,{x:910,y:196,w:140,h:220,t0:co+.15,de:'baixo',dur:.3,sd:6},()=>e2(O.chaveLiga(suave(lim((t-li)/.2)),C.fol),1.450))
   +bota(t,{x:850,y:452,w:280,h:130,t0:ca,de:'baixo',dur:.3,sd:7},()=>O.tecla('sim',270,C.fol,t>si&&t<si+.25,92)))},
// 3. bandeirinhas, duas versões e quem decide
(t,s)=>{const L=s.d,T=[s.q('prazo')-.35,s.q('multa')-.35,s.q('reajuste')-.35],cp=s.q('compara')-.5,mi=s.q('minutos')-.4,m=s.q('Mas')-.35,a=s.q('assinar')-.4,ad=s.q('advogada')-.55,X=1280,Y=[150,290,430],
   pag=(x,nova)=>em(x,120,peca(corta(460,460,nova?8:5,2),C.pap,txt(nova?'versão 2':'versão 1',34,62,48,{cor:C.azu})+lista(10,i=>{const y=100+i*35,k=[1,5,9].indexOf(i),m2=k>=0&&t>(nova?cp+.35+k*.16:T[k]);return(m2?`<path d="M24 ${y-17}h412v34h-412z" fill="${nova?'#f2b9ad':'#ffe083'}"/>`:'')+`<path d="M36 ${y}h${[370,350,380,300,390,360,330,380,310,350][i]-(nova&&k>=0?70:0)}" stroke="${m2?nova?C.ver:C.tin:C.cin}" stroke-width="14" stroke-linecap="round"/>`})));
  return verde()+`<path d="M1260-700H4200V1500H1260Z" fill="#ead7ae"/>`+voo(t,[420,344,1.100],[cp-.1,640,344,1.035,.8],[m,X+640,344,1.035,.9])(O.madeira(604)+em(1500,0,O.madeira(604))
   +em(60,0,pag(0,0))+bota(t,{x:740,y:0,w:480,h:600,t0:cp,de:'dir',dur:.36,sd:6},()=>pag(0,1))
   +(t<cp+.2?em(anda(t,[[s.c-.3,120],[T[0],300],[T[1],380],[T[2],320],[cp,760]]),anda(t,[[s.c-.3,150],[T[0],250],[T[1],400],[T[2],540],[cp,760]]),O.lupa(74,`<path d="M-90 0H90" stroke="${C.tin}" stroke-width="26"/>`,'t3')):'')
   +T.map((h,i)=>poeTira(t,h+.05,L[i],62,620,[206,330,454][i]-26,[-3,2,-2][i],'dir',{cor:[C.am,C.ceu,C.ros][i]})).join('')
   +(t>mi?em(640,108,O.relogio(12+(t-mi)*2.200%12,52),0,Math.max(.1,volta(lim((t-mi)/.28)))):'')
   +em(X,0,bota(t,{x:700,y:268,w:330,h:340,t0:-9,sd:5},()=>gente(t,ADV,{olha:-1,boca:t>ad?2:3},1.150))+em(150,210,O.contrato('Contrato',{linhas:6,assina:0}),-3,1.120)+(t>a?em(anda(t,[[a,560],[a+.5,300],[ad,300],[ad+.5,520]]),anda(t,[[a,300],[a+.5,420],[ad,420],[ad+.5,360]]),O.escreve('#8a5a3c',C.tin,C.azu)):'')+poeTira(t,ad,L[3],88,640,66,-2,'cima',{cor:C.tom,tin:C.pap})))},
// 4. a ordem muda tudo: modelo, decisão, slides
(t,s)=>{const L=s.d,o=s.q('ordem')-.3,pr=s.q('Primeiro')-.2,md=s.q('modelo')-.4,co=s.q('cores')-.3,le=s.q('letras')-.3,de=s.q('Depois')-.35,dc=s.q('decisão')-.4,fi=s.q('fim')-.3,so=s.q('então')-.35,sl=s.q('slides')-.4,po=s.q('Poucos')-.35,X=1280,q=suave(lim((t-o-.1)/.6)),arco=Math.sin(q*3.1416)*90;
  const CA=[[0,1],[1,2],[2,0]],nm=['modelo','decisão','slides'];
  return areia()+voo(t,[640,344,1.035],[pr,X+640,344,1.035,.9],[de,2*X+640,344,1.035,.9],[so-.2,3*X+640,344,1.035,.9])(O.madeira(604)+[1,2,3,4].map(i=>em(1200*i,0,O.madeira(604))).join('')
   +nm.map((x,i)=>{const de0=[2,0,1][i];return em(mist(70+de0*400,70+i*400,q),170-(i===0?-arco:arco),peca(corta(340,330,i+4,2),[C.am,C.ceu,C.ros][i],txt(String(i+1),170,210,210,{a:'middle'})+txt(x,170,296,62,{a:'middle'})),[-3,2,-2][i]*(1-q*.5))}).join('')
   // o modelo passa as cores e as letras
   +em(X,0,em(60,170,slide(470,330,1,txt('Aa',60,230,150,{cor:C.pet})+[C.pet,C.tom,C.am].map((c,i)=>`<circle cx="${300+i*56}" cy="186" r="24" fill="${c}"/>`).join(''),6),-1)+seta(t,co-.3,[560,330],[620,290],[690,330],{cor:C.tom,esp:20,ponta:42})+em(740,170,slide(470,330,t>co?lim((t-co)/.5)*1.010:0,(t>co+.3?[C.pet,C.tom,C.am].map((c,i)=>`<circle cx="${300+i*56}" cy="186" r="${n1(24*volta(lim((t-co-.3-i*.1)/.25)))}" fill="${c}"/>`).join(''):'')+(t>le?em(60,230,txt('Aa',0,0,150,{cor:C.pet}),0,Math.max(.1,volta(lim((t-le)/.25)))):`<path d="M60 150h170M60 196h130M60 242h150" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/>`),7),1)+poeTira(t,md,L[0],90,300,66,-2,'cima',{cor:C.am}))
   // a decisão está no fim da reunião
   +em(2*X,0,O.via('M80 560C300 560 260 420 480 420S680 540 840 480S930 330 975 306',C.mos,1,26)+O.via('M80 560C300 560 260 420 480 420S680 540 840 480S930 330 975 306',C.tom,suave(lim((t-de-.6)/Math.max(.5,fi-de-.3))),14)+recorta(`<path d="M972 130H988V330H972Z" fill="${C.mae}"/>`)+em(988,136+Math.sin(t*4)*3,peca('M0 0H240L206 48L240 96H0Z',C.fol,txt('aprovar',20,66,48,{cor:C.pap})),Math.sin(t*4)*2)+em(60,250,O.balao('reunião',250,58,C.pap,C.tin,'esq'))+poeTira(t,dc,L[1],96,560,80,-2,'cima',{cor:C.fol,tin:C.pap})+(t>fi+.3?O.brilho(t,[[930,120,30],[1180,290,26]],C.am):''))
   // poucos slides
   +em(3*X,0,em(120,604,t<po?O.pilha(Math.min(30,Math.max(0,Math.floor((t-so)*40))),420,5,13):'')+(t>po?lista(9,i=>salta(t,po+i*.03,.6,[120+(i%3)*30,540-i*40],[-420-i*60,700],140,()=>peca(corta(360,60,i+2,2),i%2?C.pap:'#efe6d3',''),{gira:-120,fica:0})):'')
     +lista(5,i=>bota(t,{x:76+i*228,y:262+Math.abs(i-2)*16,w:220,h:180,g:(i-2)*2.500,t0:sl+i*.1,de:'baixo',dur:.26,sd:i+3},()=>slide(212,168,1,txt(String(i+1),106,136,108,{a:'middle',cor:C.pet}),i+3)))+poeTira(t,sl,L[2],104,640,70,-2,'cima',{cor:C.tom,tin:C.pap})))},
// 5. uma ideia por slide
(t,s)=>{const L=s.d,u=s.q('ideia')-.45,po=s.q('slide')-.1,an=s.q('anotações')-.45,fa=s.q('fala')-.5;
  return rosa()+voo(t,[560,344,1.080],[fa-.2,640,344,1.035,.7])(O.madeira(604)
   +em(t<po?Math.sin(t*40)*3:0,0,em(150,150,slide(660,390,1,t<po?'':em(330,0,txt('Trocar de',0,164,88,{a:'middle',cor:C.pet})+txt('fornecedor',0,262,88,{a:'middle',cor:C.pet}),0,Math.max(.1,volta(lim((t-po)/.3)))),6),-1))
   +lista(9,i=>t<po+i*.05?em(180+(t<po?Math.sin(t*40)*3:0),232+i*32,`<path d="M0 0h${[590,560,600,520,580,600,540,590,420][i]}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="15" stroke-linecap="round"/>`):salta(t,po+i*.05,.55+i*.03,[180,232+i*32],[150+i*6,590],40,()=>`<path d="M0 0h${[590,560,600,520,580,600,540,590,420][i]}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="15" stroke-linecap="round"/>`,{gira:14-i*3,fica:0}))
   +bota(t,{x:120,y:462,w:500,h:170,g:1,t0:an,de:'baixo',dur:.3,sd:5},()=>peca(corta(480,164,5,2),C.am,txt('anotações',28,58,50)+linhas(30,90,400,2,C.mae,2,13,32)))
   +poeTira(t,u,L[0],74,500,58,-1.500,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x:880,y:292,w:290,h:318,t0:fa,de:'dir',dur:.34,sd:6},()=>quem(t,'teoria',1.050)))},
// 6. fecho
fecho(claro,'teoria',['Modelo','Decisão'],[342,302,356],60,'contrato',(t,o,s)=>bota(t,{x:420,y:412,w:170,h:190,g:-4,t0:o,de:'baixo',dur:.28,sd:4},()=>e2(O.contrato('Contrato',{linhas:5}),.560))+(t>s.q('quinze')-.4?poeTira(t,s.q('quinze')-.4,'15 min',54,660,500,4,'perto',{cor:C.pet,tin:C.pap}):''))];
CENAS['office-textos-teoria'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
capa('office-textos-teoria',()=>esc()+estrelas(1)+O.madeira(604),['30 páginas',130,92,34,C.am,C.tin,-1.500],['5 slides',124,420,186,C.tom,C.pap,1.500],()=>em(70,330,O.contrato('Contrato',{linhas:5}),-5)+em(210,450,slide(280,180,1,txt('1',140,140,110,{a:'middle',cor:C.pet}),4),5)+em(890,330,quem(1,'teoria',1.060)));}
