// Três semanas para ninguém ficar esquecido: onze à espera, o rascunho com CONFIRMAR, a cancela da regra e as barras de gente.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom},{pele:'#e6b48c',cabelo:'#1d1512',tipo:'curto',roupa:C.ros},{pele:'#b87650',cabelo:'#5a3a22',tipo:'black',roupa:C.am}],
 gota=(t,t0,i)=>'';
CENAS['duet-ideias-exemplo']=[
// 1. a porta e a demora
(t,s)=>{const[dr,ts]=s.d,a=s.q('perdia')-.3,b=s.q('demora')-.6,c=s.q('semanas')-.7;
  return voo(t,[420,344,1.080],[a,640,344,1.035,.9])(claro()+O.madeira(604)
   +em(60,166,bota(t,{x:0,y:0,w:330,h:440,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>recorta(`<path d="M0 60H320V440H0Z" fill="${C.am}"/><path d="M-14 30H334V84H-14Z" fill="${C.fol}"/>`)+txt('Girassol',160,70,40,{a:'middle',cor:C.pap})+`<path d="M34 130H150V250H34Z" fill="${C.pap}"/><path d="M190 200H290V440H190Z" fill="${C.mad}"/>`))
   +[0,1,2].map(i=>{const q=lim((t-a-i*.5)/2.400);return t>a+i*.5&&q<1?em(mist(330,1330,q),262,e2(O.anda(t+i*.3,P[i],'',0),.690)):''}).join('')
   +(t>b?em(620,206,bota(t,{x:-120,y:-120,w:240,h:240,t0:b,de:'perto',dur:.28,sd:5},()=>em(120,120,O.relogio(9+(t-b)*3,104))))+poeTira(t,b+.3,dr,54,966,92,2,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>c?[0,1,2].map(i=>em(778+i*152,250,bota(t,{x:0,y:0,w:140,h:150,g:[-4,2,5][i],t0:c+i*.13,de:'cima',dur:.24,sd:i+3},()=>O.calendario(String(i+1)+'ª',[C.fol,C.am,C.tom][i],62)))).join('')+poeTira(t,c+.4,ts+'?',66,990,430,-2,'perto',{cor:C.am}):''))},
// 2. semana um: avisar
(t,s)=>{const[pe,on,ha]=s.d,a=s.q('lista')-.5,b=s.q('onze')-.4,c=s.q('seis')-.6,n=Math.min(11,Math.floor(Math.max(0,t-b)*13)+(t>b?1:0));
  return voo(t,[628,344,1.066],[b-.5,640,344,1.035,.9])(areia()+O.madeira(618)
   +em(60,84,O.recado(t,'eu',pe,760,{z:44,n:Math.floor((t-s.c-.1)*22)}))+em(960,84,bota(t,{x:0,y:0,w:230,h:110,t0:s.c+.2,de:'dir',dur:.28,sd:5},()=>O.etiqueta('avisar',C.fol,40)))
   +lista(11,i=>i<n?em(46+(i%6)*124+(i>5?60:0),i>5?448:320,bota(t,{x:0,y:0,w:130,h:160,t0:b+i/13,de:'baixo',dur:.2,sd:i+3,mudo:i%2},()=>e2(O.gente({...P[i%6],boca:1}),.540)+(i===4&&t>c?`<circle cx="65" cy="66" r="62" fill="none" stroke="${C.ver}" stroke-width="9"/>`:''))):'')
   +(t>b+.5?poeTira(t,b+.5,on,54,1030,306,-2,'dir',{cor:C.tom,tin:C.pap}):'')+(t>c?poeTira(t,c,ha,56,1030,420,2,'dir',{cor:C.ver,tin:C.am})+seta(t,c+.2,[900,452],[800,470],[622,400],{cor:C.ver,esp:10}):''))},
// 3. semana dois: preparar
(t,s)=>{const[pe,cf]=s.d,a=s.q('rascunho')-.5,b=s.q('regra')-.4,c=s.q('marcou')-.4,d=s.q('inventar')-.5;
  return voo(t,[628,344,1.066],[a,640,344,1.035,.9])(rosa()+O.madeira(618)
   +em(60,84,O.recado(t,'eu',pe,800,{z:44,n:Math.floor((t-s.c-.1)*20)}))+em(980,84,bota(t,{x:0,y:0,w:230,h:110,t0:s.c+.2,de:'dir',dur:.28,sd:5},()=>O.etiqueta('preparar',C.am,34)))
   +lista(11,i=>{const m=i===3||i===8;return t>a+i*.07?em(56+i*88,372+(i%2)*16,bota(t,{x:0,y:0,w:150,h:190,g:(i%5-2)*2,t0:a+i*.07,de:'baixo',dur:.22,sd:i+3,mudo:i%3},()=>peca(corta(138,180,i+4,2),C.pap,`<path d="M18 30H116M18 60H100M18 90H112" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`+(m?`<path d="M14 112H124V160H14Z" fill="${t>c?C.am:'#e7dfcc'}"/>`+txt(t>c?'?':'R$',69,151,40,{a:'middle',cor:C.ver}):txt('R$',18,152,40,{cor:C.fol}))))):''})
   +(t>c?em(700,276,bota(t,{x:0,y:0,w:360,h:110,g:-5,t0:c,de:'perto',dur:.22,sd:4},()=>peca(corta(350,96,5,2),C.pap,em(20,6,O.marcaCarimbo(cf.toLowerCase(),48,C.ver))))):'')
   +(t>d?em(1060,372,bota(t,{x:0,y:0,w:160,h:180,t0:d,de:'dir',dur:.26,sd:6},()=>peca(corta(150,170,9,2),C.pap,txt('R$ 99',75,100,44,{a:'middle',cor:C.cin}))))+xis(t,d+.25,1136,456,66,{esp:20}):''))},
// 4. semana três: a cancela
(t,s)=>{const[pe,pa,rc,...N]=s.d,a=s.q('partes')-.6,b=s.q('mensagem')-.5,e=s.q('envia')-.5,h=[s.q('preço')-.3,s.q('prazo')-.3,s.q('desconto')-.3,s.q('reclamação')-.3];
  return voo(t,[520,344,1.070],[a,640,344,1.035,.9])(claro()+O.madeira(618)
   +recorta(`<path d="M-80 250H1400V330H-80Z" fill="#8fb58a"/><path d="M-80 486H1400V566H-80Z" fill="#d99a8a"/>`)+lista(11,i=>`<path d="M${-60+i*130} 290h62M${-60+i*130} 526h62" stroke="${C.pap}" stroke-width="7"/>`)
   +(t>a?poeTira(t,a,pe,52,250,92,-2,'cima',{cor:C.fol,tin:C.pap})+poeTira(t,a+.3,pa,52,270,362,1.500,'esq',{cor:C.ver,tin:C.pap}):'')
   +(t>b?em(mist(430,t>e?1290:470,suave(t>e?lim((t-e)/1.800):1)),150,bota(t,{x:0,y:0,w:470,h:150,t0:b,de:'esq',dur:.28,sd:4},()=>peca(corta(460,140,5,2),C.pap,quebra(rc,42,420,`700 42px ${TIT}`).map((l,i)=>txt(l,230,60+i*48,42,{a:'middle'})).join('')))):'')
   +em(1060,396,bota(t,{x:0,y:0,w:150,h:200,t0:s.c+.2,de:'dir',dur:.3,sd:6},()=>recorta(`<path d="M30 30H84V200H30Z" fill="${C.tin}"/><circle cx="57" cy="34" r="26" fill="${C.ver}"/>`)+`<g transform="rotate(${n1(-3*Math.abs(Math.sin(t*5)))} 57 92)">${recorta(`<path d="M57 78H-330V108H57Z" fill="${C.pap}"/>`)}${lista(5,i=>`<path d="M${-320+i*78} 80h38l-14 26h-38Z" fill="${C.ver}"/>`)}</g>`))
   +N.map((x,i)=>t>h[i]?em([40,250,452,60][i]-(i===3?0:0),[440,440,440,518][i],bota(t,{x:0,y:0,w:330,h:90,g:[-3,2,-2,2][i],t0:h[i],de:'esq',dur:.28,sd:i+4},()=>{const o=tira(x,48,[C.am,C.ceu,C.ros,C.am][i],C.tin,i+3);return o.s})):'').join(''))},
// 5. as barras
(t,s)=>{const[es,...N]=s.d,h=[s.q('onze')-.5,s.q('seis')-.5,s.q('dois')-.5],f=s.q('sexta')-.5,V=[11,6,2],X=[104,466,828],nome=['no começo','com o aviso','3ª semana'];
  return voo(t,[500,344,1.070],[h[1],640,344,1.035,.9])(areia()+O.madeira(604)+poeTira(t,s.c+.2,es,44,420,62,-1,'cima',{cor:C.pap})
   +X.map((x,i)=>{const n=t>h[i]?Math.min(V[i],Math.floor((t-h[i])*16)+1):0;return lista(n,j=>em(x+(j%2)*92+(j%2?0:0),516-(j/2|0)*72-(n&&0),bota(t,{x:0,y:0,w:96,h:100,t0:h[i]+j/16,de:'cima',dur:.16,sd:j+3,mudo:j%3},()=>recorta(`<path d="M0 86Q4 46 45 46Q86 46 90 86Z" fill="${[C.am,C.tom,C.ceu,C.fol,C.ros][j%5]}"/><circle cx="45" cy="26" r="23" fill="${['#b87650','#e0a980','#8a5535'][j%3]}"/>`))))+(t>h[i]+.2?poeTira(t,h[i]+.2,N[i],i===0?88:100,x+[258,258,258][i],[330,330,330][i],[-3,2,-2][i],'perto',{cor:[C.ver,C.am,C.fol][i],tin:i===1?C.tin:C.pap}):'')+`<path d="M${x-14} 604h230" stroke="${C.tin}" stroke-width="7"/>`}).join('')
   +h.map((x,i)=>t>x+.3?em(X[i]+190,468,bota(t,{x:0,y:0,w:220,h:60,t0:x+.3,de:'baixo',dur:.22,sd:i+2},()=>txt(nome[i],8,40,31,{f:'l'}))):'').join('')
   +(t>f?em(1010,84,bota(t,{x:0,y:0,w:190,h:200,g:4,t0:f,de:'dir',dur:.28,sd:5},()=>e2(O.calendario('sex',C.ver,54),1.300)))+em(930+Math.sin(t*3)*8,180,O.lupa(54,'','di')):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('regra')-.35,s.q('conferência')-.35],v=s.q('caso')-.6;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,52,[375,370,375][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.fol,C.am,C.tom][i],tin:i===1?C.tin:C.pap}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(560,392,bota(t,{x:0,y:0,w:190,h:215,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.vigia(t,{}),.900))):''))}];
CENAS['duet-ideias-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['duet-ideias-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(604)+lista(11,i=>em(i<5?10+i*104:736+(i-5)*84,i%2?452:470,e2(O.gente({...P[i%6],boca:1}),.540))),x:()=>em(160,36,tira('11 clientes',124,C.am,C.tin,4).s,-2)+em(330,176,tira('esperando',124,C.tom,C.pap,6).s,1.500)};}
