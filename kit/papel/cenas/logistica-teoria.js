// O bastão cai na troca. O pedido também: por isso, uma lista só, prazo em dia útil e prova.
{const RA={pele:'#8a5535',cabelo:'#1d120c',roupa:C.am,calca:C.tin},RB={pele:'#e6b08a',cabelo:'#6b3f22',roupa:C.tom,calca:C.azu};
// pista de corrida que passa. o = quanto já correu
const raia=o=>O.morros(388,C.fol,5)+lista(18,i=>{const x=-500+i*130-(o*.35)%130;return`<path d="M${n1(x)} 250L${n1(x+66)} 250L${n1(x+33)} 300Z" fill="${[C.tom,C.am,C.pap][(i+Math.floor(o*.35/130))%3]}"/>`})+`<path d="M-700 250H2200" stroke="${C.tin}" stroke-width="4"/>`+`<path d="${corta(3400,700,81,3,60)}" transform="translate(-1000 420)" fill="#b5482c"/>`+[470,540,622].map((y,k)=>lista(16,i=>`<path d="M${n1(-600+i*190-(o%190))} ${y}h${110+k*10}v${7+k*2}h-${110+k*10}z" fill="${C.pap}" opacity=".85"/>`)).join('');
CENAS['logistica-teoria']=[
// 1. o bastão cai na troca
(t,s)=>{const[a,b,c]=s.d,co=s.f(1)-.1,tr=s.f(2)-.15,ca=s.q('cai',1)-.12,f=doze(t)*9.500,o=doze(t)*330,foi=Math.max(0,doze(t)-ca-.45),xb=mist(1560,800,suave(lim((doze(t)-tr+1.200)/1.200)))+foi*430,xa=440-Math.min(110,foi*150);
  return voo(t,[560,330,1.080],[co,500,350,1.150,.9],[tr-.4,660,340,1.040,.9],[ca,690,390,1.120,.6])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,14,20,7))+raia(o)
   +em(xb,400,O.corre(f+1.200,RB,t<ca+.5?'tras':''))+em(xa,400,O.corre(foi>0?f*.6:f,RA,t<ca+.8?'frente':'',t<ca?O.bastao(C.ceu):''))
   +(t>=ca?salta(t,ca,.5,[590,300],[668,566],70,O.bastao(C.ceu),{gira:390,som:'clique'}):''))
   +(t<co?poeTira(t,s.c+.1,a,66,640,34,-2,'cima',{cor:C.pap,t1:co-.05,para:'cima'}):t<tr?poeTira(t,co+.1,b,70,640,34,2,'dir',{cor:C.tin,tin:C.pap,t1:tr-.05,para:'cima'}):poeTira(t,s.q('troca')-.2,c,120,640,34,-3,'perto',{cor:C.tom,tin:C.pap}))},
// 2. quatro paradas, e o mesmo pedido escrito de três jeitos
(t,s)=>{const[N,J,a]=s.d,h=[s.f(0),s.f(1),s.f(2)].map(x=>x+.3),no=s.f(3)-.1,X=i=>34+i*306,k=h.filter(x=>t>=x+.55).length,j=h.findIndex(x=>t>=x&&t<x+.55),cx=O.caixa('',C.mad),
   ic=[()=>em(85,16,O.celular(em(34,52,certo(1e9,0,34,34,26,{esp:14,mudo:1}))+`<path d="M24 120h100M24 150h70" stroke="${C.cin}" stroke-width="10"/>`,170,250,C.pap,61),0,.62),()=>em(20,84,O.caixa(),0,.62)+em(134,84,O.caixa('','#8a5535'),0,.62)+em(77,14,O.caixa('','#b87a48'),0,.62),()=>em(18,38,O.caminhao(t*60),0,.37),()=>em(80,30,O.ferramenta('porta',1.100))];
  return voo(t,[500,320,1.060],[h[1]-.1,640,320,1.060,.8],[h[2]-.1,780,320,1.060,.8],[no,640,322,1,.8])(O.painel()
   +N.map((n,i)=>bota(t,{x:X(i),y:158,w:274,h:252,g:[-1.500,1,-1,1.500][i],t0:s.c+.05+i*.12,de:'cima',dur:.36,sd:i+3,mudo:i%2},()=>peca(corta(274,248,i+11,2),[C.am,C.mar,C.ceu,C.ros][i],ic[i]()+txt(n,137,222,38,{a:'middle'})))).join('')
   +(j>=0?salta(t,h[j],.55,[X(j)+92,82],[X(j+1)+92,82],56,em(0,0,cx,0,.6),{fica:0}):t>s.c+.5?em(X(k)+92,82,cx,0,.6):'')
   +J.map((x,i)=>t>no+i*.2?bota(t,{x:X(i)+176,y:432+(i%2)*12,w:230,h:130,g:[-4,3,-3][i],t0:no+.15+i*.28,de:'baixo',dur:.34,sd:i+8},()=>O.bilhete(x,i===1?250:226,i===1?136:112,[C.am,C.pap,C.ros][i],{z:[52,40,48][i],sd:i+5})):'').join(''))
   +(t>s.q('jeito')-.6?poeTira(t,s.q('jeito')-.5,a,54,470,14,-1.500,'esq',{cor:C.tom,tin:C.pap}):'')},
