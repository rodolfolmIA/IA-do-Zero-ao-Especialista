// A planilha sem rosto: os rostos viram máscaras, as colunas perigosas somem, e a causa dos atrasos aparece do mesmo jeito.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const PE=[{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#8a5638',cabelo:'#1b120d',tipo:'black',roupa:C.am},{pele:'#c98f63',cabelo:'#2b1c14',tipo:'topete',roupa:C.ceu}],NO=['Ana','Bia','Davi'],LU=['Centro','Vila Nova','Jardim'],RE=GIRASSOL.renata,
 // gente sem rosto, de papel cinza
 vulto=(cor='#a9a294',z=1)=>e2(recorta(`<path d="M4 304Q8 222 82 204L158 204Q232 222 236 304Z" fill="${cor}"/><path d="M98 180H142V216H98Z" fill="${cor}"/><ellipse cx="120" cy="116" rx="72" ry="80" fill="${cor}"/>`)+`<path d="M92 100q28-14 56 0M100 142h40" stroke="${C.pap}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".5"/>`,z),
 caixa=()=>peca(corta(92,33,5,1),C.mad,`<path d="M38 0H54V33H38Z" fill="${C.am}"/>`),
 crono=(m,r=64)=>{const a=m/60*6.2832,x=Math.sin(a)*(r-16),y=-Math.cos(a)*(r-16);return recorta(`<path d="M${n1(-r*.2)} ${n1(-r*1.300)}H${n1(r*.2)}V${-r+6}H${n1(-r*.2)}Z" fill="${C.cin}"/><circle r="${r}" fill="${C.tom}"/>`)+`<circle r="${n1(r*.84)}" fill="${C.pap}"/>`+(m>.3?`<path d="M0 0V${-(r-16)}A${r-16} ${r-16} 0 0 1 ${n1(x)} ${n1(y)}Z" fill="${C.am}"/>`:'')+txt(String(Math.floor(m)),0,r*.3,r*.84,{a:'middle'})},
 // a planilha. c, a, b vão de 0 a 1: rosto vira código, colunas apagadas, endereço vira bairro
 CX=[30,370,640,880],tabela=(t,c=0,a1=0,a2=0,b=0)=>peca(corta(1180,478,7,2),C.pap,`<path d="M0 0H1180V76H0Z" fill="${C.fol}"/>`+['nome','CPF','telefone','endereço'].map((x,i)=>txt(i===3&&b>=1?'bairro':x,CX[i],54,50,{cor:C.pap})).join('')
   +lista(3,i=>{const y=76+i*134,k=lim(c*3-i);return`<path d="M0 ${y}H1180V${y+134}H0Z" fill="${i%2?C.pap:'#e5ecdb'}"/>`+em(18,y+6,k<.5?gente(t,PE[i],{boca:c>0?4:0},.400):vulto('#a9a294',.400),0,k>0&&k<1?Math.max(.06,Math.abs(1-2*k)):1,1)+(k<.5?txt(NO[i],136,y+84,52):txt('Cliente '+(i+1),128,y+84,52,{cor:C.ver}))
     +(a1*3<i+1?txt('000.000…',CX[1],y+82,46,{f:'l'}):`<path d="M${CX[1]} ${y+40}h200v54h-200z" fill="none" stroke="${C.cin}" stroke-width="4" stroke-dasharray="12 9"/>`)+(a2*3<i+1?txt('(00) 0…',CX[2],y+82,46,{f:'l'}):`<path d="M${CX[2]} ${y+40}h180v54h-180z" fill="none" stroke="${C.cin}" stroke-width="4" stroke-dasharray="12 9"/>`)
     +(b>=1?txt(LU[i],CX[3],y+84,52):txt('Rua '+(i+1)+', '+(i*7+12),CX[3],y+58,44,{f:'l'})+txt(LU[i],CX[3],y+108,44,{f:'l'}))})),
 tesoura=a=>[-1,1].map(d=>`<g transform="rotate(${n1(d*a)})">`+recorta(`<path d="M0 ${d*3}L150 ${d*-5}L140 ${d*10}L0 ${d*14}Z" fill="#b9c3c8"/>`)+`<ellipse cx="-44" cy="${d*-20}" rx="40" ry="25" fill="none" stroke="${C.tom}" stroke-width="15" transform="rotate(${d*16} -44 ${d*-20})"/></g>`).join('')+`<circle r="8" fill="${C.tin}"/>`;
