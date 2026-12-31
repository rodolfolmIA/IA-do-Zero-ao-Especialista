// Na gráfica, a máquina só dispara depois de alguém ler e assinar a folha de prova.
{const tex=(w,n,y0,sd,cor=C.cin)=>lista(n,i=>`<path d="M24 ${y0+i*26}H${n1(w-28-((i*47+sd*13)%5)*w*.07)}" stroke="${cor}" stroke-width="8" stroke-linecap="round"/>`);
const fo=(w=230,h=290,sd=5,x='')=>peca(corta(w,h,sd,1.600),C.pap,`<path d="M24 28H${w-70}" stroke="${C.tin}" stroke-width="14" stroke-linecap="round"/>`+tex(w,Math.floor((h-110)/26),66,sd)+x);
const assina=(t,t0,x,y)=>risca(t,t0,.6,[[x,y],[x+22,y-34],[x+36,y+6],[x+58,y-24],[x+74,y+4],[x+104,y-18],[x+138,y-4]],{cor:C.azu,esp:7,s:4});
CENAS['linkedin-publicar-teoria']=[
// 1. uma folha só, antes de dez mil
(t,s)=>{const[a,b]=s.d,sa=s.q('sai')-.35,dz=s.q('dez')-.25,as=s.q('assina')-.25,di=s.q('dispara')-.5,g=t<sa?0:t<di?Math.min(1,(t-sa)/.7)*200:200+(doze(t)-di)*620,q=suave(lim((doze(t)-sa)/.7));
  return voo(t,[440,350,1.120],[sa,700,330,1.080,.8],[as,900,330,1.160,.8],[di,640,325,1,.7])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))+O.madeira(556)
   +(t>sa?em(mist(480,800,q),mist(300,200,q),fo(230,300,5,t>as?'':''),mist(0,3,q)):'')
   +(t>di?lista(9,i=>{const k=(doze(t)-di)*1.500-i*.2;if(k<0)return'';const p=Math.min(1,k);return em(mist(480,1050,p),mist(330,540-i*13,p)-Math.sin(p*3.14)*60,peca(corta(180,96,i+4,1.200),i%2?C.pap:'#efe6d3',tex(180,2,30,i)),(1-p)*-14+(i%3-1)*2)}):'')
   +bota(t,{x:90,y:226,w:560,h:340,t0:s.c+.05,de:'baixo',dur:.44,sd:3},()=>O.prensa(g))
   +(t>as?assina(t,as,836,470):'')+(t>dz&&t<sa+.2?bota(t,{x:190,y:120,w:270,h:80,g:-3,t0:dz,de:'cima',dur:.3,t1:sa-.05,para:'cima',sd:6},()=>peca(corta(266,76,8,1.600),C.am,txt('10.000 folhas',133,53,38,{a:'middle'}))):''))
   +(t>s.q('prova')-.3?poeTira(t,s.q('prova')-.25,a,66,460,34,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>as+.5?poeTira(t,as+.55,b,56,930,96,2,'cima',{cor:C.fol,tin:C.pap,t1:di+30}):'')},
