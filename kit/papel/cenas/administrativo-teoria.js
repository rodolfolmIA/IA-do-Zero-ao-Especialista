// Comece pelo que se repete: alguém segura o prédio e ninguém vê; três portais testam cada tarefa; a trena mede o ganho.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const ST={pele:'#b87650',cabelo:'#2a1a12',tipo:'coque',roupa:C.ver,brinco:C.pap},NINA={pele:'#8a5638',cabelo:'#1b120d',tipo:'black',roupa:C.fol,gola:C.pap},
 // cartão com um nome grande
 carta=(s,z,w=200,h=180,cor=C.pap,sd=4)=>peca(corta(w,h,sd,1.800),cor,txt(s,w/2,h*.44,z,{a:'middle'})+lista(2,i=>`<path d="M${n1(w*.16)} ${n1(h*.62+i*28)}h${n1(w*(i?.42:.66))}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)),
 // portal: só passa quem responde sim
 arco=(on,cor)=>recorta(`<path d="M0 370V56Q0 0 56 0H244Q300 0 300 56V370H248V84H52V370Z" fill="${cor}"/>`)+[30,270].map(x=>`<circle cx="${x}" cy="42" r="16" fill="${on?'#9fe07a':C.noi}" stroke="${C.pap}" stroke-width="5"/>`).join(''),
 reg=w=>peca(corta(w,64,21,1.500,60),'#efd394',lista(Math.floor(w/20)-1,i=>`<path d="M${20+i*20} 0V${i%5===4?30:17}" stroke="${C.mae}" stroke-width="4"/>`)),
 crono=(m,r=64)=>{const a=m/60*6.2832,x=Math.sin(a)*(r-16),y=-Math.cos(a)*(r-16);return recorta(`<path d="M${n1(-r*.2)} ${n1(-r*1.300)}H${n1(r*.2)}V${-r+6}H${n1(-r*.2)}Z" fill="${C.cin}"/><circle r="${r}" fill="${C.tom}"/>`)+`<circle r="${n1(r*.84)}" fill="${C.pap}"/>`+(m>.3?`<path d="M0 0V${-(r-16)}A${r-16} ${r-16} 0 0 1 ${n1(x)} ${n1(y)}Z" fill="${C.am}"/>`:'')+txt(String(Math.floor(m)),0,r*.3,r*.84,{a:'middle'})},
 // trena: a fita sai do corpo e vira barra de gráfico
 trena=(q,cor)=>(q>2?`<path d="M60 10H${n1(66+q)}V66H60Z" fill="${cor}" stroke="${C.pap}" stroke-width="4"/>`+lista(Math.floor(q/50),i=>`<path d="M${116+i*50} 10V${i%2?26:38}" stroke="${C.tin}" stroke-width="5"/>`)+`<path d="M${n1(64+q)} 4h12v68h-12z" fill="${C.tin}"/>`:'')+recorta(`<path d="M0 12Q0 0 12 0H64Q76 0 76 12V64Q76 76 64 76H12Q0 76 0 64Z" fill="${C.tom}"/><circle cx="38" cy="38" r="21" fill="${C.pap}"/>`);
CENAS['administrativo-teoria']=[
// 1. quem segura o prédio
(t,s)=>{const L=s.d,T=['Ata','ofício','cotação','reembolso'].map(p=>s.q(p)-.4),ad=s.q('administrativo')-.3,se=s.q('segura')-.5,pe=s.q('pé')-.35,ni=s.q('ninguém')-.8,q=s.q('Qual')-.35,ho=s.q('horas')-.4,P=[[270,44],[300,196],[960,44],[962,196]],B=[[230,540],[230,694],[1046,540],[1076,694]],
   g=t<ad?Math.sin(t*2.200)*.8:anda(t,[[ad,0],[se+.3,8],[se+.9,8],[pe,3],[pe+.3,0]]),f=t>se&&t<pe+.2?Math.sin(t*44)*1.500:0,
   ob=[()=>O.folha(92,116,{linhas:3,y0:34,passo:26,m:14}),()=>O.envelope(C.am,.760),()=>e2(O.calculadora('0'),.460),()=>em(0,0,O.recibo('48,00',4),0,.800)];
  return claro()+voo(t,[640,176,1.060],[se-.1,640,540,1,.9])(O.morros(430,'#b9cdb0',4,2600,-500)+`<path d="M-500 462H1800V1600H-500Z" fill="${C.noi}"/><circle cx="640" cy="640" r="220" fill="${C.pet}"/><path d="M-500 430H1800V466H-500Z" fill="${C.cin}"/><path d="M-500 462H1800V470H-500Z" fill="#8d8a82"/>`+O.madeira(828)
   +em(640,432,em(-130,-400,O.predio(C.ros,4))+em(-86,-418,tira('empresa',40,C.am,C.tin,4).s,-2),g)
   +[0,1,2,3].map(i=>bota(t,{x:[52,40,1126,1140][i],y:[32,200,22,182][i],w:120,h:120,g:[-6,5,6,-5][i],t0:T[i],de:i<2?'esq':'dir',dur:.26,sd:i+3},ob[i])+poeTira(t,T[i]+.08,L[i],60,P[i][0],P[i][1],[-2,2,2,-2][i],i<2?'esq':'dir',{cor:[C.pap,C.ceu,C.am,C.ros][i]})).join('')
   +(t>ni?em(anda(t,[[ni,-120],[q+.6,820]]),237,O.anda(t,GIRASSOL.paulo,'',0),0,.400)+em(anda(t,[[ni+.1,1300],[q+.6,420]]),237,O.anda(t+.1,NINA,'',0),0,.400):'')
   +em(554+f,408,O.anda(0,{...ST,pisca:pisca(t),boca:t>pe?0:3},'',1),0,.860)
   +[0,1,2,3].map(i=>poeTira(t,q+i*.12,L[i],60,B[i][0],B[i][1],[-2,2,2,-2][i],'cima',{cor:[C.pap,C.ceu,C.am,C.ros][i]})+(t>q+.2+i*.12?em([392,392,852,862][i],B[i][1]+40,O.relogio(12-(t-q)*(2+i*.9)%12,46),0,Math.max(.1,volta(lim((t-q-.2-i*.12)/.25)))):'')).join('')
   +poeTira(t,ho,'mais horas?',58,640,748,-2,'baixo',{cor:C.tom,tin:C.pap}))},
// 2. três portais
(t,s)=>{const L=s.d,tr=s.q('três')-.3,T=[s.q('Acontece')-.35,s.q('regra')-.6,s.q('conferir')-.5],at=s.q('Ata')-.6,rb=s.q('reembolso')-.5,ok=s.q('teste')-.3,X=[46,388,730],xa=anda(t,[[at,-240],[at+1.700,1044]]),xr=anda(t,[[rb,-240],[rb+1.600,1050]]),ya=anda(t,[[at+1.500,420],[at+1.900,236]]);if(t>ok)ev(ok,'clique',.6);
  return verde()+voo(t,[300,372,1.260],[tr,640,344,1.035,.8])(O.madeira(604)+(t>at?em(xa,ya,carta('ata',78),Math.sin(t*9)*2,.920)+em(xr,424,carta('reembolso',38,200,180,C.am,6),Math.sin(t*9+2)*2,.920):'')
   +[0,1,2].map(i=>{const on=t>at&&xa>X[i]+50;return em(X[i],234+(t>tr+i*.15&&t<tr+.3+i*.15?-Math.sin((t-tr-i*.15)/.3*3.1416)*26:0),arco(on,[C.pet,C.azu,C.tom][i]))+bota(t,{x:X[i]+92,y:226,w:116,h:110,t0:T[i]-.05,de:'cima',dur:.26,sd:i+3},()=>[()=>em(8,0,O.calendario('7',C.ver,64),0,.780),()=>em(-26,44,reg(170),-16),()=>em(58,62,crono(5*lim((t-T[2])/.8),50))][i]())+poeTira(t,T[i],L[i],46,X[i]+150,124,[-2,1.500,-1.500][i],'cima',{cor:[C.am,C.pap,C.ceu][i]})}).join('')
   +certo(t,ok,1186,366,40,{esp:20})+certo(t,ok+.15,1192,548,40,{esp:20}))},
// 3. a trena mede
(t,s)=>{const L=s.d,an=s.q('antes')-.35,de=s.q('depois')-.35,gi=s.q('Girassol')-.35,iv=s.q('inventada')-.6,ro=[s.q('ata')-.5,s.q('Comparar')-.3],T=[s.q('cinquenta')-.6,s.q('quinze')-.5,s.q('uma')-.6,s.q('vinte')-.5],cf=s.q('conferência')-.5,V=[500,150,900,250],Y=[186,268,426,508],TX=['50 min','15 min','1h30','25 min'],k=suave(lim((t-ro[0]+.1)/.6));
  return claro()+voo(t,[520,270,1.300],[gi-.1,640,320,1.120,.7],[ro[0]-.15,640,344,1.035,.8])(O.madeira(604)
   +em(mist(-430,0,k),mist(126,0,k),poeTira(t,an,L[2],62,800,60,-2,'esq',{cor:C.cin}))+em(mist(-680,0,k),mist(208,0,k),poeTira(t,de,L[3],62,1060,60,2,'esq',{cor:C.am}))
   +bota(t,{x:800,y:150,w:300,h:450,t0:gi,t1:ro[0]-.1,para:'baixo',de:'baixo',dur:.32,sd:5},()=>em(30,60,O.predio(C.ros,4),0,.950)+em(154,70,O.girassol(86),Math.sin(t*2)*4))+poeTira(t,iv,'inventada',60,950,420,-4,'perto',{cor:C.tom,tin:C.pap,t1:ro[0]-.1,para:'baixo'})
   +[0,1].map(i=>poeTira(t,ro[i],L[i],54,[146,212][i],[108,350][i],-1.500,'esq',{cor:C.pet,tin:C.pap})).join('')
   +[0,1,2,3].map(i=>{const h=i<2?-9:ro[1]+.1+(i-2)*.1,q=suave(lim((t-T[i])/.7))*V[i],W=[500,150,900,250][i];if(t>T[i])ev(T[i],'papel',.5);return bota(t,{x:56,y:Y[i],w:80,h:80,t0:h,de:'esq',dur:.26,sd:i+4,mudo:i%2},()=>trena(q,i%2?C.am:C.cin))+poeTira(t,T[i]+.55,TX[i],58,56+66+W+[130,130,104,130][i],Y[i]+2,i%2?1.500:-1.500,'esq',{cor:i%2?C.fol:C.pap,tin:i%2?C.pap:C.tin})}).join('')
   +(t>cf?em(anda(t,[[cf,1300],[cf+.5,760]]),anda(t,[[cf,700],[cf+.5,540]]),O.lupa(66,`<path d="M-26 2l18 20 36-44" stroke="${C.fol}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,'a3')):''))},
// 4. fonte, regra e lacuna
(t,s)=>{const L=s.d,tr=s.q('três')-.3,fo=s.q('fonte')-.4,so=s.q('isto')-.6,re=s.q('regra')-.4,co=s.q('compare')-.3,je=s.q('jeito')-.3,la=s.q('lacuna')-.4,di=s.q('diga')-.3,X=[258,478,698],al=suave(lim((t-co)/.5)),G=[-10,7,-6],D=[46,-30,70],V=[['1.200','5 dias','80'],['1.150','3 dias',''],['1.300','4 dias','60']];
  return areia()+voo(t,[560,344,1.140],[re-.1,640,344,1.035,.8])(O.madeira(604)
   +[0,1,2].map(i=>bota(t,{x:X[i],y:118+D[i]*(1-al),w:206,h:452,g:G[i]*(1-al),t0:i?tr-.5+i*.16:-9,de:'cima',dur:.3,sd:i+3},()=>peca(corta(206,452,i+4,2),C.pap,`<path d="M0 0H206V72H0Z" fill="${[C.azu,C.fol,C.tom][i]}"/>`+txt('ABC'[i],103,56,56,{a:'middle',cor:C.pap})+(al<.5?lista(6,k=>`<path d="M24 ${112+k*[44,58,50][i]}h${[150,110,160,90,140,120][(k+i*2)%6]}" stroke="${C.cin}" stroke-width="16" stroke-linecap="round"/>`):V[i].map((v,k)=>txt(v,103,160+k*112,48,{a:'middle'})+(k<2?`<path d="M18 ${196+k*112}H188" stroke="${C.cin}" stroke-width="4"/>`:'')).join(''))))).join('')
   +['preço','prazo','frete'].map((x,i)=>poeTira(t,co+.15+i*.1,x,48,142,118+104+i*112,-1.500,'esq',{cor:C.pet,tin:C.pap})).join('')
   +risca(t,so,.5,laco(580,344,370,262,5,1),{cor:C.tom,esp:13,s:4,t1:co-.1})
   +(t>re&&t<je+.9?em(210,anda(t,[[re,640],[co,250],[je,470],[je+.2,470],[je+.9,660]]),reg(740),-1):'')
   +[fo,re,la].map((h,i)=>poeTira(t,h,L[i],56,1092,[128,262,396][i],[2,-1.500,1.500][i],'dir',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin})).join('')
   +(t>la?`<path d="M496 450h170v84h-170z" fill="${C.ver}" fill-opacity="${n1(.1+.16*Math.abs(Math.sin(t*4)))}" stroke="${C.ver}" stroke-width="7" stroke-dasharray="17 11"/>`:'')+poeTira(t,di,'não informa',48,581,458,-3,'perto',{cor:C.am}))},
// 5. com gente
(t,s)=>{const L=s.d,X=1280,mu=s.q('mudam')-.3,T=[s.q('Assinar')-.4,s.q('aprovar')-.4,s.q('demitir')-.4],ge=s.q('é')-.45,da=s.q('Dado')-.15,sa=s.q('saúde')-.35,sl=s.q('salário')-.35,cu=s.q('cuidado')-.4,ma=s.q('Mande')-.3,ne=s.q('necessário')-.6,P=[GIRASSOL.renata,NINA,GIRASSOL.paulo],x=[322,612,902],
   ob=[()=>em(0,60,O.lapis(C.azu),-42,.900),()=>O.ferramenta('carimbo',1.150),()=>O.envelope(C.pap,.860)],
   lin=(k,y)=>`<path d="M20 ${y+74}H500" stroke="${C.cin}" stroke-width="4"/>`+txt(k,34,y+56,54)+`<path d="M270 ${y+40}h${k==='nome'?200:150}" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/>`;
  return rosa()+voo(t,[560,344,1.140],[T[0]-.2,640,344,1.035,.7],[da-.1,X+640,344,1.035,.9])(O.madeira(604)+em(1500,0,O.madeira(604))
   +em(anda(t,[[mu,120],[mu+.5,56]]),374,O.vigia(t,{olha:t>ge?-1:1,dorme:0}),t>mu&&t<mu+.9?Math.sin(t*26)*4:0)
   +[0,1,2].map(i=>bota(t,{x:x[i],y:344,w:230,h:270,t0:T[i],de:'baixo',dur:.28,sd:i+4},()=>gente(t,P[i],{boca:t>ge?2:0,olha:0},.920))+em(anda(t,[[T[i],x[i]+60],[T[i]+.35,x[i]+172]]),anda(t,[[T[i],500],[T[i]+.35,[300,322,330][i]]]),ob[i](),[0,8,7][i])+poeTira(t,T[i]+.12,L[i],56,x[i]+112,512,[-2,1.500,-1.500][i],'baixo',{cor:[C.am,C.ceu,C.pap][i]})).join('')
   +poeTira(t,ge,L[3],96,640,80,-1.500,'cima',{cor:C.tom,tin:C.pap})
   // ficha: só uma tira sai
   +em(X,0,bota(t,{x:60,y:110,w:530,h:480,g:-1,t0:da-.1,de:'baixo',dur:.34,sd:6},()=>peca(corta(520,462,7,2),C.pap,`<path d="M0 0H520V62H0Z" fill="${C.pet}"/>`+lin('nome',66)+(t<ma?lin('cargo',162):`<path d="M0 164H520V252H0Z" fill="${C.mad}"/>`)+lin('saúde',258)+lin('salário',354)))
     +[sa,sl].map((h,i)=>bota(t,{x:322,y:360+i*96,w:250,h:96,t0:h,de:'dir',dur:.26,sd:i+3},()=>peca(corta(236,76,i+5,1.600),C.tin,'')+em(84,-12,O.tranca(0,C.am),0,.760))).join('')
     +poeTira(t,cu,'com cuidado',60,330,70,-2,'cima',{cor:C.ver,tin:C.pap})
     +em(900,330,O.vigia(t,{olha:t>ma+.5?0:-1}),0,1.300)
     +salta(t,ma,.75,[60,272],[690,470],130,()=>peca(corta(500,92,4,1.600),C.am,txt('cargo',34,64,58)+`<path d="M250 46h190" stroke="${C.mae}" stroke-width="18" stroke-linecap="round"/>`),{gira:0})
     +poeTira(t,ne,'só o necessário',66,930,180,-2,'dir',{cor:C.fol,tin:C.pap})))},
// 6. fecho
fecho(areia,'teoria',['regra','transforme'],[200,262,292],62,'ata',(t,o)=>bota(t,{x:420,y:410,w:140,h:180,g:-4,t0:o,de:'baixo',dur:.28,sd:4},()=>carta('ata',64,136,176))+bota(t,{x:596,y:414,w:140,h:170,t0:o+.3,de:'cima',dur:.28,sd:5},()=>em(0,0,O.sino(C.am,Math.sin(t*15)*15),0,1.180)))];
CENAS['administrativo-teoria'].vira={1:'dir',2:'esq',3:'baixo',4:'dir',5:'baixo'};
capa('administrativo-teoria',()=>areia()+O.madeira(604),['Comece pelo',122,40,34,C.tom,C.pap,-1.500],['que se repete',104,190,190,C.am,C.tin,1.500],()=>em(70,366,em(50,76,carta('ata',80,200,180),-3)+arco(1,C.pet),0,.960)+em(890,326,quem(1,'teoria',1.060)));}