CENAS['seguranca-diaria-exemplo']=[
// 1. catorze atrasos, e um monte de CPF
(t,s)=>{const L=s.d,X=1300,at=s.q('atrasaram')-.5,re=s.q('Renata')-.45,pq=s.q('quê')-.55,so=s.q('Só')-.3,cp=s.q('CPF')-.4,ag=s.q('agora')-.45;
  return areia()+voo(t,[440,344,1.120],[re-.1,640,344,1.035,.7],[so,X+640,344,1.035,.9],[cp-.1,X+610,330,1.120,.8])(O.madeira(604)+em(1500,0,O.madeira(604))
   +lista(14,i=>bota(t,{x:52+(i%7)*104,y:506-Math.floor(i/7)*96,w:100,h:90,g:((i*37)%7)-3,t0:s.c-.1+i*.1,de:'cima',dur:.2,sd:i%6,mudo:i%3},()=>e2(O.caixa('',C.mad,20,C.mae),.640)+(t>at+i*.04?em(70,60,O.relogio(3+i,21)):'')))
   +poeTira(t,at,L[0],100,410,110,-2,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x:860,y:300,w:290,h:310,t0:re,de:'dir',dur:.32,sd:5},()=>gente(t,RE,{olha:-1,boca:t>pq?2:3},1.060))+(t>pq?em(820,130,O.balao('por quê?',300,66,C.pap,C.tin,'dir',4),0,Math.max(.1,volta(lim((t-pq)/.25)))):'')
   +em(X+78,150,e2(tabela(t)+(t>cp?`<path d="M354 84h232v388h-232z" fill="${C.ver}" fill-opacity="${n1(.12+.1*Math.abs(Math.sin(t*4)))}" stroke="${C.ver}" stroke-width="9" stroke-dasharray="20 12"/>`:''),.950))+poeTira(t,cp,L[1],60,X+560,62,-1.500,'cima',{cor:C.ver,tin:C.pap}))},
