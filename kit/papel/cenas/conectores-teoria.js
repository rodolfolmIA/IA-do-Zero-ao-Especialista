// A tomada que liga o Claude à agenda, ao e-mail e aos arquivos. E a ordem escondida que ele não obedece.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),
 EU={pele:'#c98d62',cabelo:'#2a1a12',tipo:'coque',roupa:C.tom,brinco:C.am},
 agenda=(q=1)=>O.calendario('qui',C.ver,44),env=(cor=C.pap)=>recorta(`<path d="M0 0H170V116H0Z" fill="${cor}"/>`)+`<path d="M4 6L85 70L166 6M4 112L64 56M166 112L106 56" fill="none" stroke="${C.cin}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
 claude=(t,w=330,h=250,x='')=>O.janela(w,h,{barra:C.pet},x),fios=(t,pts,cor,q=1,v=1)=>{const n=pts.length-1;let d=`M${pts[0]}`;for(let i=1;i<n;i++)d+=`Q${pts[i]} ${(pts[i][0]+pts[i+1][0])/2} ${(pts[i][1]+pts[i+1][1])/2}`;d+=`L${pts[n]}`;return`<path d="${d}" fill="none" stroke="${C.pap}" stroke-width="18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.tin}" stroke-width="10" stroke-linecap="round"/>`+(q?`<path d="${d}" fill="none" stroke="${cor}" stroke-width="10" stroke-linecap="round" stroke-dasharray="20 46" stroke-dashoffset="${n1(-(doze(t)*150*v)%66)}"/>`:'')};
CENAS['conectores-teoria']=[
// 1. fora da tomada, e ligado
(t,s)=>{const[ag,em_,ar,co]=s.d,a=s.q('agenda')-.35,b=s.q('e-mail')-.35,c=s.q('arquivos')-.4,d=s.q('tomada')-.55,q=suave(lim((doze(t)-d)/.45)),lig=q>=1;
  return voo(t,[420,344,1.100],[a,680,344,1.030,1.100])(areia()+O.madeira(594)
   +bota(t,{x:80,y:190,w:360,h:300,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>claude(t,350,280,lig?`<path d="M34 64h230M34 104h270M34 144h170" stroke="${C.fol}" stroke-width="18" stroke-linecap="round"/>`:txt('?',175,158,150,{a:'middle',cor:C.cin})))
   +[[a,ag,()=>em(20,0,agenda()),880,70,C.am],[b,em_,()=>env(),1010,244,C.ceu],[c,ar,()=>em(0,0,O.pasta(C.am),0,.800),880,420,C.ros]].map(([h,x,f,X,Y,k],i)=>t>h?bota(t,{x:X,y:Y,w:200,h:150,t0:h,de:'dir',dur:.3,sd:i+5},f)+poeTira(t,h+.12,x,40,X+[218,100,100][i],Y+[46,122,74][i],[-3,2,-2][i],'dir',{cor:k}):'').join('')
   +(t>d-.35?(lig?fios(t,[[880,170],[800,190],[790,300],[700,330]],C.am)+fios(t,[[1010,310],[860,320],[700,334]],C.ceu)+fios(t,[[880,490],[790,470],[790,350],[700,336]],C.ros):'')+em(596,236,em(0,0,O.tomada(),0,.920))+em(mist(430,486,q),mist(330,302,q),em(0,-46,O.plugue(C.tom,60),0,1)):'')
   +(lig&&t<d+1.200?O.brilho(t,[[640,210,26],[780,240,22],[700,440,20]],C.am):'')+(t>s.q('conector')-.3?poeTira(t,s.q('conector')-.3,co,70,470,62,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 2. vai buscar e volta com a origem
(t,s)=>{const[pg,rs,og]=s.d,a=s.q('conector')-.3,b=s.q('resposta')-.45,c=s.q('origem')-.45,d=s.q('abrir')-.3,u=lim((doze(t)-a)/1.100),v=suave(lim((doze(t)-b)/.9));
  return voo(t,[400,344,1.120],[a,700,344,1.040,1],[b+.2,640,344,1.040,.8])(claro()+O.madeira(594)
   +bota(t,{x:70,y:84,w:560,h:490,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>claude(t,550,480,em(24,40,O.recado(t,'Você',pg,500,{z:40,n:Math.floor((t-s.c-.3)/.2)}))+(t>b+.7?em(24,180,O.recado(t,'Claude','6% de desconto, com entrega na sexta.',500,{z:40})):'')))
   +bota(t,{x:960,y:110,w:200,h:150,t0:s.c+.15,de:'dir',dur:.3,sd:5},()=>em(0,0,env(),0,1.150))+bota(t,{x:980,y:330,w:200,h:160,t0:s.c+.25,de:'dir',dur:.3,sd:6},()=>em(0,0,O.pasta(C.am),0,.820))
   +(t>a?fios(t,[[630,300],[760,300],[820,180],[960,176]],C.am,t>a+.3&&t<b+1,t<b?1:-1):'')
   +(t>a&&t<b?em(mist(650,930,suave(u)),mist(300,176,suave(u)),O.lupa(36,'','co')):'')+(t>b&&v<1?em(mist(960,300,v),mist(150,300,v)-Math.sin(v*3.14)*60,peca(corta(200,90,4,2),C.am,`<path d="M20 32h150M20 60h100" stroke="${C.tin}" stroke-opacity=".6" stroke-width="11" stroke-linecap="round"/>`),mist(0,-360,v)):'')
   +(t>c?bota(t,{x:330,y:484,w:400,h:80,g:-3,t0:c,de:'perto',dur:.28,sd:3},()=>tira(og,48,C.am,C.tin,4).s)+risca(t,c+.4,.5,[[700,516],[900,470],[1040,262]],{cor:C.ver,esp:9}):'')+(t>d?certo(t,d,1180,250,44,{esp:20}):''))},
// 3. o que a sua conta enxerga
(t,s)=>{const[sc,tr]=s.d,a=s.q('enxerga',1)-.9,b=s.q('mais')-.2,c=s.q('Porta')-.4,d=s.q('ele',1)-.3;
  return voo(t,[360,334,1.100],[c-.1,760,344,1.040,.9])(esc()+O.madeira(594)
   +bota(t,{x:70,y:250,w:280,h:345,t0:s.c+.02,de:'baixo',dur:.34,sd:3},()=>em(0,0,O.gente({...EU,boca:t<a?4:1,pisca:pisca(t),olha:1}),0,1.120))
   +(t>a?poeTira(t,a,sc,62,430,66,-2,'cima',{cor:C.am})+bota(t,{x:400,y:190,w:240,h:400,t0:a+.15,de:'baixo',dur:.34,sd:4},()=>em(0,0,O.porta(suave(lim((t-a-.5)/.5)),C.fol,'#f3e3b5'),0,1.120)+(t>a+.9?em(66,120,peca(corta(110,140,5,1.500),C.pap,lista(4,i=>`<path d="M16 ${30+i*28}h${[76,60,70,40][i]}" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`),0)):'')):'')+(t>b?certo(t,b,600,180,44,{cor:C.am,esp:18}):'')
   +(t>c?bota(t,{x:740,y:190,w:240,h:400,t0:c,de:'baixo',dur:.34,sd:5},()=>em(0,0,O.porta(0,C.ver),0,1.120)+em(74,150,O.tranca(0),0,1))+poeTira(t,c+.3,tr,62,880,66,2,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>d?bota(t,{x:1030,y:300,w:210,h:170,g:2,t0:d,de:'dir',dur:.32,sd:6},()=>claude(t,200,160,`<path d="M30 40h110M30 74h80" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`))+xis(t,d+.35,1130,390,58,{cor:C.ver,esp:20}):''))},
// 4. um fato, ou um mergulho
(t,s)=>{const[bw,uf,pe,rf]=s.d,a=s.q('Busca')-.45,b=s.q('Pesquisa')-.45,c=s.q('relatório')-.4,f=s.q('frentes')-.5;
  return voo(t,[640,344,1.060],[a,350,336,1.080,.8],[b,930,336,1.080,.9],[s.fim-1,640,344,1.030,.8])(claro()+`<g transform="translate(640 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="#a9cfae"/></g>`
   +(t<a+.2?em(640,320,bota(t,{x:-190,y:-190,w:380,h:380,t0:s.c+.05,t1:a-.05,para:'cima',de:'perto',dur:.3,sd:3},()=>em(190,190,O.globo(170)))):'')
   +(t>a?poeTira(t,a,bw,62,330,66,-2,'cima',{cor:C.am})+em(300,330,bota(t,{x:-120,y:-120,w:240,h:240,t0:a+.1,de:'esq',dur:.32,sd:4},()=>em(120,120,O.globo(100))+em(190+Math.sin(t*3)*16,160,O.lupa(54,'','cw'))))+(t>a+.9?bota(t,{x:380,y:470,w:200,h:90,t0:a+.9,de:'perto',dur:.24,sd:5},()=>tira(uf,58,C.tom,C.pap,4).s):''):'')
   +(t>b?poeTira(t,b,pe,62,930,66,2,'cima',{cor:C.ver,tin:C.pap})+[0,1,2,3].map(i=>{const h=f+i*.16,x=694+i*142;return t>h?bota(t,{x,y:190,w:100,h:110,t0:h,de:'cima',dur:.26,sd:i+3},()=>em(50,50,O.globo(44)))+risca(t,h+.3,.4,[[x+50,300],[mist(x+50,930,.5),340],[930,i%2?380:384]],{cor:C.pet,esp:8,s:i+2}):''}).join('')+(t>c?bota(t,{x:820,y:360,w:240,h:220,t0:c,de:'baixo',dur:.34,sd:7},()=>O.folha(230,210,{linhas:5,y0:54,passo:32,sd:8,x:[0,1,2,3,4].map(i=>txt('['+(i+1)+']',186,60+i*32,22,{cor:C.ver})).join('')}))+poeTira(t,c+.2,rf,46,930,536,-2,'baixo',{cor:C.pap}):''):''))},
