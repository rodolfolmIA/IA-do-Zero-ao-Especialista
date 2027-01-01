// Três grupos e quatro aplicativos: uma avalanche de envelopes vira três bandejas, e um pedido passa por quatro janelas.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const ENV=[C.pap,'#f6dfa6','#cfe2e8'],MONTE=[10,9,8,7].flatMap((m,l)=>Array.from({length:m},(_,k)=>[8+l*58+k*120,516-l*64])),
 aviao=(cor=C.pap)=>recorta(`<path d="M0 46Q10 30 40 34L120 40L78 0H104L172 42Q206 44 216 58Q206 70 172 72L104 112H78L120 76L44 80L20 104H2L14 66Z" fill="${cor}"/>`),
 bandeja=(cor,ls,tin=C.pap)=>recorta(`<path d="M0 0H34L52 46H318L336 0H370L344 158H26Z" fill="${cor}"/>`)+ls.map((l,i)=>txt(l,185,(ls.length>1?94:112)+i*48,ls.length>1?48:54,{a:'middle',cor:tin})).join(''),
 oti={pele:'#c98f63',cabelo:'#2b1c14',tipo:'topete',roupa:C.fol,gola:C.pap,oculos:1};
CENAS['office-outlook-teoria']=[
// 1. a avalanche
(t,s)=>{const L=s.d,c=s.q('Setenta')-.45,r=s.q('reunião')-.45,no=s.q('nove')-.4,q=s.q('qual')-.35,n=Math.max(0,Math.min(74,Math.floor((t-c)*46)));
  return voo(t,[560,330,1.100],[r-.1,640,344,1.035,.7])(areia()+O.madeira(604)
   +bota(t,{x:470,y:164,w:300,h:320,t0:-9,sd:5},()=>quem(t,'teoria',1.060))
   +MONTE.map(([x,y],i)=>bota(t,{x,y:y+Math.max(0,1-(t-c)/2)*0,w:150,h:100,g:((i*53)%19)-9,t0:c+.02+i*.045,de:'cima',dur:.22,sd:i%7,mudo:i%4},()=>O.envelope(ENV[i%3],.960))).join('')
   +(t>c?poeTira(t,c,n+' e-mails',92,300,62,-3,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>r?em(1112,214,O.relogio(anda(t,[[r,8.400],[no+.25,9]]),102),t>no+.2&&t<no+.9?Math.sin(t*46)*5:0,Math.max(.1,volta(lim((t-r)/.3)))):'')+poeTira(t,no,L[1],72,826,62,2,'dir',{cor:C.am})
   +(t>q?em(anda(t,[[q,1320],[q+.45,820],[q+.5,820],[q+.9,420],[q+.95,420],[q+1.400,640]]),anda(t,[[q,470],[q+.45,390],[q+.5,390],[q+.9,450],[q+.95,450],[q+1.400,340]]),O.dedo('#b87650',C.ver),-10):''))},
// 2. três bandejas
(t,s)=>{const L=s.d,sp=s.q('separar')-.3,T=[s.q('precisa')-.45,s.q('pode')-.45,s.q('ruído')-.5],vo=s.q('você')-.35,ra=s.q('rascunho')-.45,sa=s.q('sai')-.25,X=[30,455,880],N=[4,6,10],fora=suave(lim((t-sa)/.7))*640;
  return claro()+voo(t,[640,300,1.120],[sp,640,344,1.035,.7])(O.madeira(604)
   +em(540,44,O.vigia(t,{olha:t>T[2]?1:t>T[1]?0:t>T[0]?-1:0}))+lista(Math.max(0,Math.min(8,8-Math.floor((t-T[0])*1.200))),i=>em(420+i*7,212-i*9,O.envelope(ENV[i%3],.800),(i%3-1)*4))
   +[0,1,2].map(i=>em(i===2?fora:0,0,
      (i===0?bota(t,{x:122,y:240,w:200,h:230,t0:vo,de:'baixo',dur:.3,sd:4},()=>quem(t,'teoria',.680)):'')
      +lista(N[i],k=>{const h=T[i]+.05+k*(i===2?.07:.12);return salta(t,h,.42,[570,200],[X[i]+44+(k%(i?4:3))*(i?50:68),398-Math.floor(k/(i?4:3))*34],120,()=>O.envelope(i===2?C.cin:ENV[k%3],.820),{gira:0,som:k%3?0:'papel'})})
      +(i===1?[0,1].map(k=>bota(t,{x:X[1]+60+k*136,y:244-k*10,w:130,h:190,g:k?7:-6,t0:ra+k*.13,de:'baixo',dur:.28,sd:k+3},()=>O.folha(120,170,{linhas:4,y0:36,passo:30,sd:k+3}))).join('')+(t>ra+.3?em(X[1]+250,300,O.lapis(C.tom),-64):''):'')
      +bota(t,{x:X[i],y:436,w:374,h:170,t0:sp+i*.1,de:'baixo',dur:.28,sd:i+3},()=>bandeja([C.tom,C.am,'#8d8a82'][i],i?[L[i]]:['precisa','de você'],i===1?C.tin:C.pap)))).join(''))},
// 3. ele rascunha, você envia
(t,s)=>{const L=s.d,ra=s.q('rascunha')-.45,en=s.q('envia')-.45,vo=s.q('você')-.15,q=lim((t-ra)/1.100);if(t>vo)ev(vo,'clique',.8);
  return rosa()+voo(t,[440,344,1.080],[en-.1,662,344,1.035,.6])(O.madeira(604)
   +em(90,160,peca(corta(440,430,6,2),C.pap,`<path d="M34 54H230" stroke="${C.azu}" stroke-width="20" stroke-linecap="round"/>`+lista(6,i=>{const k=lim(q*6-i);return k>0?`<path d="M34 ${118+i*48}h${n1([350,330,360,300,340,190][i]*k)}" stroke="${C.cin}" stroke-width="17" stroke-linecap="round"/>`:''})),-2)
   +(()=>{const i=Math.min(5,Math.floor(q*6)),k=q>=1?1:q*6-i;return em(124+[350,330,360,300,340,190][i]*k,272+i*48,O.lapis(C.tom),-52+Math.sin(t*30)*4)})()
   +poeTira(t,ra,L[0],76,310,62,-2,'cima',{cor:C.ceu})+poeTira(t,en,L[1],76,960,62,2,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x:680,y:330,w:400,h:150,t0:en+.05,de:'baixo',dur:.3,sd:5},()=>O.tecla('Enviar',380,C.fol,t>vo&&t<vo+.25,100))
   +(t>en+.2?em(anda(t,[[en+.2,1380],[vo,1000],[vo+.3,1000],[vo+.7,1060]]),anda(t,[[en+.2,470],[vo,352],[vo+.12,366],[vo+.5,350]]),O.dedo('#b87650',C.ver),4):'')
   +salta(t,vo+.08,.95,[780,250],[1420,-170],90,()=>aviao(C.pap),{gira:-24,fica:0}))},
// 4. quatro janelas em fila
(t,s)=>{const L=s.d,T=[s.q('chega')-.3,s.q('entram')-.3,s.q('sai')-.3,s.q('apresentação')-.1],cp=s.q('copiar')-.4,co=s.q('colar')-.2,ab=s.q('arquivos')-.35,X=i=>26+i*312,COR=[C.azu,C.fol,C.pet,C.tom],
   dentro=[()=>em(46,28,O.envelope(C.am,1.320)),()=>lista(3,i=>`<path d="M14 ${14+i*58}H276V${64+i*58}H14Z" fill="${i%2?C.pap:'#dfe9d3'}"/><path d="M30 ${40+i*58}h88" stroke="${C.tin}" stroke-opacity=".5" stroke-width="13" stroke-linecap="round"/>`+txt(['12,00','6,00','2,00'][i],262,52+i*58,38,{a:'end'})),()=>txt('Proposta',24,52,44)+lista(4,i=>`<path d="M26 ${84+i*28}h${[230,210,236,140][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`),()=>`<path d="M24 24H180" stroke="${C.pet}" stroke-width="20" stroke-linecap="round"/><path d="M36 168V120H86V168ZM108 168V92H158V168ZM180 168V56H230V168Z" fill="${C.am}"/><path d="M22 170H250" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`];
  return areia()+voo(t,[640,344,1.035],[T[0]-.1,210,330,1.560,.7],[T[1]-.1,X(1)+145,330,1.560,.7],[T[2]-.1,X(2)+145,330,1.560,.7],[T[3]-.1,X(3)+120,330,1.560,.7],[cp-.3,640,344,1.035,.8])(O.madeira(604)
   +[0,1,2,3].map(i=>`<path d="M${X(i)+8} 186h276v226h-276z" fill="none" stroke="#b39a63" stroke-width="7" stroke-dasharray="20 15"/>`+(t<T[i]+.3?txt(String(i+1),X(i)+146,346,130,{a:'middle',cor:'#b39a63'}):'')).join('')
   +[0,1,2].map(i=>t>T[i+1]+.2?seta(t,T[i+1]+.2,[X(i)+236,204],[X(i)+304,158],[X(i+1)+58,206],{cor:C.am,esp:15,ponta:30}):'').join('')
   +[0,1,2,3].map(i=>bota(t,{x:X(i),y:178,w:296,h:246,g:[-1,1,-1,1][i],t0:T[i],de:i?'esq':'perto',dur:.32,sd:i+4},()=>O.janela(290,240,{barra:COR[i],sd:70+i},t>T[i]+.3?em(145,96,em(-145,-96,dentro[i]()),0,Math.max(.1,volta(lim((t-T[i]-.3)/.25)))):''))+poeTira(t,T[i]+.25,L[i],46,X(i)+146,438,[-2,2,-2,2][i],'baixo',{cor:COR[i],tin:C.pap})).join('')
   +poeTira(t,cp,'copiar e colar',68,640,64,-2,'cima',{cor:C.cin})+risca(t,co,.3,[[330,130],[480,108],[640,124],[800,100],[956,112]],{cor:C.ver,esp:20,s:3})
   +[0,1,2,3].map(i=>t>ab+i*.08?em(X(i)+276,186,`<circle r="${n1(28*volta(lim((t-ab-i*.08)/.25)))}" fill="${C.fol}" stroke="${C.pap}" stroke-width="6"/><path d="M-12 0l9 10 16-20" stroke="${C.pap}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):'').join('')+poeTira(t,ab+.15,'arquivos abertos',60,700,524,1,'baixo',{cor:C.am}))},
// 5. a luminária e o farol
(t,s)=>{const L=s.d,on=s.q('onde')-.35,pn=s.q('painel')-.4,ab=s.q('aberto')-.5,cn=s.q('conector')-.45,pr=s.q('procura')-.9,tu=s.q('tudo')-.35,em2=s.q('empresa')-.45,ti=s.q('TI')-.45,li=s.q('liberar')-.2,a=anda(t,[[pr-1.500,-172],[pr,-172],[tu-.1,-118]])*Math.PI/180,F=[1150,520],luz=t>cn+.2&&t<em2,alvo=[6,1];
  return esc()+voo(t,[640,344,1.035],[pn-.1,420,344,1.090,.8],[cn-.1,640,344,1.035,.8])(
   lista(36,i=>{const c=i%9,l=i/9|0,x=20+c*138,y=52+l*132,ang=Math.atan2(y+55-F[1],x+62-F[0]),d=Math.abs(ang-a),ac=luz&&d<.16,ach=t>tu&&c===alvo[0]&&l===alvo[1];return`<path d="${corta(126,118,i%7+2,1.600,40)}" transform="translate(${x} ${y})" fill="${ach?C.am:ac?'#4f9199':'#2a5f68'}"/><path d="M${x+40} ${y+70}h46" stroke="${ach?C.tin:'#14343c'}" stroke-width="12" stroke-linecap="round"/><path d="M${x+28} ${y+24}h70v22h-70z" fill="${ach?C.pap:'#cfe2e8'}" opacity="${ach||ac?1:.45}"/>`})+O.madeira(604)
   +poeTira(t,on,'cadê o arquivo?',84,640,250,-3,'perto',{cor:C.ros,t1:pn-.05,para:'baixo'})
   // luminária sobre o que está aberto
   +(t>pn?`<path d="M300 262L120 606H640L430 262Z" fill="${C.am}" opacity="${n1(.34*lim((t-pn)/.3)*10)/10}"/>`:'')+bota(t,{x:250,y:170,w:230,h:110,t0:pn-.1,de:'cima',dur:.3,sd:4},()=>recorta(`<path d="M105-200H125V20H105Z" fill="${C.cin}"/><path d="M70 10H160L230 100H0Z" fill="${C.tom}"/>`))+bota(t,{x:210,y:396,w:330,h:200,t0:pn+.1,de:'baixo',dur:.3,sd:5},()=>O.janela(320,196,{barra:C.fol,sd:78},lista(3,i=>`<path d="M22 ${28+i*40}h${[260,220,240][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)))+poeTira(t,ab,L[0],62,390,62,-2,'esq',{cor:C.am})
   // farol que varre a parede toda
   +(luz?`<path d="M${F[0]} ${F[1]}L${n1(F[0]+1500*Math.cos(a-.13))} ${n1(F[1]+1500*Math.sin(a-.13))}L${n1(F[0]+1500*Math.cos(a+.13))} ${n1(F[1]+1500*Math.sin(a+.13))}Z" fill="#fff3b8" opacity=".38"/>`:'')
   +bota(t,{x:1080,y:446,w:150,h:170,t0:cn,de:'baixo',dur:.3,sd:6},()=>recorta(`<path d="M20 160L44 76H100L124 160Z" fill="${C.pap}"/><path d="M32 30H112V82H32Z" fill="${C.am}"/><path d="M24 34L72-4L120 34Z" fill="${C.tom}"/>`))
   +salta(t,tu+.1,.5,[20+alvo[0]*138,60+alvo[1]*132],[560,330],120,()=>O.arquivo('achei',62,270,5,C.pap),{gira:0})
   +poeTira(t,tu,L[1],100,1020,58,2,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x:1096,y:362,w:110,h:130,t0:em2,de:'cima',dur:.28,sd:5},()=>em(0,0,O.tranca(t>li+.1?1:0,C.am)))
   +bota(t,{x:850,y:316,w:210,h:300,t0:ti,de:'baixo',dur:.32,sd:7},()=>gente(t,oti,{olha:1,boca:t>li?0:2},.920))+(t>ti+.2?em(anda(t,[[ti+.2,900],[li,1046]]),anda(t,[[ti+.2,520],[li,452]]),O.chave(C.mos),-8):'')+poeTira(t,ti+.1,'a TI libera',58,760,536,-2,'baixo',{cor:C.pap}))},
// 6. fecho
fecho(verde,'teoria',['rascunho','arquivos'],[288,256,390],62,'pedido',(t,o)=>bota(t,{x:400,y:440,w:160,h:110,g:-4,t0:o,de:'baixo',dur:.28,sd:4},()=>O.envelope(C.am,1))+seta(t,o+.35,[568,500],[600,470],[634,500],{cor:C.tom,esp:14,ponta:28})+bota(t,{x:650,y:414,w:130,h:170,g:3,t0:o+.55,de:'baixo',dur:.28,sd:5},()=>O.folha(124,164,{tit:'Proposta',linhas:4,y0:70,passo:24,m:14})))];
CENAS['office-outlook-teoria'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo'};
capa('office-outlook-teoria',()=>areia()+O.madeira(604),['74 e-mails',130,100,32,C.tom,C.pap,-1.500],['em 3 grupos',116,310,186,C.am,C.tin,1.500],()=>lista(14,i=>em([20,120,220,320,60,160,260,110,210,0,90,190,290,380][i],[520,530,516,528,456,462,454,394,398,576,582,578,584,580][i],O.envelope(ENV[i%3],.960),((i*53)%19)-9))+em(890,326,quem(1,'teoria',1.060)));}
