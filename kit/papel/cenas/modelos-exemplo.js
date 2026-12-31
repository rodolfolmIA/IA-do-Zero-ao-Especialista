// Três contratos, uma decisão: a multa escondida, o esforço que sobe e a conta das moedas.
CENAS['modelos-exemplo']=[
// 1. um dos três esconde uma multa
(t,s)=>{const[a,b,c,mu,per]=s.d,h=s.q('Três')-.35,es=s.q('esconde')-.3,m=s.q('multa')-.15,as=s.q('assinar')-.55,X=[130,500,870],lx=t<m-.1?mist(180,560,suave(lim((t-es)/.5))):mist(560,1000,suave(lim((t-m+.1)/.4)));
  return voo(t,[640,320,1.02],[m,760,330,1.07,.8],[as,900,330,1.12,.8])(fundo(C.mad)+O.madeira(-240)
   +[a,b,c].map((x,i)=>bota(t,{x:X[i],y:90,w:260,h:340,g:[-5,2,4][i],z:1.18,t0:h+i*.16,de:['esq','cima','dir'][i],sd:i+3},()=>O.contrato(x,{sd:i+4,linhas:6}))).join('')
   +(t>es-.05?bota(t,{x:lx-100,y:180,w:200,h:200,t0:es-.05,de:'dir',dur:.3,sd:2},em(100,100,O.lupa(112,`<rect x="-120" y="-120" width="240" height="240" fill="${C.pap}"/>`+(t>m+.25?mao(mu,0,20,70,C.ver,-4):[0,1,2].map(i=>`<path d="M-90 ${-36+i*38}H80" stroke="${C.cin}" stroke-width="18"/>`).join(''))))):'')
   +(t>as?bota(t,{x:872,y:398,w:240,h:250,t0:as,de:'baixo',dur:.36,sd:5},()=>recorta(O.escreve('#8a5535',C.azu,C.tin))):''))
   +(t>as?poeTira(t,as+.2,per,60,330,500,-2,'esq'):'')},
// 2. o pedido em três peças
(t,s)=>{const[mod,esf,tar,tx,form,c1,c2,c3,c4,pro,cl]=s.d,op=s.q('Opus')-.2,h=[s.q('tarefa')-.2,s.q('formato')-.2,s.q('prova')-.2],k=['preço','prazo','multa','reajuste'].map(p=>s.q(p)-.12);
  const cart=(i,x,y,w,hh,t0,de,g,tit,cor,d)=>bota(t,{x,y,w,h:hh,g,t0,de,dur:.38,sd:i+4},()=>peca(corta(w,hh,i+30,2),C.pap,`<path d="${corta(w,58,i+40,1.4)}" fill="${cor}"/>`+txt(tit,24,42,38,{cor:i===1?C.tin:C.pap})+d(),0)+fita(w/2,0,[-3,3,-2][i]));
  return voo(t,[640,316,1.02],[h[0]-.1,652,316,1,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,42,32,21,8))
   +bota(t,{x:54,y:64,w:300,h:470,t0:s.c+.1,de:'esq',sd:3},()=>peca(corta(300,470,21,2.2),C.pet,txt(mod,150,84,62,{a:'middle',cor:C.am})+[0,1,2,3,4].map(i=>`<path d="M96 ${410-i*62}h${t>op+.4&&i===1?108:72}" stroke="${t>op+.4&&i===1?C.am:'#3c727c'}" stroke-width="${t>op+.4&&i===1?16:9}" stroke-linecap="round"/>`).join('')+`<path d="M60 430V150" stroke="${C.noi}" stroke-width="16" stroke-linecap="round"/><circle cx="60" cy="${n1(410-62*suave(lim((doze(t)-op-.2)/.4)))}" r="23" fill="${C.tom}" stroke="${C.pap}" stroke-width="4"/>`+(t>op+.5?txt(esf,214,338,36,{a:'middle',cor:C.am}):''),0))
   +cart(0,404,44,400,220,h[0],'cima',-1.6,tar,C.tom,()=>quebra(tx,38,350,`600 38px ${LEG}`).map((l,i)=>txt(l,24,112+i*48,38,{f:'l'})).join(''))
   +cart(1,846,60,390,286,h[1],'dir',1.6,form,C.ceu,()=>[c1,c2,c3,c4].map((x,i)=>{const q=t>k[i];return`<path d="M${22+(i%2)*176} ${74+(i>>1)*100}h168v88h-168z" fill="${q?[C.am,C.ros,C.tom,'#b9d3a6'][i]:'#efe6d3'}" stroke="${C.tin}" stroke-width="3"/>`+(q?txt(x,106+(i%2)*176,130+(i>>1)*100,36,{a:'middle',cor:i===2?C.pap:C.tin}):'')}).join(''))
   +cart(2,560,316,400,246,h[2],'baixo',2,pro,C.fol,()=>em(30,84,O.ferramenta('lupa',1.3))+quebra(cl,38,200,`600 38px ${LEG}`).map((l,i)=>txt(l,172,122+i*46,38,{f:'l'})).join('')))},