// 2. a assinatura é ler em voz alta
(t,s)=>{const[a,b,c]=s.d,vo=s.q('você')-.25,le=s.q('ler')-.3,tr=s.q('travou')-.35,mu=s.q('Mude')-.2;
  return voo(t,[480,330,1.080],[vo,700,330,1.080,.8],[tr,560,330,1.120,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:80,y:250,w:240,h:290,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.vigia(t,{olha:1}),0,1.220))
   +bota(t,{x:390,y:150,w:330,h:400,g:-1.500,t0:s.c+.2,de:'esq',dur:.4,sd:4},()=>peca(corta(326,396,8,1.700),C.pap,lista(9,i=>`<path d="M26 ${46+i*38}H${n1(300-(i*47%5)*20)}" stroke="${i===4&&t>tr?'none':C.cin}" stroke-width="11" stroke-linecap="round"/>`)+(t>tr?`<path d="M26 198q22-22 44 0t44 0t44 0t44 0t44 0" stroke="${t>mu?C.fol:C.ver}" stroke-width="12" fill="none" stroke-linecap="round"/>`:'')))
   +(t>vo?bota(t,{x:850,y:220,w:280,h:330,t0:vo,de:'dir',dur:.4,sd:5},()=>em(0,0,O.gente({pele:'#a8693f',cabelo:'#2a1a12',tipo:'liso',roupa:C.tom,boca:t>le?(t>tr&&t<mu?4:1+Math.floor(t*6)%2):0,olha:-1,pisca:pisca(t)}),0,1.180)):'')+O.madeira(560)
   +(t>le&&(t<tr||t>mu)?em(786,350,O.som(t,5,C.ver,52)):''))
   +(t<le?poeTira(t,s.q('prepara')-.3,a,54,250,150,-2,'esq',{cor:C.tin,tin:C.pap,t1:le-.05,para:'esq'})+(t>s.q('assina')-.3?poeTira(t,s.q('assina')-.25,b,54,960,130,2,'dir',{cor:C.fol,tin:C.pap,t1:le-.05,para:'dir'}):''):poeTira(t,le+.05,c,72,640,44,-2,'perto',{cor:C.tin,tin:C.am}))},
