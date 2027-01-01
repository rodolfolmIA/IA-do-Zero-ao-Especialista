// Cinco erros em uma planilha: um detetive, cinco insetos escondidos nas células e um pote que vai enchendo.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const COR=[C.ver,C.am,C.fol,C.azu,C.tom],
 tab=(tit,lin,{w=470,z=42,h=62,pinta,cor=C.fol}={})=>peca(corta(w,76+lin.length*h,23,1.600),C.pap,`<path d="M0 0H${w}V76H0Z" fill="${cor}"/>`+txt(tit,24,55,50,{cor:C.pap})+lin.map((l,i)=>{const y=76+i*h,k=pinta&&pinta(i);return(k?`<path d="M0 ${y}H${w}V${y+h}H0Z" fill="${k}"/>`:'')+`<path d="M0 ${y}H${w}" stroke="${C.cin}" stroke-width="3"/>`+txt(l[0],24,y+h*.73,z,{f:'l'})+txt(l[1],w-24,y+h*.74,z,{a:'end'})}).join('')),
 banco=()=>recorta(`<path d="M0 120L180 0L360 120V150H0Z" fill="${C.azu}"/><path d="M20 150H340V330H20Z" fill="${C.pap}"/><path d="M-10 330H370V362H-10Z" fill="${C.azu}"/>`)+lista(4,i=>`<path d="M${44+i*80} 160H${76+i*80}V330H${44+i*80}Z" fill="${C.ceu}"/>`)+txt('banco',180,124,56,{a:'middle',cor:C.pap}),
 // pote de vidro com os insetos já pegos
 vidro=(t,n)=>recorta(`<path d="M30 40H190V62Q214 74 214 104V262Q214 290 186 290H34Q6 290 6 262V104Q6 74 30 62Z" fill="#dcebea"/>`)+lista(n,i=>em([66,152,110,64,156][i],[252,246,196,146,140][i],O.bicho(t+i*.7,COR[i],.600),[-20,200,40,120,-60][i]))+`<path d="M28 96V250" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`+recorta(`<path d="M20 4H200V46H20Z" fill="${C.tom}"/>`)+`<path d="M20 30H200V46H20Z" fill="${C.ver}"/>`,
 conta=(t,n,h)=>em(200,26,`<circle r="${n1(48*(h&&t>h?volta(lim((t-h)/.3)):1))}" fill="${C.pet}" stroke="${C.pap}" stroke-width="7"/>`+txt(String(n),0,24,68,{a:'middle',cor:C.pap}));