// 2. só o nome das colunas
(t,s)=>{const L=s.d,na=s.q('não')-.35,pl=s.q('planilha')-.2,nm=s.q('Manda')-.1,cl=s.q('colunas')-.35,pe=s.q('pergunta')-.4,ra=s.q('resposta')-.45,fi=s.q('fica')-.4,sa=s.q('sai')-.4,N=[['nome',0],['CPF',0],['telefone',0],['endereço',1],['data',1],['transportadora',1]],ct=lim((t-nm)/.9),
   P0=i=>[[640,140],[800,140],[936,140],[640,228],[900,228],[640,316]][i],F=[[706,478],[706,410],[706,342]],S=[[1010,478],[1010,410],[1010,342]],W=[140,120,196,212,126,312];
  return rosa()+voo(t,[360,344,1.160],[cl-.1,640,344,1.035,.8])(O.madeira(604)
   +em(56,184,peca(corta(520,404,6,2),C.pap,lista(3,i=>`<path d="M0 ${i*134}H520V${i*134+134}H0Z" fill="${i%2?C.pap:'#e5ecdb'}"/>`+em(24,i*134+8,gente(t,PE[i],{},.390))+`<path d="M150 ${i*134+52}h130M310 ${i*134+52}h170M150 ${i*134+90}h90M310 ${i*134+90}h110" stroke="${C.cin}" stroke-width="16" stroke-linecap="round"/>`)+(t>cl?`<path d="M0 0H520V404H0Z" fill="${C.pet}" opacity=".45"/>`:'')))
   +em(56+mist(0,0,ct),anda(t,[[nm,110],[nm+.9,110],[nm+1.100,86]]),peca(corta(520,78,4,1.600),C.fol,['nome','CPF','…','data'].map((x,i)=>txt(x,[26,190,310,390][i],54,46,{cor:C.pap})).join('')),ct>=1?-1.500:0)
   +(t>nm-.1&&t<nm+1.050?em(mist(-40,600,ct),188,tesoura(8+Math.abs(Math.sin(t*16))*20)):'')
   +xis(t,na,316,390,110,{esp:30,t1:nm-.05})+(t>cl?em(266,326,O.tranca(0,C.am),0,1.150*Math.max(.1,volta(lim((t-cl)/.25)))):'')
   +poeTira(t,cl,L[0],60,316,488,-2,'baixo',{cor:C.am,t1:ra-.1,para:'baixo'})
   +(t>cl?em(1030,anda(t,[[cl,640],[cl+.35,352],[ra-.1,352],[ra+.3,-300]]),O.vigia(t,{olha:-1}),0,1.060):'')
   +[fi,sa].map((h,k)=>bota(t,{x:[650,954][k],y:322,w:292,h:284,t0:ra+.05+k*.1,de:'baixo',dur:.28,sd:k+4},()=>peca(corta(284,274,k+5,2),[C.fol,C.ver][k],'')) +poeTira(t,h,L[k+1],66,[792,1096][k],540,[-2,2][k],'baixo',{cor:C.pap,tin:[C.fol,C.ver][k]})).join('')
   +N.map(([n,f],i)=>{const[a,b]=P0(i),h=cl+.15+i*.07,m=(f?fi:sa)-.05+(i%3)*.1,[c,d]=(f?F:S)[i%3],tx=i===3&&t>m+.25?'bairro':n,w=i===5?280:Math.round(tx.length*21+36);return t<m?salta(t,h,.4,[300,120],[a,b],60,()=>peca(corta(i===5?300:Math.round(n.length*25+36),70,i+2,1.600),C.pap,txt(n,(i===5?300:n.length*25+36)/2,49,i===5?40:46,{a:'middle'})),{gira:0}):salta(t,m,.4,[a,b],[c+(f?0:0),d-20],70,()=>peca(corta(w>262?262:w,58,i+2,1.500),C.pap,txt(tx,Math.min(w,262)/2,41,i===5?35:38,{a:'middle'})),{gira:0})}).join(''))},
// 3. o rosto sai, o código entra
(t,s)=>{const L=s.d,vi=s.q('vira')-.5,cd=s.q('código')-.35,cp=s.q('CPF')-.3,te=s.q('telefone')-.3,ap=s.q('apagados')-.4,en=s.q('endereço')-.35,ba=s.q('bairro')-.5,c=lim((t-vi)/.9),a1=lim((t-cp)/.55),a2=lim((t-te-.1)/.55);
  return verde()+voo(t,[340,372,1.300],[cp-.25,640,344,1.035,.7])(O.madeira(604)+em(78,150,e2(tabela(t,c,a1,a2,t>ba?1:0)+em(-50,-112,
   +(t>cp-.1&&a1<1?em(420+Math.sin(t*30)*70,186+a1*360,O.borracha(),-12,1.100):'')+(t>te&&a2<1?em(690+Math.sin(t*30)*60,186+a2*360,O.borracha(),-12,1.100):'')+(t>en&&t<ba+.3?em(900,anda(t,[[en,640],[en+.35,250],[ba,250],[ba+.1,262]]),tesoura(6+Math.abs(Math.sin(t*13))*18),90,.800):'')),.950))
   +poeTira(t,cd+.35,L[0],60,anda(t,[[cp-.3,420],[cp+.2,210]]),58,-2,'cima',{cor:C.ver,tin:C.pap})+poeTira(t,ap,L[1],60,650,58,2,'cima',{cor:C.cin})+poeTira(t,ba,L[2],60,1040,58,-2,'cima',{cor:C.am}))},
