// A ata que virou ação: sete linhas soltas viram três listas, e a porta torta do galpão só endireita quando ganha dono.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const NINA={pele:'#8a5638',cabelo:'#1b120d',tipo:'black',roupa:C.fol,gola:C.pap},EQ=[GIRASSOL.renata,NINA,GIRASSOL.paulo],
 crono=(m,r=64)=>{const a=m/60*6.2832,x=Math.sin(a)*(r-16),y=-Math.cos(a)*(r-16);return recorta(`<path d="M${n1(-r*.2)} ${n1(-r*1.300)}H${n1(r*.2)}V${-r+6}H${n1(-r*.2)}Z" fill="${C.cin}"/><circle r="${r}" fill="${C.tom}"/>`)+`<circle r="${n1(r*.84)}" fill="${C.pap}"/>`+(m>.3?`<path d="M0 0V${-(r-16)}A${r-16} ${r-16} 0 0 1 ${n1(x)} ${n1(y)}Z" fill="${C.am}"/>`:'')+txt(String(Math.floor(m)),0,r*.3,r*.84,{a:'middle'})},
 // a porta do galpão: g é o quanto está torta
 porta=g=>recorta(`<path d="M0 0H230V364H0Z" fill="${C.mae}"/>`)+`<path d="M20 20H210V364H20Z" fill="#2a170c"/><g transform="translate(22 22) rotate(${n1(g)})">`+recorta(`<path d="M0 0H186V338H0Z" fill="${C.fol}"/>`)+`<path d="M24 28H162V140H24ZM24 176H162V310H24Z" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="6"/><circle cx="164" cy="160" r="11" fill="${C.am}"/></g>`+em(115,-40,em(-90,0,tira('galpão',42,C.pet,C.pap,4).s,-2)),
 prancha=(w,h,on,tit,cor,dentro)=>peca(corta(w,h,w%7+2,1.800),C.mad,`<path d="M16 30H${w-16}V${h-16}H16Z" fill="${C.pap}"/>`+(on>0?`<path d="M16 30H${n1(16+(w-32)*lim(on/.3))}V108H16Z" fill="${cor}"/>`+(on>.15?txt(tit,w/2,88,56,{a:'middle',cor:cor===C.am?C.tin:C.pap}):''):'')+dentro)+recorta(`<path d="M${w/2-56} -12H${w/2+56}V24H${w/2-56}Z" fill="${C.cin}"/>`),
 ficha=(s,w,cor=C.am,z=38)=>peca(corta(w,62,w%5+3,1.600),cor,txt(s,w/2,44,z,{a:'middle'})),
 ata=(w=130,h=160)=>peca(corta(w,h,5,1.700),C.pap,txt('ata',w/2,46,42,{a:'middle'})+[C.fol,C.am,C.tom].map((c,i)=>`<path d="M14 ${62+i*30}H${w-14}V${84+i*30}H14Z" fill="${c}"/>`).join(''));