// 3. a lista nasce coluna por coluna
(t,s)=>{const[a,H,L]=s.d,W=[156,330,170,220,206],X=W.map((_,i)=>W.slice(0,i).reduce((p,q)=>p+q,0)),h=[s.c+.25,s.q('comprou')-.3,s.q('saiu')-.3,s.q('prometida')-.3,s.q('chegou')-.3],at=h[4]+.75;
  return voo(t,[480,330,1.140],[h[1],560,330,1.080,.7],[h[3],660,330,1.040,.8],[at,740,360,1.120,.8])(O.quadriculado()
   +H.map((n,j)=>t>h[j]-.02?bota(t,{x:100+X[j],y:150,w:W[j],h:390,t0:h[j],de:j%2?'baixo':'cima',dur:.36,sd:j+3},()=>peca(corta(W[j]-5,384,j+21,1.500),C.pap,`<path d="M0 0H${W[j]-5}V84H0Z" fill="${[C.pet,C.tom,C.pet,C.tom,C.pet][j]}"/>`+txt(n,(W[j]-5)/2,56,40,{a:'middle',cor:C.pap})+L.map((r,i)=>(i===2&&t>at+.2&&j>2?`<path d="${corta(W[j]-21,76,j+4,1.400)}" transform="translate(8 298)" fill="${C.ros}"/>`:'')+`<path d="M0 ${184+i*100}H${W[j]-5}" stroke="${C.cin}" stroke-width="3"/>`+txt(r[j],(W[j]-5)/2,148+i*100,j===1?34:38,{a:'middle',f:'l'})).join(''),0)):'').join('')
   +(t>at?risca(t,at+.25,.6,laco(1080,484,104,46,4,1.200),{cor:C.ver,esp:11,s:3}):''))
   +poeTira(t,s.q('linha')-.3,a,60,440,22,-1.500,'esq',{cor:C.am})},
// 4. quatro dias úteis
(t,s)=>{const[a,D,sa,ch]=s.d,te=s.q('terça')-.25,h=[1e9,s.q('Quarta')-.15,s.q('quinta')-.15,s.q('sexta')-.15,s.q('Sábado')-.2,s.q('domingo')-.2,s.q('segunda')-.3],X=i=>58+i*168,ps=[[te-1,-300],[te,X(0)-46],[h[1],X(1)-46],[h[2],X(2)-46],[h[3],X(3)-46],[h[6],X(6)-46]];
  let x=-300;for(const[t0,v]of ps)x=mist(x,v,suave(lim((doze(t)-t0)/.45)));
  return voo(t,[640,320,1.02],[te,520,330,1.060,.8],[h[2],600,330,1.050,.8],[h[4],740,330,1.050,.8],[h[6],700,325,1.020,.7])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +D.map(([d,n],i)=>{const f=i===4||i===5,on=t>h[i];return bota(t,{x:X(i),y:158,w:156,h:196,g:[-1,1,-1,1,-1,1,-1][i],t0:s.c+.1+i*.08,de:'cima',dur:.34,sd:i+3,mudo:i%2},()=>peca(corta(152,192,i+31,1.600),f&&on?'#cfc9bb':C.pap,`<path d="${corta(152,58,i+41,1.200)}" fill="${f&&on?'#8d8a82':i===0&&t>te?C.pet:on?i===6?C.tom:C.fol:C.tin}"/>`+txt(d,76,43,40,{a:'middle',cor:C.pap})+txt(n,76,150,84,{a:'middle',cor:f&&on?'#8d8a82':C.tin})))+(f&&on?xis(t,h[i]+.1,X(i)+76,274,52,{esp:15,s:i}):'')+(on&&!f&&i?recorta(`<circle cx="${X(i)+76}" cy="392" r="31" fill="${i===6?C.tom:C.fol}"/>`)+txt([0,1,2,3,0,0,4][i],X(i)+76,408,44,{a:'middle',cor:C.pap}):'')}).join('')
   +O.pista(556,2600,x*.9,-700)+em(x,440,O.caminhao(x*1.300),0,.42))
   +(t>te?bota(t,{x:78,y:352,w:130,h:60,t0:te,de:'perto',dur:.26,sd:3},()=>''):'')
   +(t>s.q('quatro')-.3?poeTira(t,s.q('quatro')-.25,a,66,640,20,-1.500,'perto',{cor:C.tin,tin:C.pap}):'')},