// 4. a causa aparece
(t,s)=>{const L=s.d,T=[s.q('Nove')-.3,s.q('Três')-.3,s.q('Dois')-.3],N=[9,3,2],ca=s.q('causa')-.4,ne=s.q('nenhum')-.4,ex=s.q('exposto')-.5,X=[70,380,690],ped=s.q('pede')-.4;
  return claro()+voo(t,[560,344,1.100],[T[0]-.15,330,344,1.080,.7],[T[1]-.1,540,344,1.060,.8],[ca-.1,440,344,1.090,.7],[ne-.1,640,344,1.035,.8])(O.madeira(604)
   +bota(t,{x:770,y:350,w:210,h:250,t0:-9,t1:T[1]-.5,para:'baixo',sd:5},()=>O.vigia(t,{olha:t<T[0]?-1:0}),0)+salta(t,ped,.7,[330,300],[800,250],130,()=>e2(peca(corta(470,250,5,2),C.pap,`<path d="M0 0H470V56H0Z" fill="${C.fol}"/>`+[0,1,2].map(i=>em(18+i*150,68,vulto(['#a9a294','#8d8a82','#b9b2a2'][i],.560))).join('')),.600),{fica:t<T[0]+.2?1:0,gira:0})
   +X.map((x,i)=>bota(t,{x,y:474,w:280,h:134,t0:i?T[i]-.35:s.c+.2,de:i?'dir':'esq',dur:.3,sd:i+3},()=>e2(O.caminhao(0,txt('ABC'[i],205,150,130,{a:'middle',cor:i?C.cin:C.ver}),C.pap),.430))
     +lista(N[i],k=>bota(t,{x:x+46+(k%2)*3,y:444-k*32,w:96,h:40,t0:T[i]+k*(i?.13:.1),de:'cima',dur:.16,sd:k%5,mudo:k%2},caixa))+poeTira(t,T[i]+N[i]*.11,String(N[i]),68,x+96,444-N[i]*32-72,i%2?3:-3,'perto',{cor:i?C.pap:C.tom,tin:i?C.tin:C.pap})).join('')
   +(t>ca?risca(t,ca,.5,laco(166,316,126,222,5,1),{cor:C.ver,esp:15,s:3}):'')+poeTira(t,ca+.15,L[0],84,anda(t,[[ne-.1,500],[ne+.4,430]]),120,-2,'esq',{cor:C.ver,tin:C.pap})
   +[0,1,2,3,4].map(i=>bota(t,{x:652+i*112,y:146+(i%2)*16,w:110,h:140,t0:ne+.1+i*.08,de:'dir',dur:.24,sd:i+2},()=>vulto(['#a9a294','#8d8a82','#b9b2a2','#9b968a','#a9a294'][i],.480))).join('')+poeTira(t,ex,L[1],58,950,54,2,'cima',{cor:C.fol,tin:C.pap}))},