// 3. duas por semana bastam
(t,s)=>{const[a,b,D]=s.d,du=s.q('Duas')-.2,ho=s.q('hora')-.4,re=s.q('rende')-.2,co=s.f(2)-.1;
  return voo(t,[640,330,1.040],[ho,470,330,1.160,.8],[re,680,330,1.060,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +D.map((x,i)=>bota(t,{x:90+i*224,y:180,w:206,h:270,g:(i%2?1:-1),t0:s.c+.08+i*.07,de:'baixo',dur:.34,sd:i+3,mudo:i%2},()=>peca(corta(202,266,i+13,1.700),C.pap,`<path d="${corta(202,70,i+23,1.200)}" fill="${C.tom}"/>`+txt(x,101,50,42,{a:'middle',cor:C.pap})))+(t>du&&(i===1||i===3)?bota(t,{x:112+i*224,y:280,w:160,h:140,g:i===1?-5:4,t0:du+i*.1,de:'cima',dur:.3,sd:i+8},()=>peca(corta(156,136,i+33,1.500),C.am,tex(156,4,34,i,C.tin))):'')).join('')
   +(t>ho?bota(t,{x:112,y:276,w:160,h:160,t0:ho,de:'perto',dur:.3,sd:9},()=>em(80,78,O.relogio(8+suave(lim((doze(t)-ho-.2)/.9)),72))):'')
   +(t>re?seta(t,re,[270,470],[380,556],[430,462],{cor:C.ver,esp:11,s:3})+seta(t,re+.3,[270,486],[620,600],[860,462],{cor:C.ver,esp:11,s:4}):''))
   +(t>du?poeTira(t,du,a,70,640,40,-2,'perto',{cor:C.tin,tin:C.am}):'')+(t>co?poeTira(t,co+.1,'sem correria',50,1010,506,2,'dir',{cor:C.fol,tin:C.pap}):'')},
// 4. quem aperta o botão
(t,s)=>{const[a,b,L]=s.d,vo=s.q('você')-.25,h=[s.q('Cole')-.15,s.q('confira')-.2,s.q('publique')-.2],ag=s.q('agendado')-.3;
  return voo(t,[640,330,1.060],[h[0],560,330,1.080,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+O.madeira(552)
   +bota(t,{x:140,y:128,w:640,h:450,t0:s.c+.06,de:'baixo',dur:.42,sd:4},()=>O.note(`<path d="${corta(548,216,14,1.300)}" transform="translate(24 24)" fill="#fff"/>`+(t>h[0]?em(24,24,`<path d="M26 34H330" stroke="${C.tin}" stroke-width="15" stroke-linecap="round"/>`+tex(548,5,76,3)):`<path d="M50 60V96" stroke="${Math.floor(t*2)%2?C.tin:'none'}" stroke-width="6"/>`)+em(330,262,O.botao(t>ag?'Agendar':'Publicar',t>h[2]?C.fol:C.cin,t>h[2]&&t<h[2]+.25?1:0,t>h[2]?C.pap:C.tin,40)),620,400,C.pap,44))
   +em(mist(1420,t>h[2]?600:760,suave(lim((doze(t)-vo)/.5))),t>h[2]?408+(t<h[2]+.25?10:0):470,O.dedo('#a8693f',C.tom),0,1.050))
   +(t<vo+.1?poeTira(t,s.c+.15,a,64,640,36,-1.500,'esq',{cor:C.am,t1:vo+.05,para:'cima'}):poeTira(t,vo+.1,b,70,640,34,-2,'perto',{cor:C.am}))
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,i===2?36:50,1010,[176,256,336][i],[2,-1.500,1.500][i],'dir',{cor:[C.pap,C.pap,C.fol][i],tin:[C.tin,C.tin,C.pap][i]}):'').join('')},
// 5. três atalhos perigosos
(t,s)=>{const[a,L,b]=s.d,h=[s.q('robô')-.25,s.q('extensão')-.25,s.q('agente')-.25],pr=s.q('proíbe')-.25,X=[60,450,840],D=[()=>em(60,20,O.vigia(t,{cor:C.azu,olha:1}),0,.82)+em(190,20,O.balao('Top!',120,36,C.pap,C.tin,'esq',4)),()=>recorta(`<path d="M80 60H150q-14-40 18-40t18 40H250V130q40-14 40 18t-40 18V230H80Z" fill="${C.fol}"/>`)+`<path d="M150 110l70 62-34 4 18 36-20 10-18-38-24 24z" fill="${C.pap}" stroke="${C.tin}" stroke-width="5" stroke-linejoin="round"/>`,()=>em(66,24,O.janela(220,180,{end:'',sd:9},em(60,20,O.vigia(t,{cor:C.tom,olha:-1}),0,.5)))];
  return voo(t,[320,330,1.080],[h[1],640,330,1.080,.7],[h[2],960,330,1.080,.7],[pr,640,330,1,.7])(fundo(C.ros,pontos('#d99a86',-60,-60,44,32,21,8))
   +X.map((x,i)=>t<h[i]+.3&&t>s.c+.08+i*.1?`<path d="${corta(350,350,i+44,1.500)}" transform="translate(${x+10} 160)" fill="#d99a86" stroke="${C.pap}" stroke-width="4" stroke-dasharray="16 12"/>`:'').join('')
   +L.map((x,i)=>t>h[i]?bota(t,{x:X[i],y:150,w:370,h:370,g:[-2,1.500,-1.500][i],t0:h[i],de:['esq','baixo','dir'][i],dur:.36,sd:i+4},()=>peca(corta(366,366,i+14,2),C.pap,D[i]()+txt(x,183,312,32,{a:'middle'}))):'').join('')
   +(t>pr?em(-60,322,bota(t,{x:0,y:0,w:1400,h:60,g:-5,t0:pr,de:'esq',dur:.34,sd:9},()=>O.faixa(1400,b.toUpperCase()))):''))
   +poeTira(t,s.c+.1,a,64,640,34,-1.500,'esq',{cor:C.tin,tin:C.am})},