// 5. entregue pede prova
(t,s)=>{const[a,b,c,d,e]=s.d,en=s.q('entregue')-.3,pr=s.q('prova')-.25,da=s.q('data')-.2,co=s.q('comprovante')-.25,ab=s.q('aberto')-.35,vazio=(x,tit,t0,i)=>bota(t,{x,y:186,w:270,h:320,g:[-2,2][i],t0:pr+.3+i*.16,de:'dir',dur:.36,sd:i+5},()=>`<path d="${corta(262,312,i+14,1.500)}" fill="${C.pap}" opacity=".12"/><path d="${corta(262,312,i+14,1.500)}" fill="none" stroke="${C.pap}" stroke-width="6" stroke-dasharray="20 14"/>`+txt(tit,131,276,38,{a:'middle',cor:C.pap})+txt('?',131,178,150,{a:'middle',cor:t>t0?C.tom:C.am}))+(t>t0?xis(t,t0+.05,x+131,314,70,{esp:20,s:i+3}):'');
  return voo(t,[420,340,1.120],[pr,640,320,1.020,.8],[ab,610,340,1.030,.8])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))+O.madeira(524)
   +bota(t,{x:120,y:232,w:330,h:300,t0:s.c+.05,de:'baixo',dur:.4,sd:4},()=>em(0,10,O.caixa(),0,2.200))+O.madeira(536)
   +(t>en&&t<ab+.04?bota(t,{x:136,y:340,w:300,h:120,g:-5,t0:en,de:'perto',dur:.26,sd:6},()=>peca(corta(300,116,9,1.800),C.pap,txt(a,150,78,62,{a:'middle',cor:C.fol}))):'')
   +(t>ab?bota(t,{x:126,y:332,w:320,h:130,g:4,t0:ab,de:'perto',dur:.26,sd:7},()=>peca(corta(320,126,10,1.800),C.tom,txt(e,160,84,66,{a:'middle',cor:C.pap}))):'')
   +(t>pr?vazio(610,c,da,0)+vazio(914,d,co,1):''))
   +(t>pr?poeTira(t,pr,b,74,850,34,-2,'perto',{cor:C.am}):'')},