// 5. a ronda de dez minutos
(t,s)=>{const L=s.d,dz=s.q('dez')-.4,T=[s.q('etapas')-.45,s.q('aparelhos')-.45,s.q('links')-.45,s.q('conectores')-.45],de=s.q('usava')-.4,X=[92,436],Y=[170,388],W=330,H=204,
   D=[()=>em(44,34,O.tranca(0,C.am),0,.960)+em(190,20,e2(O.celular(`<path d="M0 0H200V390H0Z" fill="#dfeee3"/>`+[0,1,2,3].map(i=>`<circle cx="${46+i*36}" cy="190" r="15" fill="${C.fol}"/>`).join(''),200,390,C.pap,64),.320)),
     ()=>em(28,26,e2(O.celular('',200,390,C.ceu,65),.300))+em(104,40,e2(O.note('',460,290,C.ceu,66),.230))+em(236,26,e2(O.celular('',200,390,'#e9b3a6',67),.300))+xis(t,T[1]+.5,266,84,36,{esp:15}),
     ()=>em(40,20,O.chaveLiga(1-suave(lim((t-T[2]-.35)/.25)),C.fol),0,.800)+`<g fill="none" stroke="${t>T[2]+.5?C.cin:C.tom}" stroke-width="15"><rect x="160" y="52" width="76" height="40" rx="20"/><rect x="${t>T[2]+.5?242:216}" y="52" width="76" height="40" rx="20"/></g>`,
     ()=>em(26,22,O.tomada(),0,.560)+em(anda(t,[[T[3]+.5,112],[T[3]+.75,196]]),44,`<g transform="scale(-1 1) translate(-106 0)">${e2(O.plugue(C.tom,60),.560)}</g>`)];
  return esc()+voo(t,[930,344,1.200],[T[0]-.3,640,344,1.035,.9])(lista(14,i=>`<circle cx="${40+i*93}" cy="${60+(i*67)%90}" r="${2+i%3}" fill="${C.pap}" opacity="${n1(.35+.4*Math.abs(Math.sin(t*1.500+i)))}"/>`)+O.madeira(604)
   +recorta(`<path d="M50 158L428 46L806 158V604H50Z" fill="${C.mad}"/><path d="M24 168L428 40L832 168L820 190L428 72L36 190Z" fill="${C.mae}"/>`)
   +[0,1,2,3].map(i=>{const x=X[i%2],y=Y[i/2|0],on=t>T[i];return em(x,y,`<path d="${corta(W,H,i+3,1.600)}" fill="${on?'#ffe9ad':'#14343c'}"/>`+(on?D[i]():''))+poeTira(t,T[i]+.08,L[i],44,x+W/2,y+138,[-1.500,1.500,1,-1.500][i],'baixo',{cor:[C.ceu,C.pap,C.ros,C.am][i]})+certo(t,T[i]+.75,x+W-28,y+H-22,24,{esp:14})}).join('')
   +em(880,338,gente(t,RE,{olha:t>T[0]?-1:0,boca:t>de?0:1},.980))+(t>T[0]-.2?em(820,560,O.lanterna(C.tom),188,.900):'')
   +em(1160,284,crono(t<dz?0:10*lim((t-dz)/(de-dz)),84),t>de&&t<de+.3?Math.sin(t*60)*5:0)+poeTira(t,dz,'10 minutos',54,1060,98,2,'cima',{cor:C.am}))},
// 6. fecho
fecho(rosa,'exemplo',['Troque','mande'],[356,280,254],50,'análise',(t,o,s)=>{const ri=s.q('risco')-.35;return bota(t,{x:418,y:424,w:180,h:170,g:-3,t0:o,de:'baixo',dur:.28,sd:4},()=>peca(corta(170,160,4,1.600),C.pap,`<path d="M20 140V30h34V140ZM68 140V98h34V140ZM116 140V112h34V140Z" fill="${C.fol}"/><path d="M12 142H158" stroke="${C.tin}" stroke-width="5"/>`))+(t>ri?em(706,506,O.medidor(anda(t,[[ri,.92],[ri+.8,.1]]),80,t>ri+.5?C.fol:C.ver),0,Math.max(.1,volta(lim((t-ri)/.25)))):'')})];
CENAS['seguranca-diaria-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'baixo',5:'dir'};
capa('seguranca-diaria-exemplo',()=>rosa()+O.madeira(604),['A planilha',132,34,32,C.am,C.tin,-1.500],['sem rosto',128,300,186,C.tom,C.pap,1.500],()=>em(34,366,peca(corta(470,250,5,2),C.pap,`<path d="M0 0H470V56H0Z" fill="${C.fol}"/>`+[0,1,2].map(i=>em(18+i*150,68,vulto(['#a9a294','#8d8a82','#b9b2a2'][i],.560))).join('')),-2)+em(890,326,quem(1,'exemplo',1.060)));}
