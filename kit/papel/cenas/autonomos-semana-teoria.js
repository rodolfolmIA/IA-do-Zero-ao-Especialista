// A primeira peça da máquina nova: ensaio, hora quebrada, diário e dois números.
CENAS['autonomos-semana-teoria']=[
// 1. a primeira peça sai devagar
(t,s)=>{const[a,b,c,d]=s.d,al=s.q('almoçar')-.4,na=s.q('Não')-.15,pr=s.q('primeira')-.3,de=s.q('devagar')-.25,me=s.q('mede')-.35,q=suave(lim((doze(t)-pr)/2));
  return voo(t,[620,310,1.03],[al,760,316,1.080,.8],[pr,560,330,1.100,.9])(O.painel()+[['martelo',150,60],['esquadro',980,50],['rolo',1130,80]].map(([n,x,y],i)=>em(x,y,O.ferramenta(n,1.050),[-8,6,-6][i])).join('')+O.madeira(512)
   +bota(t,{x:120,y:196,w:420,h:330,t0:s.c+.05,de:'esq',dur:.46,sd:3},()=>O.serra(t>pr?t*360:0))
   +(t<pr?bota(t,{x:250,y:150,w:180,h:120,g:-6,t0:s.c+.3,de:'cima',dur:.34,t1:pr-.05,para:'cima',sd:4},()=>recorta(`<path d="M90 52C60 0 6 6 14 40Q22 66 90 56Q158 66 166 40C174 6 120 0 90 52Z" fill="${C.am}"/><circle cx="90" cy="52" r="17" fill="${C.tom}"/>`)):'')
   +(t>al&&t<pr+.2?bota(t,{x:760,y:270,w:300,h:220,t0:al,de:'dir',dur:.38,t1:pr-.05,para:'dir',sd:5},()=>em(150,120,O.prato(),0,1.250)):'')+(t>na&&t<pr+.2?xis(t,na,910,390,96,{esp:24,s:4}):'')
   +(t>pr?`<path d="${corta(700,34,9,1.400)}" transform="translate(500 470)" fill="${C.tin}"/>`+lista(7,i=>`<circle cx="${n1(540+i*104)}" cy="488" r="9" fill="${C.cin}"/>`)+em(mist(440,770,q),360,O.ferramenta('engrenagem',1.250)):'')
   +(t>me?bota(t,{x:752,y:226,w:200,h:240,t0:me,de:'cima',dur:.36,sd:6},()=>em(0,0,O.ferramenta('paquimetro',1.900),0))+certo(t,me+.45,1010,340,50,{esp:18,s:3}):''))
   +(t<pr?poeTira(t,s.c+.15,a,76,640,30,-2,'esq',{cor:C.tom,tin:C.pap}):poeTira(t,pr+.05,b,64,430,30,-2,'esq',{cor:C.pap,t1:me-.1,para:'cima'})+poeTira(t,de,c,72,900,56,3,'dir',{cor:C.am,t1:me-.1,para:'cima'})+(t>me?poeTira(t,me+.1,d,92,520,40,-3,'perto',{cor:C.am}):''))},
// 2. os três passos do ensaio
(t,s)=>{const[a,b,c,d]=s.d,h=[1,2,3].map(i=>s.f(i)-.12),k=h.filter(x=>t>=x).length-1,ap=h[0]+.75;
  return voo(t,[640,320,1],[h[0],470,330,1.060,.8],[h[1],640,330,1.060,.8],[h[2],800,330,1.060,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +[b,c,d].map((x,i)=>bota(t,{x:52+i*402,y:128,w:372,h:420,g:[-1.500,1,-1][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.4,z:k===i?1.020:1,sd:i+4},()=>peca(corta(372,412,i+30,2),C.pap,[
      ()=>em(100,40,O.vigia(t,{olha:t>ap?-1:0}),0,.82)+em(74,252,O.botao('Rodar',C.fol,t>ap&&t<ap+.35?1:0,C.pap,38))+em(236,262+(t>ap&&t<ap+.35?-16:14),O.dedo('#b87650',C.pet),-62,.58),
      ()=>em(28,44,O.planilha([140,164],[['P-281','sim'],['P-282','sim'],['P-283','não'],['P-284','sim']],{h:58,z:31,cab:0,pinta:(r,j)=>t>h[1]+.45+r*.24&&r===Math.floor((t-h[1]-.45)/.24)?C.am:0}))+[0,1,2,3].map(r=>certo(t,h[1]+.5+r*.24,296,80+r*58,19,{esp:9,s:r+2,mudo:r%2})).join(''),
      ()=>em(186,166,O.relogio(8.117,126))][i]()+`<path d="${corta(372,84,i+36,1.400)}" transform="translate(0 328)" fill="${C.tin}"/>`+em(0,328,quebra(x,330,`600 34px ${LEG}`).map((l,j,L)=>txt(l,186,(L.length>1?38:54)+j*34,34,{a:'middle',cor:C.am})).join('')),0))).join(''))
   +poeTira(t,s.c+.1,a,78,640,24,-1.500,'cima',{cor:C.tom,tin:C.pap})},
// 3. hora cheia e hora quebrada
(t,s)=>{const[a,b,c,d]=s.d,se=s.q('sete')-.35,ch=s.f(1)-.1,at=s.q('atrasar')-.4,q=suave(lim((doze(t)-se)/.6));
  return voo(t,[640,320,1],[ch,640,330,1.020,.7])(`${fundo(C.tom,pontos('#c23a22',-60,-60,24,30,20,7))}<path d="${corta(2600,3000,73,4,60)}" transform="translate(${n1(t<ch?2200:mist(2200,650,suave(lim((doze(t)-ch)/.4))))} -1000)" fill="${C.fol}"/>`
   +(t<ch+.2?bota(t,{x:430,y:150,w:420,h:420,t0:s.c+.05,de:'cima',dur:.42,t1:ch-.1,para:'cima',sd:3},()=>em(210,200,O.relogio(8+q*.117,190))):'')
   +(t<ch?poeTira(t,s.c+.3,a,96,250,250,-4,'esq',{cor:C.pap,t1:ch-.1,para:'esq'})+(t>se+.4?xis(t,s.q('não')-.05,250,300,84,{esp:22,s:4,cor:C.tin}):'')+poeTira(t,se,b,104,1030,250,4,'dir',{cor:C.am,t1:ch-.1,para:'dir'}):'')
   +(t>ch?recorta(`<path d="M452 150H610V560H452Z" fill="${C.mad}"/><path d="M470 168H592V560H470Z" fill="${C.tin}"/>`)+recorta(`<path d="M1010 150H1168V560H1010Z" fill="${C.mad}"/><path d="M1028 168H1150V560H1028Z" fill="${C.am}"/>`)
     +lista(9,i=>{const x=40+(i%5)*82+(Math.floor(i/5)*40),y=i<5?410:300,z=Math.sin(doze(t)*9+i*1.700)*5;return bota(t,{x:x+z,y,w:120,h:130,g:z,t0:ch+.12+i*.06,de:'esq',dur:.3,sd:i+4,mudo:i%3},()=>em(0,0,O.vigia(t+i,{olha:1,cor:[C.pet,C.azu,C.mad,C.ver,C.tin][i%5],alerta:t>at}),0,.58))})
     +em(mist(700,1050,suave(lim((doze(t)-ch-.5)/1.200))),404-Math.abs(Math.sin(lim((t-ch-.5)/1.200)*9.420))*22,O.vigia(t,{olha:1}),0,.72):''))
   +(t>ch?poeTira(t,ch+.1,`${a}: ${c}`,46,300,60,-2,'esq',{cor:C.pap})+poeTira(t,ch+.3,`${b}: ${d}`,46,960,60,2,'dir',{cor:C.am}):'')},
// 4. o diário e o silêncio
(t,s)=>{const[a,b,c,d,e]=s.d,on=s.q('Ontem')-.15,ho=s.q('hoje')-.15,al=s.q('Alguma')-.1,co=s.f(2)-.1,si=s.q('silêncio')-.3;
  return voo(t,[640,320,1],[on,560,330,1.080,.8],[co,700,330,1.020,.9],[si,830,330,1.100,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +(t<co+.3?bota(t,{x:150,y:110,w:330,h:430,g:-3,t0:s.c+.05,de:'esq',dur:.42,t1:co-.02,para:'esq',sd:3},()=>em(0,0,O.diario(a,t>on?[[b,C.tin],...(t>ho?[[c,C.ver]]:[])]:[],{z:46,w:340,h:420}))):'')
   +(t>on&&t<co+.2?lista(9,i=>t>on+.2+i*.06?bota(t,{x:590+i*62,y:176,w:54,h:90,t0:on+.2+i*.06,de:'cima',dur:.24,t1:co-.02,para:'cima',sd:i+4,mudo:i%3},()=>`<path d="${corta(50,86,i+4,1.400)}" fill="${C.am}"/>`):'')+(t>ho?lista(2,i=>bota(t,{x:590+i*62,y:340,w:54,h:90,t0:ho+.2+i*.12,de:'cima',dur:.24,t1:co-.02,para:'cima',sd:i+9},()=>`<path d="${corta(50,86,i+9,1.400)}" fill="${C.tom}"/>`))+risca(t,al,.6,laco(652,386,100,70,5,1.200),{cor:C.pap,esp:10,s:5,t1:co-.02}):''):'')
   +(t>al&&t<co+.2?poeTira(t,al+.2,d,64,940,352,3,'dir',{cor:C.ver,tin:C.pap,t1:co-.02,para:'dir'}):'')
   +(t>co?lista(3,i=>bota(t,{x:300+i*250,y:200+(i%2)*22,w:220,h:220,g:[-3,2,-2][i],t0:co+.1+i*.14,de:'baixo',dur:.36,sd:i+5},()=>em(0,0,O.folha(214,210,{linhas:3,y0:92,tit:['P-283','P-286','P-289'][i],sd:i+3}))+(i===2&&t>si?`<path d="${corta(150,56,6,1.400)}" transform="translate(32 120)" fill="${C.ros}"/>`+mao('sem data',107,160,40,C.ver):'')))+em(mist(330,860,suave(lim((doze(t)-co-.7)/2))),mist(330,300,lim((t-co)/2)),O.lupa(84,`<circle r="84" fill="#fff" opacity=".18"/>`)):''))
   +(t>co?poeTira(t,co+.15,e,60,640,40,-1.500,'esq',{cor:C.am}):'')},
// 5. dois números
(t,s)=>{const[a,b,c,d]=s.d,av=s.f(1)-.1,ca=s.f(2)-.1,es=s.f(3)-.1;
  return voo(t,[640,320,1],[av,440,330,1.040,.8],[ca,840,330,1.040,.8],[es,960,340,1.140,.9])(`${fundo(C.am,pontos('#e8ab00',-60,-60,24,30,20,7))}<path d="${corta(2600,3000,76,4,60)}" transform="translate(640 -1000)" fill="${C.noi}"/>`
   +(t>av?lista(6,i=>bota(t,{x:90+(i%3)*170,y:236+Math.floor(i/3)*156,w:140,h:130,g:(i*17)%9-4,t0:av+.1+i*.08,de:'cima',dur:.3,sd:i+4,mudo:i%2},()=>em(0,0,O.ferramenta('campainha',1.150)))+(i===4?xis(t,av+.9+i*.08,176+(i%3)*170,330+Math.floor(i/3)*156,32,{esp:13,s:i+2}):certo(t,av+.9+i*.08,176+(i%3)*170,330+Math.floor(i/3)*156,28,{esp:13,s:i+2,mudo:i%2}))):'')
   +(t>ca?lista(6,i=>{const u=i===5;return bota(t,{x:724+(i%3)*172,y:236+Math.floor(i/3)*156,w:150,h:130,g:(i*13)%8-4,t0:ca+.1+i*.08,de:'cima',dur:.3,sd:i+10,mudo:i%2},()=>em(0,0,recorta(`<path d="M0 26H140V124H0Z" fill="${u?'#33505a':C.mad}"/><path d="M0 26L24 0H116L140 26Z" fill="${u?'#3d5f6a':C.mae}"/><path d="M58 26h24v30H58z" fill="${u?'#466b77':C.am}"/>`)))+(u?(t>es?risca(t,es+.2,.6,laco(1140,456,100,82,5,1.200),{cor:C.am,esp:12,s:5}):''):certo(t,ca+.9+i*.08,810+(i%3)*172,330+Math.floor(i/3)*156,28,{esp:13,s:i+4,mudo:i%2}))}):''))
   +(t<av?poeTira(t,s.c+.1,a,96,640,240,-2,'perto',{cor:C.tom,tin:C.pap,t1:av-.06,para:'cima'}):quebra(b,50,430).map((l,i)=>poeTira(t,av+.05+i*.1,l,50,310,30+i*68,[-2,1][i%2],'esq',{cor:C.pap})).join('')+(t>ca?quebra(c,50,520).map((l,i)=>poeTira(t,ca+.05+i*.1,l,50,970,30+i*68,[2,-1][i%2],'dir',{cor:C.ceu})).join(''):''))+(t>es+.3?poeTira(t,es+.4,d,56,900,532,-2,'baixo',{cor:C.ver,tin:C.pap}):'')},
// 6. sobe um, desce um
(t,s)=>{const[a,b,c,d]=s.d,so=s.q('sobe')-.25,er=s.f(1)-.1,de=s.q('desce')-.25,re=s.q('recomeça')-.3,n=t<re?Math.floor(lim((doze(t)-s.c-.2)/(so-s.c-.2))*10):0,P=[[388,299],[673,204]];
  let v=P[0];if(t>=so){const q=suave(lim((doze(t)-so)/.45));v=[mist(P[0][0],P[1][0],q),mist(P[0][1],P[1][1],q)-Math.sin(q*3.14)*80]}if(t>=de){const q=suave(lim((doze(t)-de)/.45));v=[mist(P[1][0],P[0][0],q),mist(P[1][1],P[0][1],q)-Math.sin(q*3.14)*50]}
  return voo(t,[640,320,1],[so,700,330,1.060,.7],[er,700,330,1.060,.7],[re,560,350,1.060,.8])(fundo(C.ceu,pontos('#fff',-60,-60,40,28,20,7)+`<path d="${corta(3000,600,73,3)}" transform="translate(-900 566)" fill="#7fb0b9"/>`)
   +em(230,222,O.degraus([t<so||t>de?0:1],[1,1,1]),0,.95)+em(v[0]-90,v[1]-34,O.vigia(t,{alerta:t>er&&t<de}),t>=de&&t<de+.45?-14:0,.74)
   +lista(10,i=>em(330+i*66,566,`<circle r="24" fill="${i<n?C.am:'#5f929c'}"/>`+(i<n?`<path d="M-11 1l7 9 15-19" stroke="${C.tin}" stroke-width="7" fill="none" stroke-linecap="round"/>`:'')))
   +(t>er&&t<re?xis(t,er+.1,657,250,64,{esp:22,s:4}):''))
   +(t<er?poeTira(t,s.c+.1,a,62,330,40,-2,'esq',{cor:C.pap,t1:er-.05,para:'cima'})+(t>so?poeTira(t,so+.1,b,84,820,40,3,'perto',{cor:C.fol,tin:C.pap,t1:er-.05,para:'cima'}):''):poeTira(t,er,c,62,330,40,-2,'esq',{cor:C.ver,tin:C.pap})+(t>de?poeTira(t,de+.1,d,84,820,40,3,'perto',{cor:C.tin,tin:C.pap}):''))},
// 7. solte a mão
(t,s)=>{const[a,b,c,d]=s.d,h=[s.q('Ensaie'),s.q('leia'),s.q('conte')].map(x=>x-.15),so=s.f(1)-.05,la=s.q('solte')-.1,q=suave(lim((doze(t)-la)/1.100));
  return voo(t,[640,320,1.02],[so,620,340,1.040,.9])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 536)" fill="${C.pap}"/>`)
   +em(mist(400,880,q),330-Math.abs(Math.sin(q*12.500))*20,O.vigia(t,{olha:t>la?1:0}),q>0&&q<1?Math.sin(doze(t)*18)*5:0,.94)
   +bota(t,{x:240,y:120,w:300,h:260,t0:s.c+.05,de:'cima',dur:.4,t1:la+.05,para:'cima',sd:3},()=>em(170,120,O.pinca(),0,1.100)))
   +(t<so+.1?[a,b,c].map((x,i)=>t>h[i]?poeTira(t,h[i],x,62,[860,900,850][i],70+i*112,[-2,2,-1.500][i],'dir',{cor:[C.pap,C.am,C.ros][i],t1:so-.02,para:'dir'})+certo(t,h[i]+.25,[610,600,650][i],104+i*112,34,{esp:14,s:i+3,mudo:i>0,t1:so}):'').join(''):'')+(t>la?poeTira(t,la+.05,d,100,640,60,-3,'perto',{cor:C.am}):'')}];
CENAS['autonomos-semana-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['autonomos-semana-teoria'].capa={cena:0,t:s=>s.q('mede')+.35};
