// Dicas direto da fonte: o pedido no fim, o rumo em vez da proibição, e a permissão de dizer "não sei".
{const claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),verde=(x=0)=>`<g transform="translate(${x} 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="#cfe3c9"/></g>`,num=(n,cor=C.am)=>peca(roda(38,n+3,1.200),cor,txt(n,0,18,50,{a:'middle'})),
 PN=()=>recorta(`<path d="M0 0H700V330H0Z" fill="${C.noi}"/>`)+`<path d="M14 14H686V316H14Z" fill="none" stroke="#3b6169" stroke-width="5"/>`+lista(10,i=>em(84+(i%5)*133,98+Math.floor(i/5)*136,em(0,0,O.luz(1,i<4?C.am:i<8?C.ceu:'#a9cfae',''),0,.640)+txt(i+1,0,15,44,{a:'middle'}))),
 card=(t,t0,n,x,y,g,de,tit,des,cor=C.pap,w=352,h=400)=>t>t0?bota(t,{x,y,w,h,g,t0,de,dur:.36,sd:n+2},()=>peca(corta(w,h,n+4,2),cor,em(50,52,num(n))+des+txt(tit,w/2,h-34,52,{a:'middle'}))):'',
 senta=(o,cal)=>O.cadeira()+recorta(`<path d="M70 196H190V252H70Z" fill="${cal}"/><path d="M76 240H118V352H76ZM142 240H184V352H142Z" fill="${cal}"/><path d="M62 350H120V374H62ZM140 350H198V374H140Z" fill="${C.tin}"/>`)+em(10,-84,O.gente(o)),
 LIA={pele:'#a8693f',cabelo:'#2a1a12',tipo:'curto',roupa:C.tom},DONA={pele:'#8d5a3b',cabelo:'#8d8a82',tipo:'coque',roupa:C.fol,oculos:1},SEU={pele:'#e6b08a',cabelo:'#d9d3c6',tipo:'curto',roupa:C.am,barba:1};