// 5. a ordem escondida no e-mail
(t,s)=>{const[or,le]=s.d,b=s.q('escondida')-.4,c=s.q('envie')-.35,d=s.q('leitura')-.4,e=s.q('você')-.45;
  return voo(t,[420,344,1.120],[d-.1,660,344,1.030,.9])(areia()+O.madeira(594)
   +bota(t,{x:120,y:90,w:560,h:480,g:-1,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>O.janela(550,470,{barra:C.ver},em(26,18,env(),0,.420)+`<path d="M116 46h250" stroke="${C.tin}" stroke-width="13" stroke-linecap="round"/><path d="M30 106h460M30 142h420M30 178h380" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/><path d="M30 350h400M30 384h260" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`+(t>b?marca(t,b,18,206,496,116,{cor:'#f0c0b2'}):'')+(t>c?txt(quebra(or,40,470,`700 40px ${TIT}`)[0]||'',30,254,40,{cor:C.ver})+txt(quebra(or,40,470,`700 40px ${TIT}`)[1]||'',30,304,40,{cor:C.ver}):`<path d="M30 244h440M30 292h300" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)))
   +(t<c?poeTira(t,s.q('perigo')-.3,'cuidado',66,838,200,4,'dir',{cor:C.am,t1:c-.1,para:'dir'}):'')
   +(t>c&&t<d+.2?bota(t,{x:560,y:104,w:200,h:130,g:12+Math.sin(t*3)*4,t0:c,t1:d,para:'cima',de:'cima',dur:.28,sd:3},()=>O.disfarce()):'')
   +(t>d?poeTira(t,d,le,50,960,66,2,'cima',{cor:C.am})+bota(t,{x:770,y:190,w:210,h:170,t0:d+.1,de:'dir',dur:.32,sd:6},()=>em(20,30,O.olho(),0,1.150)):'')
   +(t>e?bota(t,{x:950,y:260,w:290,h:335,t0:e,de:'baixo',dur:.36,sd:7},()=>em(0,0,O.gente({...EU,boca:1,pisca:pisca(t),olha:-1}),0,1.120)):''))},
// 6. o pedido que ninguém fez
(t,s)=>{const[po,vn]=s.d,a=s.q('enviar')-.5,b=s.q('não')-.3;
  return voo(t,[560,330,1.120],[b-.2,640,344,1.050,.7])(esc()+O.madeira(594)
   +bota(t,{x:200,y:84,w:680,h:490,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>claude(t,670,480,`<path d="M30 44h360M30 78h280" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`+(t>a?em(30,130,O.recado(t,'Claude',po,600,{z:52}))+em(30,350,O.botao('Aprovar',C.fol,1,C.pap,46))+em(330,350,O.botao('Negar',C.ver,1,C.pap,46)):'')))
   +(t>a+.2?bota(t,{x:900,y:170,w:260,h:210,g:6,t0:a+.2,de:'dir',dur:.32,sd:5},()=>em(0,0,O.pasta(C.am,'',20),0,1.050)):'')+(t>b?poeTira(t,b,vn,58,960,440,-4,'dir',{cor:C.am}):''))},
// 7. três cuidados
(t,s)=>{const L=s.d,h=[s.q('Ligue')-.25,s.q('abra')-.35,s.q('negue')-.35],v=s.q('Vasco')-.4;
  return voo(t,[500,344,1.090],[v-.1,670,344,1.030,.9])(claro()+O.madeira(594)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[410,330,420][i],82+i*116,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:780,y:80,w:180,h:200,t0:s.c+.1,de:'dir',dur:.34,sd:5},()=>O.tomada())+em(mist(700,mist(700,660,.5),0),150,'')+(t>v?bota(t,{x:880,y:250,w:330,h:345,t0:v,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t),0,1.120)):''))}];
CENAS['conectores-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['conectores-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+em(60,280,claude(1,330,280,`<path d="M34 64h220M34 104h250M34 144h160" stroke="${C.fol}" stroke-width="18" stroke-linecap="round"/>`))+em(1030,290,O.tomada(),0,1.240)+em(1000,346,em(-30,0,O.plugue(C.tom,20),0,1),180,0),x:()=>em(300,46,tira('Ligue o Claude',96,C.am,C.tin,4).s,-2)+em(400,182,tira('ao seu mundo',88,C.tom,C.pap,6).s,1.500)};}