// 6. o dedo que escorregou
(t,s)=>{const[a,L,b,c]=s.d,ca=s.q('caça')-.25,fr=s.f(1)-.15,tr=s.q('trinta')-.2,de=s.q('dedo')-.4,es=s.q('escorregou')-.3,q=suave(lim((doze(t)-fr)/.5)),num=(v,x,y)=>txt(v,x,y,104,{cor:C.tin});
  return voo(t,[640,320,1.02],[ca,600,330,1.040,.8],[tr,660,350,1.080,.8],[de,740,360,1.100,.7])(fundo('#7f9a74',pontos('#8fab84',-60,-60,44,32,21,8))
   +(t<ca+.3?bota(t,{x:380,y:150,w:520,h:390,t0:s.c+.05,de:'baixo',dur:.38,t1:ca-.05,para:'esq',sd:3},()=>peca(corta(520,380,8,2),C.pap,[120,190,150,250].map((h,i)=>`<path d="${corta(80,Math.round(h*lim((t-s.c-.3-i*.1)/.3)+4),i+3,1)}" transform="translate(${50+i*110} ${330-h*lim((t-s.c-.3-i*.1)/.3)})" fill="${[C.pet,C.am,C.tom,C.fol][i]}"/>`).join('')+`<path d="M34 334H490" stroke="${C.tin}" stroke-width="6"/>`)):'')
   +(t>ca?L.map(([n,v],i)=>bota(t,{x:130,y:170+i*190,w:640,h:164,g:[-.8,.8][i],t0:ca+.15+i*.16,de:'esq',dur:.36,sd:i+5},()=>peca(corta(640,158,i+12,2),C.pap,txt(n,36,98,62)+(i&&t>=es?num('60',350,116):num(v,350,116))))).join(''):'')
   +(t>=es?salta(t,es,.6,[600,476],[930,560],130,num('0',-34,40),{gira:250,som:'clique'}):'')
   +(t>de?em(mist(1300,t>es?708:672,suave(lim((doze(t)-de)/.35)))-(t>es&&t<es+.2?22:0),396+(t>es&&t<es+.2?14:0),O.dedo('#c98a5e',C.tom),-4,1):'')
   +(t>fr&&t<de?em(mist(1100,560,q),mist(120,440,q),O.lupa(112,`<circle r="112" fill="#fff" opacity=".2"/>`)):''))
   +(t>ca?poeTira(t,ca+.05,a,60,470,24,-1.500,'esq',{cor:C.tin,tin:C.pap}):'')+(t>tr?poeTira(t,tr,b,130,1010,150,4,'perto',{cor:C.tom,tin:C.pap,t1:es+.1,para:'cima'}):'')+(t>es+.5?poeTira(t,es+.55,'R$ '+c,96,1030,170,-3,'perto',{cor:C.am}):'')},
// 7. a troca que deu certo
(t,s)=>{const[a,b,c,d]=s.d,h=[s.q('Uma'),s.q('Prazo'),s.q('prova')].map(x=>x-.2),ne=s.f(1)-.15,ju=s.q('três')-.3,f=doze(t)*9.500,o=doze(t)*330,pe=s.q('prova')-.05,xa=430-Math.max(0,doze(t)-pe-.3)*220,xb=mist(1500,800,suave(lim((doze(t)-s.c-.3)/1.300)))+Math.max(0,doze(t)-pe-.5)*300,q=suave(lim((doze(t)-ju-.35)/.5));
  return(t<ne+.3?voo(t,[660,330,1.060],[pe,720,340,1.120,.6])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,14,20,7))+raia(o)+em(xb,400,O.corre(f+1.200,RB,t<pe+.5?'tras':'',''))+em(xa,400,O.corre(f,RA,t<pe+.4?'frente':'',t<pe?O.bastao(C.ceu):''))+(t>=pe?em(xb-(t<pe+.5?92:-30),t<pe+.5?314:330,O.bastao(C.ceu),-6):''))
     +[a,b,c].map((x,i)=>poeTira(t,h[i],x,45,[276,742,1108][i],[34,26,36][i],[-1.500,1,-1.500][i],['esq','cima','dir'][i],{cor:[C.am,C.tin,C.tom][i],tin:[C.tin,C.pap,C.pap][i],t1:ne-.05,para:'cima'})).join(''):'')
   +(t>=ne?bota(t,{x:-60,y:-60,w:1400,h:840,t0:ne,de:'baixo',dur:.34,sd:9},()=>fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8)))+[0,1,2].map(i=>bota(t,{x:mist([110,330,550][i],330,q),y:mist([190,170,196][i],180,q),w:210,h:270,g:mist([-5,2,5][i],0,q),t0:ne+.15+i*.1,de:'esq',dur:.36,sd:i+3},()=>O.folha(206,262,{linhas:7,y0:52,sd:i+6,cor:[C.pap,C.mar,C.ros][i]}))).join('')
     +bota(t,{x:860,y:170,w:280,h:280,g:2,t0:ne+.2,de:'dir',dur:.4,sd:7},()=>em(140,140,retrato('exemplo',0,pisca(t)),0,2))+(t>ju?poeTira(t,ju+.6,d,84,434,418,-3,'perto',{cor:C.am}):''):'')}];
CENAS['logistica-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'baixo',5:'esq',6:'dir'};
CENAS['logistica-teoria'].capa={cena:0,t:s=>s.q('cai',1)+.12,x:()=>{const r=tira('Cai na troca',110,C.tom,C.pap,9);return em(640-r.w/2,556,r.s,-2)}};}