// 3. a tabela pulou um anexo; sobe só o esforço
(t,s)=>{const[cab,lin,an,tm,med,alt,pc]=s.d,bo=s.q('boa')-.15,pu=s.q('pulou')-.25,tr=s.q('Troco')-.15,na=s.q('não')-.1,su=s.q('Subo')-.2,al=s.q('Alto')-.2,ap=s.q('aparece')-.2,tp=s.q('trinta')-.15;
  const col=[190,160,140,178],W=O.larguraPlanilha(col);
  return voo(t,[560,316,1.03],[pu,700,316,1.03,.8],[su-.1,780,330,1.03,.8],[ap,590,316,1.08,.8])(fundo(C.ceu,pontos('#fff',-80,-60,44,32,21,8)+`<path d="${corta(3000,500,75,3)}" transform="translate(-900 540)" fill="#7fb0b9"/>`)
   +bota(t,{x:60,y:70,w:W,h:300,g:-1,t0:s.c+.05,de:'esq',sd:4},()=>O.planilha(col,[cab,...lin.map((l,i)=>i===2&&t>tp?[l[0],l[1],pc,l[3]]:l)],{cab:0,h:74,z:33,pinta:(i,j)=>i===0?C.mar:i===3&&j===2?(t>tp?C.am:t>pu?'#f6c9bd':0):0})+(t>bo&&t<pu?certo(t,bo,W-60,-6,36,{esp:15,s:3}):''))
   +bota(t,{x:850,y:86,w:260,h:340,z:.84,g:t>ap?4:9,t0:pu,de:'dir',dur:.44,sd:6},()=>O.contrato(an,{sd:7,linhas:5,x:t>pu+.5&&t<ap?mao('?',212,262,110,C.ver,8):t>ap+.1?marca(t,ap+.1,20,144,210,34)+txt(pc,130,172,34,{a:'middle'}):''}))
   +(t>tr&&t<su+.1?bota(t,{x:300,y:398,w:460,h:110,g:-2,t0:tr,de:'baixo',dur:.32,t1:su-.1,para:'baixo',sd:5},()=>{const r=tira(tm,60,C.pap,C.tin,5);return r.s})+xis(t,na,540,440,70,{esp:20,s:4,t1:su-.1}):'')
   +bota(t,{x:300,y:404,w:520,h:140,g:1,t0:su,de:'baixo',dur:.36,sd:7},()=>{const q=suave(lim((doze(t)-al)/.4));return peca(corta(520,136,8,2),C.pet,`<path d="M60 58H460" stroke="${C.noi}" stroke-width="18" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<circle cx="${60+i*100}" cy="58" r="9" fill="#3c727c"/>`).join('')}<circle cx="${n1(160+100*q)}" cy="58" r="25" fill="${C.tom}" stroke="${C.pap}" stroke-width="4"/>`+txt(med,160,118,34,{a:'middle',cor:q<.5?C.am:'#7fa6ad'})+txt(alt,260,118,34,{a:'middle',cor:q>=.5?C.am:'#7fa6ad'}),0)})
   +(t>tp+.1?risca(t,tp+.1,.6,laco(60+46+190+160+70,70+74*3+37,92,48,5,1.4),{cor:C.ver,esp:11,s:4}):''))},
// 4. cinco anos sem caminho marcado: conte a intenção
(t,s)=>{const[per,fa,int,pas]=s.d,an=s.q('estratégia')-.1,na=s.f(1)-.1,fb=s.q('Fable')-.2,it=s.q('intenção')-.25,ps=s.q('passo')-.15,qm=s.q('Quem')-.05,q=lim((doze(t)-qm-.1)/1.2);
  const cam_=[[190,480],[330,420],[430,470],[590,380],[720,420],[860,300],[1010,250]],n=q*(cam_.length-1),i0=Math.min(cam_.length-2,Math.floor(n)),f=n-i0,bx=t<qm?190:mist(cam_[i0][0],cam_[i0+1][0],f),by=t<qm?480:mist(cam_[i0][1],cam_[i0+1][1],f);
  return voo(t,[640,320,1.02],[fb-.2,560,340,1.05,.8],[qm,700,330,1.02,1])(fundo('#4f9aa6',[0,1,2,3,4,5,6,7].map(i=>reta(`M-600 ${30+i*92}${lista(24,k=>`q36 ${k%2?16:-16} 72 0`)}`,'#61a9b4',8,`transform="translate(${n1(Math.sin(Math.floor(t*5)*.5+i)*9)} 0)"`)).join(''))
   +poeTira(t,s.c+.2,per,60,640,30,-1.6,'cima',{t1:it-.1,para:'cima'})
   +[1,2,3,4,5].map((n,i)=>bota(t,{x:150+i*206,y:138,w:130,h:140,z:.9,g:[-3,2,-2,3,-1][i],t0:an+i*.13,de:'cima',dur:.3,t1:it-.1,para:'cima',sd:i+4,mudo:i%2},()=>O.calendario(String(n),C.ver,64))).join('')
   +em(960,400,O.bussola(Math.sin(t*2.1)*46),0,t>fb?.001:.95)
   +(t>na&&t<fb?poeTira(t,na+.2,'?',150,560,330,4,'perto',{cor:C.pap,t1:fb-.05,para:'baixo'}):'')
   +bota(t,{x:bx-102,y:by-190,w:204,h:198,t0:fb,de:'esq',dur:.5,sd:4},()=>em(0,Math.sin(Math.floor(t*6)*.6)*5,O.barco(t),0,.6))
   +(t>fb?poeTira(t,fb+.2,fa,60,330,t>it-.1?90:180,-2,'cima',{cor:C.tin,tin:C.pap}):'')
   +bota(t,{x:880,y:60,w:330,h:190,g:2,t0:it,de:'dir',dur:.36,sd:6},()=>recorta(`<path d="M116 86h12v120h-12z" fill="${C.mae}"/>`)+em(0,0,tira(int,56,C.am,C.tin,8).s))
   +bota(t,{x:560,y:110,w:250,h:240,g:-4,t0:ps,de:'cima',dur:.34,t1:qm+.1,para:'baixo',sd:7},()=>O.folha(250,220,{sd:4,linhas:0,x:[1,2,3].map((n,i)=>txt(n+'.',24,104+i*42,34)+`<path d="M66 ${94+i*42}h${[140,110,130][i]}" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`).join('')+txt(pas,24,54,36)})+xis(t,ps+.35,125,120,86,{esp:18,s:3}))
   +(t>qm?risca(t,qm+.1,1.2,cam_,{cor:C.pap,esp:10,s:5}):'')+xis(t,qm+1.2,1010,232,24,{esp:12,cor:C.ver,s:6}))},
// 5. a conta das moedas
(t,s)=>{const[tit,av,o1,f1,o3,pr]=s.d,h=[s.q('Opus')-.3,s.q('Fable')-.3,s.q('Opus',1)-.4],v=[s.q('seis')-.15,s.q('doze')-.15,s.q('dezoito')-.15],pt=s.q('custo',1)-.15,N=[6,12,18],X=[190,580,970];
  return voo(t,[640,316,1.02],[h[0]-.1,600,322,1.03,.8],[h[2]-.1,650,312,1,.9])(fundo(C.pet,pontos('#285f6a',-60,-60,42,30,21,8))+O.madeira(470,C.mad)
   +poeTira(t,s.c+.15,tit,62,t<h[0]-.1?640:250,t<h[0]-.1?150:26,-2,'cima')
   +(t>s.q('Imagine')?poeTira(t,s.q('valores')-.2,av,40,t<h[0]-.1?640:650,t<h[0]-.1?262:34,1.2,'baixo',{cor:C.pap}):'')
   +N.map((n,i)=>{const k=t<h[i]?0:Math.min(n,Math.ceil(lim((doze(t)-h[i]-.1)/(.35+n*.045))*n));for(let j=0;j<Math.min(5,n);j++)ev(h[i]+.15+j*.13,'clique');return(k?em(X[i]-60,462,i===2?O.moedas(k).replace(/$/,[6,12].map(z=>k>z?`<path d="M-26 ${-z*17-2}H146" stroke="${C.pap}" stroke-width="5" stroke-dasharray="12 9"/>`:'').join('')):O.moedas(k)):'')+(t>h[i]?poeTira(t,h[i]+.1,[o1,f1,o3][i],38,X[i],478,[-1.5,1.5,-1][i],'baixo',{cor:C.tin,tin:C.pap}):'')+(t>v[i]?poeTira(t,v[i],'R$ '+n,54,X[i],462-n*17-118,[2,-2,1.5][i],'perto',{cor:i===1&&t>pt?C.fol:C.am,tin:i===1&&t>pt?C.pap:C.tin}):'')}).join('')
   +(t>pt?risca(t,pt+.1,.8,laco(580,330,150,190,8,1.4),{cor:C.am,esp:13,s:5})+poeTira(t,s.q('tarefa')-.15,pr,50,322,150,-3,'esq',{cor:C.tom,tin:C.pap}):''))},
// 6. três degraus
(t,s)=>{const l=s.d,h=[s.q('Peça')-.2,s.q('Suba')-.2,s.q('Fable')-.35],Y=[430,296,162],X=[60,390,720],k=h.filter(x=>t>=x).length,P=[[-40,560],[180,430],[540,296],[1010,162]];
  return voo(t,[600,316,1.02],[h[2]-.1,680,306,1.02,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,42,32,21,8)+`<path d="${corta(3000,400,76,3)}" transform="translate(-900 560)" fill="${C.pap}" opacity=".5"/>`)
   +[2,1,0].map(i=>bota(t,{x:X[i],y:Y[i],w:560,h:500,t0:h[i],de:'baixo',dur:.36,sd:i+4},()=>peca(corta(560,600,i+44,2),[C.pap,C.ceu,C.tom][i],txt(l[i],26,66,46,{cor:i===2?C.pap:C.tin})+em([116,104,190][i],[86,94,92][i],[()=>O.ferramenta('lupa',1.15),()=>O.ferramenta('escada',1.2),()=>em(70,86,O.bussola(Math.sin(t*2)*40),0,.86)][i]()),0))).join('')
   +h.map((x,i)=>t>=x+.15&&t<x+.6?salta(t,x+.15,.42,P[i],P[i+1],110,em(-46,-144,O.peao(C.azu),0,1.32),{fica:0}):'').join('')+(t>=h[0]+.6?(()=>{const n=h.filter(x=>t>=x+.57).length;return h.some(x=>t>=x+.15&&t<x+.57)?'':em(P[n][0]-46,P[n][1]-144,O.peao(C.azu),0,1.32)})():''))}];
CENAS['modelos-exemplo'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
CENAS['modelos-exemplo'].capa={cena:0,t:s=>s.q('multa')+.35,x:()=>{const r=tira('Quem esconde a multa?',76,C.am,C.tin,9);return em(640-r.w/2,560,r.s,-2)}};