CENAS['boas-praticas-dicas']=[
// 1. do painel dos dez hábitos para a fonte
(t,s)=>{const[dz,df,pg]=s.d,a=s.q('Agora')-.2,b=s.q('direto')-.35,c=s.q('páginas')-.35;
  return voo(t,[640,344,1.070],[a,1850,344,1.050,1.100])(O.painel()+bota(t,{x:290,y:190,w:700,h:340,t0:s.c+.02,de:'baixo',dur:.36,sd:5},PN)+poeTira(t,s.c+.3,dz,76,640,62,-2,'cima',{cor:C.am})
   +(t>a-.05?verde(1230)+em(0,0,O.morros(590,'#9dbf97',5,2600,1262))+bota(t,{x:1664,y:226,w:372,h:372,t0:a+.3,de:'baixo',dur:.4,sd:6},()=>em(0,0,O.fonte(t),0,1.140)):'')
   +(t>b?poeTira(t,b,df,82,1850,62,-2,'cima',{cor:C.tom,tin:C.pap}):'')+(t>c?em(1392,300,bota(t,{x:0,y:0,w:240,h:220,g:-6,t0:c,de:'esq',dur:.34,sd:3},()=>O.folha(230,210,{linhas:0,sd:4,x:quebra(pg,44,190,`700 44px ${TIT}`).map((l,i)=>txt(l,115,74+i*50,44,{a:'middle'})).join('')+`<path d="M36 156h158M36 180h110" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`})))+em(2064,300,bota(t,{x:0,y:0,w:240,h:220,g:6,t0:c+.2,de:'dir',dur:.34,sd:4},()=>O.folha(230,210,{linhas:5,y0:54,passo:30,sd:7}))):''))},
// 2. o texto comprido, e o pedido que desce para o fim
(t,s)=>{const[tl,pe,nf]=s.d,a=s.q('longo?')-.5,b=s.q('pedido')-.35,c=s.q('fim')-.3,d=s.q('testes')-.4,e=s.q('melhorou')-.3,H=1180*suave(lim((doze(t)-s.c-.05)/1.400)),v=mist(.34,.86,suave(lim((doze(t)-e)/.9)));
  return voo(t,[560,344,1.060],[b,690,1010,1.040,.8],[d,830,690,.500,1])(claro()
   +recorta(`<path d="${corta(430,Math.max(60,Math.round(H/10)*10),6,2)}" transform="translate(330 66)" fill="${C.pap}"/>`)+lista(25,i=>H>120+i*40?`<path d="M366 ${190+i*40}h${[350,330,356,240][i%4]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`:'')
   +(t>a?poeTira(t,a,tl,72,545,92,-2,'esq',{cor:C.tin,tin:C.pap}):'')
   +(t>s.c+.5?(()=>{const q=suave(lim((doze(t)-b)/.75)),y=mist(190,1116,q);return bota(t,{x:mist(700,620,q),y,w:330,h:170,g:mist(5,-3,q),t0:s.c+.5,de:'dir',dur:.32,sd:3},()=>O.bilhete(pe,320,164,C.am,{z:84,g:-1}))})():'')
   +(t>c?poeTira(t,c,nf,104,1080,1150,-2,'dir',{cor:C.tom,tin:C.pap}):'')
   +(t>d?em(1390,560,bota(t,{x:-300,y:-300,w:600,h:600,t0:d+.2,de:'dir',dur:.4,sd:5},()=>em(300,300,O.medidor(v,270,C.fol)))):'')+(t>e?certo(t,e+.5,1390,930,120,{esp:40}):''))},
// 3. os trechos saem do papel antes da conclusão
(t,s)=>{const[tr,co]=s.d,a=s.q('trechos')-.35,b=s.q('importam')-.2,c=s.q('conclusão')-.35,d=s.q('confere')-.35,R=[1,4,7],lp=suave(lim((t-d)/1.300));
  return voo(t,[420,330,1.100],[b-.1,650,344,1.030,.8])(claro()+O.madeira(594)
   +bota(t,{x:96,y:66,w:450,h:520,g:-2,t0:s.c+.02,de:'esq',dur:.36,sd:4},()=>O.folha(440,510,{linhas:0,sd:6,x:R.map((r,i)=>t>a+i*.16?marca(t,a+i*.16,22,52+r*44,396,44,{cor:[C.am,C.ceu,C.ros][i],s:i+2}):'').join('')+lista(10,i=>`<path d="M36 ${74+i*44}h${[360,330,370,300][i%4]}" stroke="${R.includes(i)?C.tin:C.cin}" stroke-width="13" stroke-linecap="round"/>`)}))
   +(t>b?poeTira(t,b,tr,64,930,62,-2,'cima',{cor:C.tin,tin:C.pap}):'')
   +R.map((r,i)=>{const h=b+.15+i*.22;return t>h?salta(t,h,.42,[130,120+r*44],[690,170+i*84],60,()=>peca(corta(480,70,i+5,1.800),[C.am,C.ceu,C.ros][i],txt(i+1,24,50,44)+`<path d="M76 36h${[350,290,330][i]}" stroke="${C.tin}" stroke-opacity=".65" stroke-width="12" stroke-linecap="round"/>`),{som:'papel'})+(t>d+.25+i*.4?certo(t,d+.25+i*.4,1204,204+i*84,24,{esp:13,s:i+1}):''):''}).join('')
   +(t>c?poeTira(t,c,co,72,930,464,2,'baixo',{cor:C.tom,tin:C.pap}):'')
   +(t>d&&lp<1?em(mist(820,1080,Math.sin(lp*9)*.5+.5),mist(190,390,lp),O.lupa(58,'','dz')):''))},
// 4. do que fugir, e aonde chegar
(t,s)=>{const[n1_,n2,ao,pc]=s.d,a=s.q('listas')-.5,b=s.q('formal')-.5,c=s.q('fugir')-.3,d=s.q('aonde')-.35,e=s.q('Escreva')-.3,f=s.q('conversa')-.3,g=s.f(1)+.2,pas=suave(lim((t-e)/2.600)),fala2=Math.floor(t*2.400)%2;
  return voo(t,[520,344,1.090],[d,600,344,1.060,.7],[e,1640,344,1.040,1.700])(claro()+em(0,0,O.morros(470,'#a9cfae',4,3200,-600))+[1180,1560,1960].map((x,i)=>em(x,176,O.casinha(1,[C.ros,C.am,C.ceu][i]),0,1.240)).join('')+recorta(`<path d="M-700 540H3200V1700H-700Z" fill="#c9c2b3"/>`)+lista(22,i=>`<path d="M${i*150-600} 544L${i*150-640} 700" stroke="#aaa293" stroke-width="5"/>`)
   +[[n1_,a,330,200,-3],[n2,b,660,104,2]].map(([x,h,X,y,r],i)=>t>h?bota(t,{x:X,y,w:420,h:400,g:r,t0:h,de:'baixo',dur:.34,sd:i+3},()=>O.placaNome(x,C.ver,48,540-y-60))+xis(t,h+.4,X+196,y+170,50,{cor:C.ver,esp:17,s:i+4}):'').join('')
   +em(mist(110,1060,pas),150,O.anda(pas>0&&pas<1?t:0,{...LIA,boca:t>d&&t<e?4:0,olha:t>c?1:0},'',0),0,.800)
   +(t>d&&t<e+.5?poeTira(t,d,ao,104,560,430,-3,'perto',{cor:C.am,t1:e+.2,para:'baixo'}):'')
   +(t>e+.5?bota(t,{x:1180,y:84,w:480,h:470,g:-1,t0:e+.5,de:'baixo',dur:.36,sd:7},()=>O.placaNome(pc,C.fol,54,390)):'')
   +[[1740,DONA,C.azu],[2010,SEU,C.pet]].map(([x,o,k],i)=>em(x,258,senta({...o,boca:t>f?(fala2===i?2:0):0,pisca:pisca(t+i)},k),0,.800)).join('')
   +(t>f?[0,1].map(i=>{const h=f+i*.7;return t>h?bota(t,{x:1690+i*290,y:70+i*6,w:230,h:90,t0:h,de:'perto',dur:.24,sd:i+5},()=>O.balao('',220,44,C.pap,C.tin,i?'dir':'esq',i+4)+`<path d="M34 34h${[140,120][i]}M34 60h${[90,104][i]}" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`):''}).join(''):''))},
// 5. licença para dizer que não sabe
(t,s)=>{const[L,ns,cc]=s.d,a=s.q('inventada?')-.3,b=s.q('Escreva')-.3,h=[s.q('se')-.1,s.q('responder')-.1,s.q('sabe')-.25],c=s.q('diga')+.9,d=s.q('erro')-.5,e=s.q('cai')-.1,f=s.q('Continue')-.35,v=mist(.88,.24,suave(lim((doze(t)-e)/1.100)));
  return voo(t,[420,344,1.130],[d,660,344,1.030,.9])(areia()+O.madeira(594)
   +(t<b+.4?bota(t,{x:190,y:110,w:460,h:440,g:-2,t0:s.c+.02,t1:b,para:'esq',de:'esq',dur:.36,sd:3},()=>O.folha(450,420,{linhas:8,y0:150,passo:34,sd:5})+(t>a?em(130,30,bota(t,{x:0,y:0,w:190,h:120,t0:a,de:'cima',dur:.26,sd:4},()=>em(-10,-10,O.disfarce(),0,1.100))):'')):'')
   +(t>b?bota(t,{x:96,y:110,w:600,h:330,g:-1.500,t0:b,de:'dir',dur:.36,sd:5},()=>O.bilhete('',580,300,C.am)+L.map((x,i)=>{const k=Math.ceil(x.length*lim((t-h[i])/.7));return t>h[i]?mao(x.slice(0,k),34,84+i*80,64,C.tin,-1,'start'):''}).join('')):'')
   +(t>b+.3&&t<d?(()=>{const i=t>h[2]?2:t>h[1]?1:0,q=lim((t-h[i])/.7);return em(mist(150,[590,620,350][i],q),150+i*80+Math.sin(t*26)*3*(q<1),O.lapis(C.tom),-38,.900)})():'')
   +(t>d?em(970,400,bota(t,{x:-170,y:-170,w:340,h:340,t0:d,de:'dir',dur:.36,sd:6},()=>em(170,170,O.medidor(v,160,C.ver))))+poeTira(t,d+.15,'erro',56,970,176,-3,'cima',{cor:C.tin,tin:C.pap}):'')
   +(t>c+.4?bota(t,{x:120,y:460,w:420,h:120,t0:c+.4,de:'baixo',dur:.3,sd:4},()=>t>f?'':O.recado(t,'Claude',ns,380,{z:58})):'')
   +(t>f?poeTira(t,f,cc,60,410,478,-2,'baixo',{cor:C.fol,tin:C.pap}):''))},
// 6. junte, releia, pare cedo
(t,s)=>{const[j,r,p]=s.d,h=[s.q('Junte')-.5,s.q('Releia')-.4,s.q('se')-.1],m=s.q('mensagem')-.3,pr=s.q('pare')-.1,tr=s.q('três')-.3,lp=.5+.5*Math.sin(t*2.300);
  return voo(t,[640,344,1.040],[h[0],400,350,1.160,.8],[h[1],640,350,1.160,.8],[h[2],880,350,1.160,.8],[s.fim-.9,640,344,1.030,.8])(O.painel()
   +(t<h[0]+.4?poeTira(t,tr,'3 dicas',96,640,240,-2,'perto',{cor:C.am,t1:h[0]-.05,para:'cima'}):'')
   +card(t,h[0],1,90,96,-2,'esq',j,(t>m?em(66,104,peca(corta(220,150,6,2),C.am,lista(3,i=>txt('?',22,46+i*42,40,{cor:C.ver})+`<path d="M56 ${34+i*42}h${[136,110,124][i]}" stroke="${C.tin}" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"/>`))):[[60,104,-6],[196,136,5],[90,208,-2]].map(([x,y,g],i)=>em(x+Math.sin(t*2+i*2)*5,y,peca(corta(112,72,i+4,2),[C.am,C.ceu,C.ros][i],txt('?',18,52,46,{cor:C.ver})+`<path d="M50 38h42" stroke="${C.tin}" stroke-opacity=".6" stroke-width="9" stroke-linecap="round"/>`),g)).join('')))
   +card(t,h[1],2,464,96,1,'cima',r,em(70,96,peca(corta(216,190,5,2),C.pap,lista(4,i=>`<path d="M24 ${44+i*34}h${[160,130,150,90][i]}" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`)))+(t>h[1]+.3?em(mist(120,240,lp),mist(140,240,(t-h[1])*.3%1),O.lupa(44,'','rl')):''),C.ceu)
   +card(t,h[2],3,838,96,2,'dir',p,em(54,96,`<path d="M10 190C60 190 90 150 130 120" stroke="${C.fol}" stroke-width="16" stroke-linecap="round" fill="none"/>`+(t>h[2]+.3?risca(t,h[2]+.3,.9,[[10,190],[120,196],[t>pr?180:230,206]],{cor:C.ver,esp:16}):''))+(t>pr?em(196,72,O.freio(t<pr+.5?1:0),0,.760):''),'#cfe3c9'))},
// 7. duas correções e o mesmo erro
(t,s)=>{const[c1,c2,er]=s.d,a=s.q('corrigiu')-.35,b=s.q('duas')-.3,c=s.q('errado')-.45;
  return voo(t,[640,330,1.090],[c,640,344,1.050,.7])(areia()+O.madeira(594)
   +bota(t,{x:300,y:72,w:690,h:500,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>O.janela(680,490,{barra:C.pet},[[c1,a,76],[c2,b,278]].map(([x,h,y],i)=>t>h?em(330,y,tira(x,48,C.am,C.tin,i+4).s,1)+(t>h+.4?em(40,y+92,peca(corta(360,74,i+6,1.800),'#dfe9e6',`<path d="M26 28h250M26 52h170" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`))+xis(t,h+.6,370,y+128,26,{cor:C.ver,esp:13,s:i+2}):''):'').join('')))
   +(t>c?poeTira(t,c,er,92,830,486,-4,'perto',{cor:C.ver,tin:C.pap}):''))},
// 8. três dicas, e verdade ou mito
(t,s)=>{const L=s.d,h=[s.q('Pedido')-.25,s.q('diga')-.35,s.q('permita')-.35],b=s.q('laboratório')-.4,v=s.q('verdade')-.4,m=s.q('mito')-.5;
  return voo(t,[520,344,1.090],[b,650,344,1.030,.9])(O.painel()+O.madeira(594)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,62,[330,360,380][i],82+i*116,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +(t<b+.3?bota(t,{x:800,y:190,w:400,h:400,t0:s.c+.1,t1:b-.1,para:'baixo',de:'baixo',dur:.36,sd:9},()=>em(0,0,O.fonte(t),0,1.240)):'')
   +(t>b?[['verdade',C.fol,v],['mito',C.ver,m]].map(([x,cor,h2],i)=>(t>h2?salta(t,h2,.5,[i?800:980,80],[i?1014:752,i?396:392],70,()=>peca(corta(140,110,i+4,2),C.pap,`<path d="M20 36h98M20 62h70" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`),{som:'papel',g:i?5:-5}):'')+bota(t,{x:692+i*262,y:452,w:250,h:130,t0:b+i*.15,de:'baixo',dur:.34,sd:i+5},()=>em(0,0,O.caixote(x,cor,46,236,C.pap),0,1.060))).join(''):''))}];
CENAS['boas-praticas-dicas'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['boas-praticas-dicas'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>fundo('#cfe3c9',pontos('#bdd7b6',-60,-60,44,32,21,8))+O.morros(590,'#9dbf97',5)+em(60,250,O.fonte(1.3),0,1.100)+em(850,190,O.folha(300,420,{linhas:8,y0:60,passo:34,sd:6}),3)+em(900,440,O.bilhete('o pedido',290,140,C.am,{z:66,g:-1}),-3),x:()=>em(380,46,tira('Mais dicas',100,C.am,C.tin,4).s,-2)+em(420,186,tira('direto da fonte',80,C.tom,C.pap,6).s,1.500)};}