CENAS['office-excel-exemplo']=[
// 1. a planilha e o banco não batem, e o relógio corre
(t,s)=>{const L=s.d,b=s.q('batem')-.4,bn=s.q('banco')-.55,d=s.q('diretoria')-.6,q4=s.q('quatro')-.5,on=s.q('Onde')-.35,X=1280;
  return voo(t,[360,344,1.150],[b,640,344,1.035,.8],[d,X+620,344,1.035,.95])(areia()+O.madeira(604)+em(1500,0,O.madeira(604))
   +em(80,160,tab('Despesas',[['aluguel','19.200'],['energia','8.745'],['limpeza','4.600'],['correio','1.530'],['total','46.575']],{pinta:i=>i===4?C.am:0}),-1)
   +bota(t,{x:800,y:176,w:360,h:370,t0:bn,de:'dir',dur:.34,sd:5},()=>banco()+em(70,220,tira('46.322',60,C.am,C.tin,5).s,-2))
   +(t>bn+.3?em(674,350,`<g stroke-linecap="round"><path d="M-58-28H58M-58 28H58M42-88L-42 88" stroke="${C.pap}" stroke-width="42"/><path d="M-58-28H58M-58 28H58M42-88L-42 88" stroke="${C.ver}" stroke-width="26"/></g>`,0,Math.max(.1,volta(lim((t-bn-.3)/.28)))):'')
   +poeTira(t,b,L[0],92,690,52,-2,'cima',{cor:C.tom,tin:C.pap})
   +em(X,0,em(90,300,quem(t,'exemplo',1.020))+bota(t,{x:400,y:300,w:260,h:310,t0:-9,sd:4},()=>gente(t,SONIA,{olha:-1,boca:t<q4+.6?2:3},1.040))+em(900,388,O.relogio(anda(t,[[d+.5,13],[q4+.6,16]]),170))+poeTira(t,q4,L[1],92,800,66,2,'cima',{cor:C.am})
     +(t>on?em(anda(t,[[on,1330],[on+1.700,-120]]),566,O.bicho(t,C.ver,1),180+Math.sin(t*22)*6):'')))},
// 2. três meses com diferença
(t,s)=>{const L=s.d,T=[s.q('duzentos')-.45,s.q('novecentos')-.45,s.q('quatrocentos')-.45],m=s.q('meses')-.55,lp=s.q('Comparei')-.1,X=i=>150+i*196,val=[0,0,-265,936,-418,0],H=[lp+.45,lp+.95,T[0],T[1],T[2],T[2]+1.700];
  return claro()+voo(t,[470,344,1.100],[T[1]-.25,700,344,1.080,.8],[T[2]+1.300,640,344,1.035,.9])(O.madeira(618)+`<path d="M50 340H1230" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`
   +['jan','fev','mar','abr','mai','jun'].map((x,i)=>{const on=i>1&&i<5&&t>H[i];return txt(x,X(i),584,62,{a:'middle',cor:on?C.ver:C.tin})}).join('')
   +val.map((v,i)=>{const q=suave(lim((t-H[i])/.45));if(t<H[i])return'';if(!v)return em(X(i),340,`<circle r="${n1(34*volta(lim((t-H[i])/.25)))}" fill="${C.fol}" stroke="${C.pap}" stroke-width="7"/><path d="M-15 0l11 12 20-24" stroke="${C.pap}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
      const a=Math.abs(v)*.175*q;return peca(`M${X(i)-62} 340H${X(i)+62}V${n1(340-Math.sign(v)*a)}H${X(i)-62}Z`,v>0?C.azu:C.tom,'')+(q>.6?em(X(i),v>0?158:340+a+76,txt((v>0?'+ ':'− ')+Math.abs(v),0,0,80,{a:'middle',cor:v>0?C.azu:C.ver}),0,Math.max(.2,volta(lim((t-H[i]-.27)/.25)))):'')}).join('')
   +(t>lp&&t<T[0]?em(anda(t,[[lp,20],[T[0]-.2,500],[T[0],760]]),anda(t,[[lp,360],[T[0]-.2,330],[T[0],-160]]),O.lupa(80,`<path d="M-90 0H90" stroke="${C.tin}" stroke-width="12"/>`,'ex2')):'')
   +risca(t,m,.9,[[450,96],[560,84],[680,90],[800,82],[920,88],[1032,92],[1038,200],[1028,300],[1038,400],[1030,500],[1036,596],[920,604],[800,596],[680,604],[560,598],[446,602],[440,500],[450,400],[440,300],[450,200],[444,78]],{cor:C.ver,esp:13,s:2})+poeTira(t,m+.55,'procure aqui',60,1040,74,3,'dir',{cor:C.am}))},
// 3. três cartazes de procura-se
(t,s)=>{const L=s.d,T=[s.q('Soma')-.45,s.q('digitado')-.85,s.q('gravado')-.85],li=s.q('limite')-.5,ai=s.q('ainda')-.35;
  return voo(t,[620,330,1.060],[li,640,344,1.035,.7])(O.cortica()
   +bota(t,{x:290,y:190,w:700,h:220,g:-1,t0:s.c+.02,t1:T[0]+.05,para:'cima',de:'baixo',dur:.3,sd:3},()=>O.recado(t,'Você','Procure três tipos de erro na planilha.',680,{z:60}))
   +T.map((h,i)=>{const[a,b]=[L[i].split(' ')[0],L[i].split(' ').slice(1).join(' ')];return bota(t,{x:64+i*398,y:[112,102,114][i],w:350,h:440,g:[-3,2,-2][i],t0:h,de:'perto',dur:.28,sd:i+4},()=>peca(corta(344,430,i+4,2),C.mar,txt('procura-se',172,62,52,{a:'middle',cor:C.ver})+`<path d="M34 84H310V280H34Z" fill="${[C.ceu,C.ros,'#d3dfc2'][i]}" stroke="${C.tin}" stroke-width="5"/>`+em(166,182,O.bicho(t,COR[i],1.500),-8+Math.sin(t*3+i)*6)+txt(a,172,342,56,{a:'middle'})+txt(b,172,400,56,{a:'middle'}))+em(172,10,e2(O.alfinete(C.tom),.8)))}).join('')
   +poeTira(t,ai,L[3],96,620,486,-2,'perto',{cor:C.ver,tin:C.pap})+(t>li?em(anda(t,[[li,1500],[ai+.1,1010],[ai+.3,1100],[s.fim,1110]]),anda(t,[[li,200],[ai+.1,250],[ai+.3,200]]),O.ferramenta('chave',2.300),t>ai+.1?16+Math.sin(t*5)*3:-10):''))},
// 4. quatro achados, um por um, para dentro do pote
(t,s)=>{const L=s.d,T=[s.q('soma',0)-.4,s.q('total')-.4,s.q('café')-.45,s.q('março')-.45],J=[s.q('abril')+.35,s.q('digitado')+.45,s.q('entrava')+.45,s.q('exatamente')+.35],ab=s.q('abril')-.35,dg=s.q('digitado')-.3,tx=s.q('texto')-.3,en=s.q('entrava')-.35,sg=s.q('seguro')-.3,ex=s.q('exatamente')-.3,n=J.filter(h=>t>h+.5).length,ul=J.filter(h=>t>h+.5).pop(),vai=i=>({t1:i<3?T[i+1]:1e9,para:'esq'}),
   salto=(i,x,y)=>t<J[i]?(t>T[i]+.3?em(x,y,O.bicho(t,COR[i],.900),Math.sin(t*5)*9):''):salta(t,J[i],.5,[x,y],[1060,300],150,()=>O.bicho(t,COR[i],.900),{gira:160,fica:0});J.forEach(h=>t>h+.5&&ev(h+.5,'clique',.6));
  return verde()+voo(t,[640,344,1.035],[T[0]-.1,620,344,1.045,.8],[ex,640,344,1.035,.7])(O.madeira(604)
   +em(950,250,e2(vidro(t,n),1.120)+(n?conta(t,n,ul):''))
   +(t<T[0]+.3?lista(4,i=>bota(t,{x:130+i*170,y:220+(i%2)*26,w:200,h:260,g:[-6,3,-3,5][i],t0:s.c-.1+i*.13,t1:T[0]-.1,para:'esq',de:'cima',dur:.24,sd:i+3},()=>peca(corta(190,250,i+3,2),[C.ceu,C.am,C.ros,C.pap][i],txt(String(i+1),95,176,150,{a:'middle'})))):'')
   // limpeza: a soma para em abril
   +bota(t,{x:50,y:150,w:860,h:390,g:-.500,t0:T[0],...vai(0),de:'baixo',dur:.3,sd:5},()=>peca(corta(850,380,5,2),C.pap,['jan','fev','mar','abr','mai','jun'].map((x,i)=>`<path d="M${32+i*131} 104h124v94h-124z" fill="${i>3&&t>ab?'#f2b9ad':'#e5ecdb'}"/>`+txt(x,94+i*131,82,46,{a:'middle',f:'l'})+txt('1.150',94+i*131,168,42,{a:'middle'})).join('')+(t>T[0]+.35?`<path d="M36 226V256H${n1(36+516*suave(lim((t-T[0]-.35)/1)))}V226" fill="none" stroke="${C.fol}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`:'')+em(200,284,tira('soma',54,C.fol,C.pap,4).s)))
   +salto(0,660,440)
   // energia: número por cima da fórmula
   +bota(t,{x:50,y:170,w:860,h:350,g:.800,t0:T[1],...vai(1),de:'baixo',dur:.3,sd:6},()=>peca(corta(850,340,6,2),C.pap,`<path d="M30 40H820V150H30Z" fill="#e5ecdb"/><path d="M30 40H140V150H30Z" fill="${C.fol}"/>`+txt('fx',85,114,62,{a:'middle',cor:C.pap})+txt('= SOMA(B5:G5)',170,116,62,{f:'l',cor:t>dg?'#9fb09a':C.tin})))
   +bota(t,{x:250,y:236,w:480,h:190,g:-4,t0:dg,...vai(1),de:'cima',dur:.24,sd:4},()=>peca(corta(470,180,4,2),C.am,mao('8.745',235,130,140,C.tin,0,'middle')))+(t>dg+.2&&t<T[2]?poeTira(t,dg+.2,'digitado',66,690,440,3,'perto',{cor:C.tom,tin:C.pap,t1:T[2]-.05,para:'esq'}):'')
   +salto(1,300,470)
   // café: o número que é texto fica fora da soma
   +bota(t,{x:560,y:300,w:300,h:270,t0:T[2],...vai(2),de:'baixo',dur:.3,sd:5},()=>e2(O.caixa('soma',C.fol,40,'#466043'),1.900))
   +bota(t,{x:anda(t,[[en,110],[en+.3,350],[en+.45,430],[en+.75,150]]),y:anda(t,[[en,270],[en+.3,150],[en+.45,190],[en+.75,290]]),w:330,h:200,g:anda(t,[[en,-3],[en+.45,10],[en+.75,-8]]),t0:T[2]+.05,...vai(2),de:'cima',dur:.3,sd:4},()=>peca(corta(320,190,4,2),C.pap,txt('418',160,142,150,{a:'middle'}))+(t>tx?em(52,150,tira('texto',58,C.ros,C.tin,5).s,3):''))
   +salto(2,470,540)
   // março: o seguro ficou de fora
   +bota(t,{x:70,y:160,w:500,h:420,g:-1,t0:T[3],de:'baixo',dur:.3,sd:7},()=>tab('março',[['papelaria','290'],['manutenção','750'],['seguro','265']],{w:490,h:88,z:52,cor:C.azu,pinta:i=>i===2&&t>sg?'#f2b9ad':0}))
   +(t>T[3]+.3?`<path d="M592 250H622V${n1(250+150*suave(lim((t-T[3]-.3)/.6)))}H592" fill="none" stroke="${C.fol}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`+(t>T[3]+.8&&t<ex+.1?em(646,290,tira('soma',54,C.fol,C.pap,4).s):''):'')
   +bota(t,{x:616,y:396,w:320,h:150,g:3,t0:ex,de:'dir',dur:.3,sd:3},()=>peca(corta(310,140,3,2),C.tom,txt('− 265',155,102,92,{a:'middle',cor:C.pap})))+certo(t,ex+.4,740,330,60,{esp:26})+salto(3,520,548)
   +L.map((x,i)=>poeTira(t,T[i]+.1,x,80,250,60,-2,'esq',{cor:[C.am,C.ceu,C.ros,C.am][i],t1:i<3?T[i+1]-.02:1e9,para:'cima'})).join(''))},
// 5. o zero a mais do correio
(t,s)=>{const L=s.d,ab=s.q('abril')-.35,mu=s.q('Mudei')-.4,f=s.q('foge')-.4,mil=s.q('mil')-.35,no=s.q('nota')-.5,ce=s.q('cento')-.35,z=s.q('zero')-.4,val=[96,104,88,0,92,110],q=volta(lim((t-f)/.45)),cai=suave(lim((t-z-.25)/.5)),alt=mist(mist(42,380,q),42,cai),X=i=>110+i*124;
  return rosa()+voo(t,[430,344,1.070],[no-.2,640,344,1.035,.8])(O.madeira(604)
   +val.map((v,i)=>em(0,0,i===3?peca(`M${X(3)-46} 544H${X(3)+46}V${n1(544-alt)}H${X(3)-46}Z`,cai>.5?C.fol:C.tom,''):peca(`M${X(i)-46} 544H${X(i)+46}V${n1(544-v*.4)}H${X(i)-46}Z`,C.azu,''))+txt(['jan','fev','mar','abr','mai','jun'][i],X(i),592,48,{a:'middle',cor:i===3&&t>ab?C.ver:C.tin})).join('')+`<path d="M46 546H790" stroke="${C.tin}" stroke-width="8" stroke-linecap="round"/>`
   +(t<mu+.3?em(anda(t,[[s.c-.2,60],[ab+.1,X(3)],[mu,X(3)],[mu+.3,X(3)]]),anda(t,[[s.c-.2,470],[ab+.1,500],[mu,500],[mu+.3,-120]]),O.lupa(74,`<path d="M-80 24H80" stroke="${C.tin}" stroke-width="8"/><path d="M-34 24V-14H34V24Z" fill="${t>ab?C.tom:C.azu}"/>`,'e5')):'')
   +bota(t,{x:46,y:130,w:360,h:270,g:-2,t0:mu,t1:mil-.1,para:'esq',de:'esq',dur:.3,sd:3},()=>O.recado(t,'Você','Algum valor foge do padrão?',350,{z:54}))
   +(t>mil?em(X(3),142,`<g transform="scale(${n1(Math.max(.1,volta(lim((t-mil)/.28))))})">${em(-210,-62,tira(t<z+.1?'1.040':'104',104,t<z+.1?C.pap:C.fol,t<z+.1?C.ver:C.pap,4).s,-2)}</g>`):'')
   +bota(t,{x:830,y:146,w:300,h:420,g:3,t0:no,de:'dir',dur:.34,sd:6},()=>e2(O.recibo('',5,{w:190,h:270}),1.560)+txt('correio',148,112,54,{a:'middle',f:'l'})+(t>ce?em(66,290,tira('104',92,C.am,C.tin,5).s,-3):''))
   +poeTira(t,z+.1,L[3],70,920,60,2,'cima',{cor:C.tom,tin:C.pap})
   +salta(t,z,.75,[X(3)+78,142],[690,470],150,()=>`<circle r="52" fill="${C.ver}" stroke="${C.pap}" stroke-width="7"/>`+txt('0',0,32,90,{a:'middle',cor:C.pap}),{gira:360,fica:0})
   +(t>z+.75?em(690,500,O.bicho(t,C.tom,1.100),-20+Math.sin(t*6)*8):''))},
// 6. fecho
fecho(areia,'exemplo',[['Procure',0],['procure',1]],[372,318,306],58,'documentos',(t,o)=>bota(t,{x:520,y:396,w:160,h:200,t0:o-.3,de:'baixo',dur:.3,sd:4},()=>e2(vidro(t,5),.680)+em(138,16,e2(em(-200,-26,conta(t,5)),.720))))];
CENAS['office-excel-exemplo'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
capa('office-excel-exemplo',()=>verde()+O.madeira(604),['5 erros',140,110,30,C.am,C.tin,-1.500],['1 planilha',118,330,186,C.tom,C.pap,1.500],()=>em(110,336,e2(vidro(1,5),.950))+em(360,560,O.bicho(1,C.tom,.900),-10)+em(890,326,quem(1,'exemplo',1.060)));}