// 6. um aceno, ou uma cadeira
(t,s)=>{const[a,b,c,d]=s.d,cu=s.q('Curtida')-.2,pe=s.q('Pergunta')-.2,pu=s.q('puxou')-.3;
  return voo(t,[640,330,1],[cu,380,310,1.140,.8],[pe,880,350,1.120,.9])(`<path d="${corta(1500,1100,71,3)}" transform="translate(-860 -300)" fill="${C.ceu}"/><path d="${corta(1700,1100,72,3)}" transform="translate(640 -300)" fill="${C.am}"/>`
   +`<path d="M-600 420Q200 300 640 430V800H-600Z" fill="${C.fol}"/><path d="M640 540H1900V800H640Z" fill="${C.mad}"/>`
   +(t>s.c+.2?em(330,316,O.gente({pele:'#8a5535',cabelo:'#1d120c',tipo:'black',roupa:C.tom,boca:1,pisca:pisca(t)}),0,.36)+em(396,330+Math.sin(doze(t)*7)*2,em(0,0,O.aceno('#8a5535',C.tom),Math.sin(doze(t)*7)*16,.36)):'')
   +(t>cu+.4?em(480,262-((doze(t)-cu)*30%50),O.coracao(20),0):'')
   +bota(t,{x:690,y:260,w:230,h:290,t0:s.c+.25,de:'baixo',dur:.36,sd:5},()=>em(0,0,ren(t),0,.98))+(t>pu?em(mist(1330,1010,suave(lim((doze(t)-pu)/.6))),230,em(16,60,O.cadeira(1),0,.84)+em(-4,30,O.gente({pele:'#e6b08a',cabelo:'#8d8a82',tipo:'curto',roupa:C.azu,boca:1+Math.floor(t*6)%2,olha:-1,pisca:pisca(t)}),0,.98)):'')
   +`<path d="${corta(900,300,75,2,40)}" transform="translate(650 548)" fill="${C.mae}"/>`
   +(t>pu+.6?bota(t,{x:880,y:140,w:230,h:110,t0:pu+.6,de:'perto',dur:.24,sd:7},()=>O.balao('E como…?',230,46,C.pap,C.tin,'dir',5)):''))
   +(t>cu?poeTira(t,cu,a,58,300,34,-2,'esq',{cor:C.tin,tin:C.pap})+poeTira(t,cu+.5,b,44,320,118,1.500,'esq',{cor:C.pap}):'')+(t>pe?poeTira(t,pe,c,58,960,26,2,'dir',{cor:C.tom,tin:C.pap}):'')},
// 7. você lê, publica e responde
(t,s)=>{const[a,L,b]=s.d,h=[s.q('lê')-.3,s.q('publica')-.25,s.q('responde')-.25],ex=s.f(1)-.1,ho=s.q('hora')-.3;
  return t<ex+.3?voo(t,[640,325,1.040])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+bota(t,{x:110,y:240,w:250,h:300,t0:s.c+.03,de:'esq',dur:.36,t1:ex-.03,para:'esq',sd:3},()=>em(0,0,O.vigia(t,{olha:1}),0,1.240))+O.madeira(548)
     +(t>h[0]-.3?bota(t,{x:470,y:170,w:240,h:310,g:-3,t0:h[0]-.3,de:'esq',dur:.34,t1:ex-.03,para:'baixo',sd:4},()=>fo(236,306,6)):''))
     +poeTira(t,s.c+.1,a,56,250,130,-2,'esq',{cor:C.tin,tin:C.pap,t1:ex-.05,para:'cima'})+L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,64,960,[176,290,404][i],[1.500,-1.500,1][i],'dir',{cor:[C.fol,C.tom,C.azu][i],tin:C.pap,t1:ex-.05,para:'dir'}):'').join('')
   :voo(t,[640,330,1.040],[ho,740,330,1.080,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+bota(t,{x:160,y:170,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +(t>ho?bota(t,{x:660,y:130,w:340,h:340,t0:ho,de:'perto',dur:.32,sd:6},()=>em(170,170,O.relogio(8+suave(lim((doze(t)-ho-.3)/1.800)),164))):''))
     +(t>ho+.4?poeTira(t,ho+.5,b,60,830,500,-2,'perto',{cor:C.am}):'')}];
const ren=(t,o={})=>O.gente({...GIRASSOL.renata,pisca:pisca(t),olha:1,...o});
CENAS['linkedin-publicar-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'baixo',5:'corte',6:'dir'};
CENAS['linkedin-publicar-teoria'].capa={cena:0,t:s=>s.q('dispara')-.55};}
