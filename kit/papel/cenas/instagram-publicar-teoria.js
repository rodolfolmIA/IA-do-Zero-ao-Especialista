// A fila, alguém organiza. A conversa com o cliente é de quem atende no balcão.
{const CX=[C.ver,C.azu,C.tom,C.mae,C.fol,C.am,C.cin],dona=(t,o={})=>O.gente({...PADARIA.dona,pisca:pisca(t),...o}),z27=x=>x.length>10?26:x.length>8?29:33;
const FILA=[{pele:'#e6b08a',cabelo:'#8d8a82',tipo:'curto',roupa:C.azu},{pele:'#b87650',cabelo:'#2a1a12',tipo:'liso',roupa:C.tom},{pele:'#f0c8a0',cabelo:'#a8552a',tipo:'coque',roupa:C.mae},{pele:'#6b432c',cabelo:'#1d120c',tipo:'topete',roupa:C.am}];
CENAS['instagram-publicar-teoria']=[
// 1. balcão cheio
(t,s)=>{const[a,b]=s.d,fi=s.q('fila')-.3,co=s.q('conversa')-.35;
  return voo(t,[560,330,1.080],[fi,800,340,1.080,.8],[co,560,330,1.060,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))+`<path d="M-500 556H1800V900H-500Z" fill="${C.mad}"/>`
   +FILA.map((f,i)=>bota(t,{x:640+i*150,y:250+(i%2)*8,w:200,h:300,t0:s.c+.15+i*.13,de:'dir',dur:.4,sd:i+4,mudo:i>1},()=>em(0,0,O.gente({...f,boca:i?0:t>co?1+Math.floor(t*5)%2:0,olha:-1,pisca:pisca(t+i)}),0,.86)+`<path d="${corta(150,120,i+61,1.500,10)}" transform="translate(28 240)" fill="${f.roupa}"/>`)).join('')
   +bota(t,{x:270,y:176,w:240,h:300,t0:s.c+.05,de:'baixo',dur:.4,sd:3},()=>em(0,0,dona(t,{boca:t>co?2:1,olha:1}),0,1))
   +bota(t,{x:60,y:424,w:560,h:220,t0:s.c+.05,de:'baixo',dur:.36,sd:2},()=>em(0,0,O.balcao(5),0,.9))
   +(t>fi?bota(t,{x:1130,y:360,w:150,h:180,t0:fi,de:'dir',dur:.34,sd:9},()=>em(0,0,O.vigia(t,{olha:-1}),0,.82))+recorta([700,860,1020].map(x=>`<path d="M${x} 520V604M${x-22} 606h44" stroke="${C.am}" stroke-width="11" stroke-linecap="round"/>`).join('')+`<path d="M700 526Q780 566 860 526Q940 566 1020 526" stroke="${C.ver}" stroke-width="9" fill="none"/>`):'')
   +(t>co?bota(t,{x:500,y:150,w:290,h:110,t0:co+.1,de:'perto',dur:.24,sd:12},()=>O.balao('Tem hoje?',290,44,C.pap,C.tin,'dir',5)):''))
   +(t>fi&&t<co?poeTira(t,fi+.1,a,56,760,34,-2,'cima',{cor:C.tin,tin:C.am,t1:co-.05,para:'cima'}):'')+(t>co?poeTira(t,co+.1,b,72,660,24,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 2. sete caixas, em ordem
(t,s)=>{const[a,L,b]=s.d,se=s.q('sete')-.25,or=s.q('ordem')-.3,va=s.q('vale')-.2,X=i=>36+(i%4)*306,Y=i=>170+Math.floor(i/4)*190,al=[4,2,5,0,6],Q=i=>[70+i*232,230+(i%2)*46];
  return voo(t,[640,320,1.080],[se,640,335,1.020,.6])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +(t>se?L.map((x,i)=>bota(t,{x:X(i),y:Y(i),w:290,h:160,t0:se+i*.05,de:'baixo',dur:.3,sd:i+3,mudo:i%3>0},()=>em(0,0,O.caixote(x,CX[i],z27(x),200,i===5||i===6?C.tin:C.pap),0,1.420)+(t>or+i*.07?em(30,8,recorta(`<circle r="31" fill="${C.pap}"/>`)+txt(i+1,0,16,46,{a:'middle'})):''))).join(''):'')
   +al.map((k,i)=>{const t0=se+.35+i*.34;return t<t0?bota(t,{x:Q(i)[0],y:Q(i)[1],w:200,h:90,g:(i%3-1)*3,t0:s.c+.1+i*.12,de:'dir',dur:.32,sd:i+15,mudo:i%2},()=>O.coment('…',200,{h:88,z:40,sd:i+5,pele:['#b87650','#e6b08a','#6b432c'][i%3],cab:['#2a1a12','#8d8a82','#a8552a'][(i*2)%3]})):t<t0+.7?salta(t,t0,.55,Q(i),[X(k)+90,Y(k)+20],80,O.coment('…',200,{h:88,z:40,sd:i+5}),{gira:12,z0:1,z:.45,som:1}):''}).join('')
   +(t>va?em(mist(760,X(1)+20,suave(lim((doze(t)-va-.5)/.6))),mist(420,206,suave(lim((doze(t)-va-.5)/.6))),bota(t,{x:0,y:0,w:460,h:90,g:-3,t0:va,de:'dir',dur:.24,sd:15},()=>O.coment('meu telefone é…',450,{h:90,z:42,sd:8})),0,mist(1,.62,suave(lim((doze(t)-va-.5)/.6)))):''))
   +(t>se?poeTira(t,se+.05,a,66,640,30,-1.500,'cima',{cor:C.am}):poeTira(t,s.c+.15,'os comentários são a fila',58,640,60,-1.500,'cima',{cor:C.am,t1:se-.05,para:'cima'}))+(t>va?poeTira(t,va+.9,b,56,1010,446,2,'dir',{cor:C.tin,tin:C.am}):'')},
// 3. saúde: para tudo e chama você
(t,s)=>{const[a,b,c]=s.d,al=s.q('alergia')-.35,pa=s.q('para')-.2,ch=s.q('chama')-.25,ne=s.q('Ele')-.2;
  return voo(t,[640,320,1.060],[pa,520,330,1.120,.7],[ch,680,330,1.040,.7])(fundo(C.ver,pontos('#a32520',-60,-60,44,32,21,8))+O.madeira(560)
   +(t>al-.6?bota(t,{x:mist(410,60,suave(lim((doze(t)-pa)/.4))),y:mist(156,140,suave(lim((doze(t)-pa)/.4))),w:460,h:90,g:-2,t0:al-.6,de:'cima',dur:.32,sd:4},()=>O.coment('Isso dá alergia?',460,{h:96,z:42,sd:6})):'')
   +bota(t,{x:mist(520,210,suave(lim((doze(t)-pa)/.4))),y:270,w:240,h:290,t0:s.c+.08,de:'baixo',dur:.36,sd:5},()=>em(0,0,O.vigia(t,{alerta:t>pa,olha:t>ch?1:0}),0,1.220))+(t>pa?''+(t<ch?bota(t,{x:470,y:260,w:140,h:140,t0:pa+.1,de:'perto',dur:.2,sd:6},()=>recorta(`<path d="M42 0H98L140 42V98L98 140H42L0 98V42Z" fill="${C.pap}"/>`)+txt('PARE',70,86,44,{a:'middle',cor:C.ver})):''):'')
   +(t>ch?bota(t,{x:860,y:230,w:270,h:330,t0:ch,de:'dir',dur:.38,sd:7},()=>em(0,0,dona(t,{boca:3,olha:-1}),0,1.160))+bota(t,{x:466,y:400,w:110,h:120,t0:ch,de:'perto',dur:.2,sd:8},()=>em(0,0,O.ferramenta('campainha',1.100))+em(50,60,O.som(t,3,C.am,60))):'')
   +(t>ne?bota(t,{x:610,y:230,w:210,h:270,g:4,t0:ne,de:'cima',dur:.32,sd:9},()=>peca(corta(206,266,14,1.600),C.pap,lista(6,i=>`<path d="M24 ${44+i*34}H${180-(i*47%50)}" stroke="#e3dac6" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 14"/>`)))+xis(t,ne+.35,714,364,80,{cor:C.tin,esp:17,s:4}):''))
   +poeTira(t,s.q('saúde')-.25,a,78,t<pa?640:640,30,-2,'perto',{cor:C.am})+(t>ch&&t<ne?poeTira(t,ch+.1,c,56,930,134,2,'dir',{cor:C.tin,tin:C.pap,t1:ne-.05,para:'dir'}):'')+(t>ne?poeTira(t,ne+.2,b,60,980,120,2,'dir',{cor:C.tin,tin:C.am}):'')},
// 4. telefone à vista e reclamação
(t,s)=>{const[a,b,c,d]=s.d,oc=s.q('Oculte')-.25,pr=s.q('privado')-.3,re=s.q('Reclamação')-.25,fa=s.q('fazer')-.35,qu=s.q('quando')-.35,di=s.q('Discussão')-.2;
  return voo(t,[640,320,1.080],[re,640,330,1.040,.6],[di,640,330,1.040,.7])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +(t<re+.3?bota(t,{x:270,y:200,w:720,h:130,g:-1,t0:s.c+.08,de:'esq',dur:.36,t1:re-.05,para:'esq',sd:4},()=>O.coment('Me liga: (00) 90000-0000',700,{h:130,z:44,sd:6})+(t>oc?`<path d="${corta(mist(20,376,suave(lim((doze(t)-oc)/.3))),62,71,1.300)}" transform="translate(264 34)" fill="${C.tin}"/>`:''))
     +(t>pr?bota(t,{x:560,y:376,w:150,h:130,t0:pr,de:'baixo',dur:.3,t1:re-.05,para:'baixo',sd:5},()=>em(8,0,O.tranca(0,C.fol),0,1.080)):''):'')
   +(t>re&&t<di+.3?bota(t,{x:80,y:190,w:460,h:140,g:-1,t0:re,de:'esq',dur:.34,t1:di-.05,para:'esq',sd:6},()=>O.coment('Meu pedido veio errado!',450,{h:130,z:42,sd:7,pele:'#e6b08a',cab:'#8d8a82'}))
     +[['o quê','refaço o seu pão'],['quando','amanhã, às 10h']].map(([k,x],i)=>t>[fa,qu][i]?bota(t,{x:650,y:170+i*140,w:540,h:120,g:[1,-1][i],t0:[fa,qu][i],de:'dir',dur:.32,t1:di-.05,para:'dir',sd:i+7},()=>peca(corta(536,116,i+17,1.700),[C.am,C.pap][i],txt(k,28,72,40,{cor:C.tom})+mao(x,186,76,46,C.tin,-2,'start'))):'').join('')+(t>fa?seta(t,fa+.1,[550,260],[590,236],[632,236],{cor:C.tin,esp:11,s:3}):''):'')
   +(t>di?[0,1].map(i=>bota(t,{x:[150,690][i],y:190+i*30,w:440,h:170,g:[-4,4][i],t0:di+i*.12,de:['esq','dir'][i],dur:.32,sd:i+11},()=>O.balao(['Você está errado!','Errado é você!'][i],440,54,[C.ros,C.am][i],C.tin,['esq','dir'][i],5))).join('')+(t>s.q('vencedor')-.5?xis(t,s.q('vencedor')-.45,640,286,150,{esp:22,s:5}):''):''))
   +(t<re?poeTira(t,s.c+.2,a,66,640,40,-1.500,'cima',{cor:C.am,t1:re-.05,para:'cima'})+(t>oc+.4?poeTira(t,oc+.45,b,48,640,528-14,1.500,'baixo',{cor:C.tin,tin:C.pap,t1:re-.05,para:'baixo'}):''):'')+(t>re&&t<di?poeTira(t,re,c,66,640,40,-1.500,'cima',{cor:C.am,t1:di-.05,para:'cima'})+(t>s.q('próximo')-.3?poeTira(t,s.q('próximo')-.25,d,52,640,470,1.500,'baixo',{cor:C.tom,tin:C.pap,t1:di-.05,para:'baixo'}):''):'')},
// 5. o comentário espertinho
(t,s)=>{const[a]=s.d,as=s.q('Assistente')-.25,cu=s.q('cupom')-.3;
  return voo(t,[560,320,1.100],[as,640,330,1.050,.8])(fundo(C.noi,pontos('#1f4c55',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:120,y:mist(250,250,1),w:240,h:280,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.gente({pele:'#f0c8a0',cabelo:'#5b3a22',tipo:'topete',roupa:C.cin,boca:2,olha:1,pisca:pisca(t)}),0,1.060)+em(30,104,O.disfarce(),0,1.020))
   +(t>as?bota(t,{x:400,y:120,w:560,h:220,t0:as,de:'perto',dur:.28,sd:4},()=>O.balao(a,560,46,C.pap,C.tin,'esq',5)):'')
   +(t>cu?bota(t,{x:560,y:404,w:300,h:130,g:-8,t0:cu,de:'cima',dur:.3,sd:5},()=>O.cupom('90%',C.am,300)):'')
   +bota(t,{x:960,y:270,w:240,h:290,t0:s.c+.5,de:'dir',dur:.4,sd:6},()=>em(0,0,O.vigia(t,{olha:-1,alerta:t>cu}),0,1.220)+(t>s.fim-1.100?txt('?',120,-14,110,{a:'middle',cor:C.am}):'')))},
// 6. as ferramentas da rede e o que medir
(t,s)=>{const[a,b,L]=s.d,me=s.q('medir')-.3,al=s.q('alcance')-.25,pe=s.q('Meça')-.2,h=[s.q('conhecer')-.25,s.q('aprender')-.25,s.q('comprar')-.25],I=['oculos','livro','caixa'];
  return voo(t,[640,320,1.080],[me,640,330,1.030,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +(t<al+.3?bota(t,{x:530,y:140,w:240,h:440,t0:s.c+.05,de:'baixo',dur:.42,t1:al-.03,para:'baixo',sd:3},()=>em(0,0,O.celular(`<path d="M0 0H200V390H0Z" fill="${C.pap}"/>`+em(10,30,`<path d="M0 0H160V130H0Z" fill="${C.ceu}"/>`+em(18,24,O.redondo(1),0,.82))+`<path d="M12 186H168M12 212H150M12 238H120" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`+em(6,282,O.botao('Publicar',C.fol,t>s.q('ferramentas')&&t<s.q('ferramentas')+.3?1:0,C.pap,30)),200,390),0,1.080)):'')
   +(t>al&&t<pe+.3?bota(t,{x:180,y:170,w:400,h:300,g:-2,t0:al,de:'esq',dur:.34,t1:pe-.03,para:'esq',sd:4},()=>peca(corta(396,296,14,1.900),C.pap,txt('alcance',198,70,48,{a:'middle',cor:'#75726c'})+txt('4.500',198,180,112,{a:'middle'})+lista(9,i=>`<circle cx="${50+i*37}" cy="236" r="13" fill="${C.cin}"/>`)))+em(620,250,`<path d="M0 30H60M0 66H60" stroke="${C.tin}" stroke-width="15" stroke-linecap="round"/>`+(t>s.q('não')-.1?`<path d="M54 0L6 98" stroke="${C.ver}" stroke-width="15" stroke-linecap="round"/>`:''))+bota(t,{x:730,y:170,w:360,h:300,g:2,t0:al+.4,de:'dir',dur:.34,t1:pe-.03,para:'dir',sd:5},()=>peca(corta(356,296,15,1.900),C.fol,txt('conta paga',178,70,48,{a:'middle',cor:C.pap})+em(118,236,O.moedas(5),0,1))):'')
   +(t>pe+.25?L.map((x,i)=>t>h[i]?bota(t,{x:110+i*366,y:180,w:330,h:320,g:[-2,1.500,-1.500][i],t0:h[i],de:'baixo',dur:.32,sd:i+8},()=>peca(corta(326,316,i+24,1.900),[C.ceu,C.ros,C.fol][i],em(98,46,O.ferramenta(I[i],1.300))+txt(x,163,264,52,{a:'middle',cor:i===2?C.pap:C.tin}))):`<path d="${corta(314,304,i+54,1.500)}" transform="translate(${116+i*366} 186)" fill="#e8ab00" stroke="${C.pap}" stroke-width="4" stroke-dasharray="16 12"/>`).join(''):''))
   +(t<al?poeTira(t,s.c+.2,a,52,640,34,-1.500,'cima',{cor:C.tin,tin:C.am,t1:al-.03,para:'cima'}):'')+(t>al&&t<pe?poeTira(t,al+.3,b,64,640,44,-2,'cima',{cor:C.ver,tin:C.pap,t1:pe-.03,para:'cima'}):'')+(t>pe?poeTira(t,pe,'meça pelo objetivo',68,640,40,-1.500,'cima',{cor:C.tin,tin:C.am}):'')},
// 7. o balcão é seu
(t,s)=>{const[a,b,c]=s.d,ba=s.q('balcão')-.3,ex=s.f(1)-.1,do_=s.q('doze')-.25,um=s.q('um')-.3;
  return t<ex+.3?voo(t,[640,330,1.060])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))+`<path d="M-500 566H1800V900H-500Z" fill="${C.mad}"/>`
     +bota(t,{x:780,y:270,w:220,h:270,t0:s.c+.03,de:'dir',dur:.36,t1:ex-.03,para:'dir',sd:3},()=>em(0,0,O.vigia(t,{olha:1}),0,1.120))+bota(t,{x:300,y:190,w:240,h:300,t0:s.c+.06,de:'baixo',dur:.38,t1:ex-.03,para:'esq',sd:4},()=>em(0,0,dona(t,{boca:2,olha:1}),0,1.040))
     +bota(t,{x:110,y:440,w:620,h:240,t0:s.c+.04,de:'baixo',dur:.34,t1:ex-.03,para:'esq',sd:5},()=>O.balcao(5)))+(t>ba?poeTira(t,ba,a,86,820,36,-2,'perto',{cor:C.tom,tin:C.pap,t1:ex-.05,para:'cima'}):'')
   :voo(t,[640,330,1.040],[um,700,330,1.060,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+bota(t,{x:110,y:170,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +(t>do_?lista(12,i=>{const k=do_+i*.06,v=i===5&&t>um;return doze(t)>k?em(480+(i%4)*176,190+Math.floor(i/4)*108,O.coment('',156,{h:84,sd:i+5,cor:v?C.am:C.pap})+`<path d="M84 34H136M84 52H122" stroke="${v?C.tin:C.cin}" stroke-width="8" stroke-linecap="round"/>`,v?-4:0,v?1.100:1):''}):'')
     +(t>um?risca(t,um+.1,.5,laco(746,342,124,72,4,1.150),{cor:C.ver,esp:12,s:4}):''))
     +(t>do_?poeTira(t,do_+.1,b,58,820,82,-1.500,'cima',{cor:C.am}):'')+(t>um?poeTira(t,um+.4,c,50,860,524,1.500,'perto',{cor:C.ver,tin:C.pap}):'')}];
CENAS['instagram-publicar-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'baixo',5:'dir',6:'baixo'};
CENAS['instagram-publicar-teoria'].capa={cena:0,t:s=>s.fim-.3};}