CENAS['administrativo-exemplo']=[
// 1. sete linhas, ninguém lembra
(t,s)=>{const L=s.d,X=1290,gi=s.q('Girassol')-.35,te=s.q('Tenho')-.4,se=s.q('sete')-.25,ni=s.q('ninguém')-.5,qe=s.q('quem')-.4,N=['trocar a copa','Renata viu dois','porta emperrando','festa dia 18','ver restaurante','até 80 por pessoa','uniforme? depois'],x=[56,322,588],i=Math.min(6,Math.floor((t-se)/.24)),
   g=anda(t,[[s.c+.9,2],[s.c+1.150,13],[s.c+1.300,8],[s.c+1.450,10]]);ev(s.c+1.150,'clique',.7);
  return areia()+voo(t,[540,344,1.120],[s.c+.1,620,344,1.050,1.800],[te,X+620,344,1.040,.8],[ni-.1,620,344,1.050,.8])(O.madeira(604)+em(1500,0,O.madeira(604))
   +em(954,240,porta(g))+em(1180,262,O.teia(90),90)+(t>gi&&t<te+.8?em(830,160,O.girassol(70),Math.sin(t*3)*5,Math.max(.1,volta(lim((t-gi)/.25)))):'')
   +EQ.map((p,k)=>em(x[k],342,gente(t,p,{olha:t>ni?[1,1,-1][k]:t>s.c+1.100?1:0,boca:t>qe?4:0},.920))).join('')+poeTira(t,s.c+.15,'reunião de segunda',60,420,84,-2,'cima',{cor:C.ceu,t1:te+.6})
   +(t>ni?[[340,500,-1],[636,476,-1],[566,552,1]].map(([a,b,d],k)=>t>ni+k*.14?em(a+(1-volta(lim((t-ni-k*.14)/.25)))*d*120,b,O.dedo([EQ[0],EQ[1],EQ[2]][k].pele,EQ[k].roupa),0,.500*d,.500):'').join(''):'')
   +(t>qe?[0,1,2].map(k=>em(x[k]+110,316+Math.sin(t*6+k)*5,txt('?',0,0,104,{a:'middle',cor:C.ver}),[-8,4,9][k],Math.max(.1,volta(lim((t-qe-k*.1)/.22))))).join(''):'')+poeTira(t,qe,L[1],78,460,72,-1.500,'cima',{cor:C.am})
   +em(X,0,em(60,86,peca(corta(560,500,6,2),C.pap,lista(7,k=>`<path d="M24 ${72+k*64}H536" stroke="${C.ceu}" stroke-width="4"/>`)+N.map((n,k)=>t>se+k*.24?`<clipPath id="ln${k}"><path d="M0 ${14+k*64}h${n1(540*lim((t-se-k*.24)/.24))}v70h-540z"/></clipPath><g clip-path="url(#ln${k})">${mao(n,34,62+k*64,48,C.azu,0,'start')}</g>`:'').join('')),-1)
     +(t>se&&t<se+1.800?em(100+((t-se)/.24%1)*330,124+i*64,O.escreve('#ecb48c',C.azu,C.tom)):'')
     +em(790,292,quem(t,'exemplo',1.060))+poeTira(t,se,L[0],92,930,84,2,'dir',{cor:C.tom,tin:C.pap})))},
// 2. três listas, e nada de bola de cristal
(t,s)=>{const L=s.d,tr=s.q('três')-.3,T=[s.q('Decisões')-.35,s.q('Tarefas')-.35,s.q('aberto')-.5],dn=s.q('dono')-.35,pz=s.q('prazo')-.35,ab=s.q('Com',1)-.2,ad=s.q('não')-.35,fa=s.q('Faltou')-.15,df=s.q('definir')-.45,X=[28,396,892],W=[350,478,340],
   pula=i=>t>tr+i*.13&&t<tr+.32+i*.13?-Math.sin((t-tr-i*.13)/.32*3.1416)*30:0,F=[[0,'trocar a copa',32,160,286],[0,'até 80 cada',32,250,270],[1,'cotação',28,196,214],[1,'restaurante',28,290,214],[1,'porta',28,384,214],[2,'uniforme',54,160,230]];
  return claro()+voo(t,[640,300,1.120],[tr,640,344,1.035,.7],[fa-.1,640,350,1.160,.8])(O.madeira(604)
   +[0,1,2].map(i=>em(X[i],108+pula(i),prancha(W[i],478,t-T[i],L[i],[C.fol,C.azu,C.tom][i],i===1&&t>dn?`<path d="M262 190h88v76h-88zM372 190h88v76h-88zM262 284h88v76h-88zM372 284h88v76h-88zM262 378h88v76h-88zM372 378h88v76h-88z" fill="${t>fa?'#f6d9cf':'none'}" stroke="${t>fa?C.ver:C.cin}" stroke-width="5" stroke-dasharray="13 9"/>`+em(282,118,gente(t,GIRASSOL.renata,{},.200))+(t>pz?em(392,122,O.calendario('',C.ver,40),0,.430):''):''))).join('')
   +F.map(([b,n,x,y,w],k)=>salta(t,T[b]+.15+(k%3)*.13,.42,[600,660],[X[b]+x,108+y],90,()=>ficha(n,w,[C.pap,C.am,C.ros][b],b===1?34:38),{gira:0})).join('')
   +(t>ab&&t<fa+.5?bota(t,{x:500,y:170,w:290,h:340,t0:ab,t1:fa-.05,para:'baixo',de:'baixo',dur:.34,sd:6},()=>recorta(`<path d="M50 250H230L262 332H18Z" fill="${C.mae}"/><circle cx="140" cy="140" r="134" fill="#8fb9c4"/>`)+`<path d="M60 150q40-60 90-20t90-30M70 200q50-40 90-6t70-20" stroke="${C.pap}" stroke-width="15" fill="none" opacity=".75" stroke-linecap="round" transform="rotate(${n1(Math.sin(t*2)*10)} 140 140)"/><path d="M62 92q20-42 62-50" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>`+txt('?',140,190,150,{a:'middle',cor:C.am}))+xis(t,ad+.4,640,310,120,{esp:30,t1:fa-.05}):'')+poeTira(t,ad,'não adivinhe',70,640,476,-2,'baixo',{cor:C.pap,t1:fa-.05,para:'baixo'})
   +poeTira(t,df,L[3],132,640,270,-6,'perto',{cor:C.ver,tin:C.pap,dur:.2}))},
// 3. o que faltava em cada linha
(t,s)=>{const L=s.d,co=s.q('cotação')-.4,da=s.q('dona')-.4,p1=s.q('prazo',0)-.5,re=s.q('restaurante')-.4,p2=s.q('prazo',1)-.4,d2=s.q('dono')-.5,po=s.q('porta')-.4,na=s.q('nada')-.5,ni=s.q('ninguém')-.5,cs=s.q('consertava')-.35,Y=[172,312,452],xd=592,xp=826,H=[co,re,po],
   def=(h,x,y,g)=>poeTira(t,h,'definir',50,x,y+28,g,'perto',{cor:C.ver,tin:C.pap,dur:.2}),g=anda(t,[[cs,10],[cs+.15,17],[cs+.3,13]]);if(t>cs)ev(cs+.1,'clique',.8);
  return verde()+voo(t,[570,332,1.080],[co+.2,640,344,1.035,.9],[ni-.1,1000,370,1.250,.9])(O.madeira(604)+em(1010,240,porta(g))+em(1236,262,O.teia(100),90)
   +poeTira(t,s.c+.1,'dono',58,xd,76,-2,'cima',{cor:C.ceu})+poeTira(t,s.c+.3,'prazo',58,xp,76,2,'cima',{cor:C.ceu})
   +[0,1,2].map(i=>`<path d="M${xd-98} ${Y[i]}h196v122h-196zM${xp-98} ${Y[i]}h196v122h-196z" fill="${C.pap}" fill-opacity=".55" stroke="#8fa37c" stroke-width="5" stroke-dasharray="15 11"/>`+poeTira(t,H[i],L[i],60,256,Y[i]+22,[-1.500,1.500,-1.500][i],'esq',{cor:[C.pap,C.am,C.ros][i]})).join('')
   +bota(t,{x:xd-60,y:Y[0]-16,w:120,h:140,t0:da,de:'perto',dur:.24,sd:4},()=>gente(t,GIRASSOL.renata,{},.500))+def(p1,xp,Y[0],-5)
   +bota(t,{x:xp-54,y:Y[1]-2,w:110,h:120,g:3,t0:p2,de:'perto',dur:.24,sd:5},()=>em(0,0,O.calendario('sex',C.ver,50),0,.850))+def(d2,xd,Y[1],4)+def(na,xd,Y[2],-4)+def(na+.18,xp,Y[2],5)
   +poeTira(t,ni,'e ninguém conserta',54,1060,136,-2,'cima',{cor:C.am}))},
// 4. ata na pasta, três perguntas no grupo
(t,s)=>{const L=s.d,pa=s.q('pasta')-.6,gr=s.q('grupo')-.6,me=s.q('mensagem')-.5,tr=s.q('Três')-.35,no=s.q('nome')-.4,dz=s.q('dez')-.45,tu=s.q('tudo')-.3,B=['Renata, até quando?','Nina, quem conserta?','Paulo, quem reserva?'],Y=[84,246,408];
  return rosa()+voo(t,[260,372,1.300],[gr,560,344,1.060,.8],[tr-.1,640,344,1.035,.6])(O.madeira(604)
   +em(150,anda(t,[[s.c,96],[pa,96],[pa+.45,346]]),e2(ata(),1.250),anda(t,[[pa,-4],[pa+.45,3]]))+(t>pa+.3?ev(pa+.4,'papel',.7)||'':'')+em(70,384,e2(O.pasta(C.am,'',0),1.250))+em(136,486,tira('atas',54,C.pap,C.tin,4).s,-3)
   +bota(t,{x:400,y:104,w:260,h:490,t0:gr,de:'baixo',dur:.32,sd:5},()=>e2(O.celular(`<path d="M0 0H200V70H0Z" fill="${C.pet}"/>`+txt('grupo',100,58,36,{a:'middle',cor:C.pap})+(t>me?em(24,96,peca(`M0 16Q0 0 16 0H134Q150 0 150 16V112Q150 128 134 128H16Q0 128 0 112Z`,'#d9efc8',[0,1,2].map(k=>`<path d="M18 ${32+k*32}h${[110,84,100][k]}" stroke="${C.fol}" stroke-width="13" stroke-linecap="round"/>`).join('')),0,Math.max(.1,volta(lim((t-me)/.25)))):''),200,390,'#f2efe6',61),1.250))
   +poeTira(t,tr,L[0],58,500,500,-2,'baixo',{cor:C.tom,tin:C.pap})
   +[0,1,2].map(i=>bota(t,{x:706,y:Y[i]+14,w:120,h:140,t0:tr+.1+i*.22,de:'dir',dur:.26,sd:i+4},()=>gente(t,[GIRASSOL.renata,NINA,GIRASSOL.paulo][i],{boca:t>tu+i*.15?2:0,olha:-1},.480))+bota(t,{x:842,y:Y[i],w:380,h:140,t0:tr+.25+i*.22,de:'dir',dur:.26,sd:i+2},()=>O.balao(B[i],362,44,t>tu+i*.15?'#d9efc8':C.pap,C.tin,'esq',i+3))+certo(t,tu+.05+i*.15,1182,Y[i]+98,36,{esp:19})).join('')
   +(t>no?[0,1,2].map(i=>risca(t,no+i*.08,.25,[[874,Y[i]+74],[950,Y[i]+78],[874+[142,104,128][i],Y[i]+73]],{cor:C.tom,esp:9,s:i+2,mudo:i})).join(''):'')
   +(t>dz?em(212,178,crono(10*lim((t-dz)/.8),94),t>dz+.8&&t<dz+1.100?Math.sin(t*60)*5:0,Math.max(.1,volta(lim((t-dz)/.28)))):'')+poeTira(t,dz+.15,L[1],56,214,292,-2,'baixo',{cor:C.am}))},
// 5. a porta endireita, e a receita vira skill
(t,s)=>{const L=s.d,re=s.q('reunião')-.4,fu=s.q('funcionou')-.35,vi=s.q('virou')-.5,sk=s.q('skill')-.45,qu=s.q('qualquer')-.55,me=s.q('mesmo')-.5,x=[386,588,790],g=t<fu?10+(t>fu-.5?Math.sin(t*50)*2:0):10*(1-volta(lim((t-fu)/.3)));if(t>fu)ev(fu+.1,'clique',.9);
  return claro()+voo(t,[820,344,1.160],[vi-.1,640,344,1.035,.9])(O.madeira(604)+em(1000,240,porta(g))+(t<fu+.5?em(1180,430,O.ferramenta('chave',1.300),-30+Math.sin(t*16)*16):'')+certo(t,fu+.25,1116,142,46,{esp:22,t1:vi+.2})
   +(t<vi+.5?em(480,anda(t,[[s.c,250],[vi,250]]),e2(ata(),1.300),-5)+bota(t,{x:700,y:250,w:180,h:220,g:4,t0:re,de:'baixo',dur:.28,sd:5},()=>e2(ata(),1.300)):'')
   +(t>vi?[0,1].map(i=>salta(t,vi+i*.12,.5,[i?700:480,250],[540,290],130,()=>e2(ata(),1.100),{fica:0,gira:-20})).join(''):'')
   +em(anda(t,[[qu-.1,480],[qu+.4,58]]),anda(t,[[qu-.1,196],[qu+.4,220]]),bota(t,{x:0,y:0,w:270,h:370,g:-3,t0:vi-.05,de:'baixo',dur:.3,sd:6},()=>O.apostila('ata','skill',C.pet,66)),0,anda(t,[[qu-.1,1.140],[qu+.4,1]]))+poeTira(t,sk,L[0],82,620,66,-2,'cima',{cor:C.am})
   +x.map((a,i)=>bota(t,{x:a,y:376,w:200,h:240,t0:qu+i*.28,de:'baixo',dur:.3,sd:i+4},()=>gente(t,EQ[i],{boca:t>me?2:0},.800))+bota(t,{x:a+32,y:206+(t>me&&t<me+.4?-Math.sin((t-me)/.4*3.1416)*26:0),w:134,h:164,t0:qu+.18+i*.28,de:'perto',dur:.24,sd:i+2},()=>ata())).join('')
   +(t>me?[0,1].map(i=>em([572,774][i],286,`<path d="M-20-11H20M-20 11H20" stroke="${C.pap}" stroke-width="27" stroke-linecap="round"/><path d="M-20-11H20M-20 11H20" stroke="${C.tom}" stroke-width="14" stroke-linecap="round"/>`,0,Math.max(.1,volta(lim((t-me-.1-i*.1)/.22))))).join(''):''))},
// 6. fecho
fecho(verde,'exemplo',['falta','mensagem'],[226,344,272],56,'quarenta',(t,o)=>bota(t,{x:440,y:400,w:220,h:200,t0:o-.1,de:'baixo',dur:.28,sd:4},()=>em(20,190,O.pilha(10,170,4,8))+em(-6,66,tira('48 pedidos',46,C.pet,C.pap,4).s,-4)))];
CENAS['administrativo-exemplo'].vira={1:'esq',2:'baixo',3:'dir',4:'esq',5:'baixo'};
capa('administrativo-exemplo',()=>claro()+O.madeira(604),['A ata que',130,100,32,C.am,C.tin,-1.500],['virou ação',118,300,188,C.tom,C.pap,1.500],()=>em(80,360,e2(ata(),1.440),-5)+em(300,392,e2(ata(),1.240),6)+em(890,326,quem(1,'exemplo',1.060)));}
