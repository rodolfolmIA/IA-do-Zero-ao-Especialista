// O caderno da Três Colheres vira planilha: primeiro as perguntas, depois as linhas passadas a limpo.
{const nota=(x,y,s,cor=C.tin,z=44)=>mao(s,x,y,z,cor);
CENAS['minierp-exemplo']=[
// 1. dois números para a mesma vitrine
(t,s)=>{const[a,b,q]=s.d,jo=s.q('joana')-.35,ot=s.q('otávio')-.35;
  return voo(t,[640,330,1.120],[jo,640,350,1.030,.9])(O.cozinha()
   +(t<jo+.1?bota(t,{x:350,y:180,w:580,h:390,g:-2,t0:s.c+.03,de:'baixo',dur:.36,sd:3,t1:jo-.15,para:'cima'},()=>em(0,0,O.caderno(nota(108,70,'2 potes')+nota(112,128,'fiado: Lú?')+nota(106,186,'brig. 30,00')+nota(112,238,'farinha')),0,1.380)):'')
   +(t>jo-.1?bota(t,{x:380,y:380,w:520,h:210,t0:jo-.05,de:'baixo',dur:.34,sd:4},()=>O.vitrine(520)):'')
   +(t>jo?bota(t,{x:110,y:236,w:260,h:330,t0:jo,de:'esq',dur:.34,sd:5},()=>em(0,0,O.tres('joana',t,{boca:2,olha:1}),0,1.080))+bota(t,{x:330,y:196,w:220,h:140,t0:jo+.3,de:'baixo',dur:.26,sd:6},()=>O.balao(a,210,76,C.pap,C.tin,'esq')):'')
   +(t>ot?bota(t,{x:914,y:236,w:260,h:330,t0:ot,de:'dir',dur:.34,sd:7},()=>em(0,0,O.tres('otavio',t,{boca:3,olha:-1}),0,1.080))+bota(t,{x:730,y:196,w:220,h:140,t0:ot+.3,de:'baixo',dur:.26,sd:8},()=>O.balao(b,210,76,C.am,C.tin,'dir')):''))
   +(t<jo?poeTira(t,s.c+.35,'o caderno da loja',62,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:jo-.15,para:'cima'}):poeTira(t,ot+.5,q,62,640,26,-1.500,'cima',{cor:C.ver,tin:C.pap}))},
// 2. primeiro as perguntas
(t,s)=>{const L=s.d.flat(),h=[s.q('faça')-.2,s.q('vendemos')-.5,s.q('compramos')-.2],pg=s.q('perguntas')-.4;
  return voo(t,[560,344,1.060],[h[1],640,344,1.030,1])(O.madeira(-400)+O.pedido(t,s,L,t<h[0]-.3?[99,99,99]:h,[C.ver,C.tin,C.tin])
   +bota(t,{x:350,y:226,w:580,h:250,g:-4,t0:s.c+.28,de:'dir',dur:.32,sd:6,t1:pg-.1,para:'dir'},()=>em(0,0,O.planilha([150,150,150],[['','',''],['','',''],['','','']],{h:62}),0,1.060))
   +(t>pg?[0,1,2,3,4].map(i=>bota(t,{x:300+i*138,y:[300,250,310,246,296][i],w:120,h:130,t0:pg+i*.07,de:'baixo',dur:.24,sd:i+8,t1:h[0]-.15+i*.03,para:'cima',mudo:i%2},()=>O.balao('?',118,70,i%2?C.am:C.ver,i%2?C.tin:C.pap,i%2?'dir':'esq'))).join(''):''))},
// 3. quem anota?
(t,s)=>{const[q]=s.d,qm=s.q('quem')-.35,fo=s.q('forno')-.4,ni=s.q('ninguém')-.3,pe=s.q('perdiam')-.6;
  return voo(t,[840,330,1.160],[qm,640,346,1.030,1])(O.cozinha()
   +bota(t,{x:880,y:196,w:320,h:330,t0:s.c+.03,de:'dir',dur:.36,sd:3},()=>O.fogao(t))
   +bota(t,{x:690,y:236,w:250,h:330,t0:s.c+.14,de:'baixo',dur:.34,sd:4},()=>em(0,0,O.tres('joana',t,{boca:1,olha:1}),0,1.060))
   +bota(t,{x:110,y:400,w:520,h:230,t0:s.c+.2,de:'esq',dur:.34,sd:5},()=>em(0,0,O.balcao(4),0,.840))
   +(t>qm?bota(t,{x:170,y:300,w:300,h:200,g:-5,t0:qm,de:'cima',dur:.3,sd:6},()=>em(0,0,O.caderno(t>ni?'':''),0,.620)):'')
   +(t>ni?bota(t,{x:470,y:250,w:130,h:130,t0:ni,de:'cima',dur:.28,sd:7},()=>txt('?',66,120,150,{a:'middle',cor:C.ver})):'')
   +(t>pe?lista(4,i=>salta(t,pe+i*.16,.7,[300+i*34,330],[150+i*150,720],120,()=>em(0,0,txt(['18','30','4','85'][i],0,0,64,{cor:C.ver}))+'',{fica:0,gira:200})):''))
   +(t>qm?poeTira(t,qm+.1,q,76,460,28,-2,'cima',{cor:C.tin,tin:C.am}):'')},
// 4. o caderno passado a limpo
(t,s)=>{const[a,b,c,v,p,i_]=s.d,po=s.q('potes')-.6,ve=s.q('venda')-.3,ca=s.q('caiu')-.6,pe=s.q('perda')-.3,un=s.q('uns')-.4,H=[po,ca,un],R=[[v,ve,C.fol],[p,pe,C.tom],[i_,s.q('reais')+.1,C.tin]];
  return voo(t,[520,338,1.110],[ve,640,346,1.030,1])(O.cortica()
   +bota(t,{x:110,y:170,w:620,h:400,g:-1.500,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>peca(corta(614,394,12,2),C.pap,lista(3,j=>`<path d="M30 ${128+j*116}H584" stroke="${C.cin}" stroke-width="5"/>`)+[a,b,c].map((x,j)=>t>H[j]?mao(x,300,108+j*116,56,C.tin):'').join('')))
   +R.map(([x,k,cor],j)=>t>k?seta(t,k-.05,[730,232+j*116],[776,224+j*116],[822,232+j*116],{cor:C.tin,esp:9})+bota(t,{x:850,y:186+j*116,w:300,h:92,g:[1,-1,2][j],t0:k,de:'dir',dur:.28,sd:j+6},()=>peca(corta(j===2?120:296,88,j+6,1.600),cor,txt(x,j===2?60:148,62,54,{a:'middle',cor:C.pap}))):'').join(''))
   +poeTira(t,s.c+.3,'a limpo',66,640,26,-1.500,'cima',{cor:C.tin,tin:C.am})},
// 5. trinta dividido por dois e cinquenta
(t,s)=>{const[a,b,c]=s.d,tr=s.q('trinta')-.4,dz=s.q('doze')-.4,co=s.q('confirmação')-.5;
  return voo(t,[560,336,1.100],[dz,640,346,1.030,1])(fundo(C.pet,pontos('#2f6a76',-60,-60,44,32,21,8))
   +bota(t,{x:110,y:196,w:560,h:150,g:-1.500,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>peca(corta(554,144,9,2),C.pap,t>tr?txt(a,277,98,76,{a:'middle'}):txt('30 reais = ?',277,98,70,{a:'middle',cor:C.ver})))
   +(t>dz?lista(12,i=>bota(t,{x:130+(i%6)*92,y:376+Math.floor(i/6)*92,w:84,h:84,t0:dz+i*.055,de:'baixo',dur:.2,sd:i+4,mudo:i%3>0},()=>em(42,40,O.brigadeiro(36)))):'')
   +(t>dz+.3?bota(t,{x:730,y:182,w:210,h:180,g:5,t0:dz+.3,de:'dir',dur:.3,sd:20},()=>peca(corta(204,174,14,2),C.am,txt('= '+b,102,118,84,{a:'middle'}))):'')
   +(t>co?bota(t,{x:930,y:250,w:260,h:330,t0:co-.1,de:'dir',dur:.34,sd:21},()=>em(0,0,O.tres('joana',t,{boca:2,olha:-1}),0,1.060))+bota(t,{x:690,y:400,w:260,h:130,t0:co+.15,de:'baixo',dur:.28,sd:22},()=>O.balao(c,250,42,C.pap,C.tin,'dir')):''))
   +poeTira(t,s.c+.35,'a conta à vista',62,420,26,-1.500,'cima',{cor:C.am,tin:C.tin})},
// 6. a pergunta
(t,s)=>{const[p,e,j_]=s.d,id=s.q('ideia')-.3,ju=s.q('juntar')-.3,d=suave(lim((doze(t)-ju)/.8))*70,aba=(n,cor,sd,x)=>peca(corta(360,290,sd,2),C.pap,`<path d="M0 0H358V74H0Z" fill="${cor}"/>`+txt(n,180,52,46,{a:'middle',cor:C.pap})+x);
  return voo(t,[640,336,1.080],[ju,640,344,1.040,.9])(O.cortica()
   +bota(t,{x:170+d,y:180,w:360,h:290,g:-2,t0:s.c+.03,de:'esq',dur:.34,sd:3},()=>aba(p,C.ver,3,em(54,110,O.potinho(),0,.940)+em(200,148,O.fatia(),0,.640)))
   +bota(t,{x:750-d,y:180,w:360,h:290,g:2,t0:s.c+.16,de:'dir',dur:.34,sd:4},()=>aba(e,C.pet,4,lista(3,i=>`<path d="M44 ${130+i*50}H${[300,190,250][i]}" stroke="${[C.fol,C.ver,C.am][i]}" stroke-width="26"/>`)))
   +(t>ju?seta(t,ju,[300,520],[380,560],[500,520],{cor:C.ver,esp:12})+seta(t,ju+.1,[980,520],[900,560],[780,520],{cor:C.ver,esp:12}):''))
   +(t>ju?poeTira(t,ju+.1,j_,72,640,26,-2,'cima',{cor:C.ver,tin:C.pap}):poeTira(t,s.c+.4,'a planilha pronta',60,640,26,-1.500,'cima',{cor:C.tin,tin:C.am,t1:ju-.1,para:'cima'}))},
// 7. uma coluna só
(t,s)=>{const[K,v]=s.d,va=s.q('validade')-.4,ci=s.q('cinco')-.3,di=s.q('anotado')-.3,N=['Bolo de pote','Brigadeiro','Torta','Bolo inteiro','Suco'];
  return voo(t,[560,338,1.100],[va,640,350,1.030,1])(O.quadriculado()
   +bota(t,{x:110,y:180,w:820,h:400,g:-.800,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>O.planilha([270,160,160,180],[K,...N.map((n,i)=>t>ci+i*.16?[n,['4,10','0,85','5,60','38,00','2,30'][i],['9,00','2,50','12,00','85,00','6,00'][i],['15','50','8','1','12'][i]]:['','','',''])],{h:62,z:32,pinta:i=>i===0?C.am:''}))
   +(t>va?bota(t,{x:934,y:180,w:240,h:440,g:1.500,t0:va,de:'dir',dur:.36,sd:8},()=>peca(corta(226,432,15,1.600),'#d9efdf',`<path d="M0 62H226V124H0Z" fill="${C.fol}"/>`+txt(v,113,105,36,{a:'middle',cor:C.pap})+(t>ci?['3 dias','5 dias','2 dias','3 dias','1 dia'].map((x,i)=>t>ci+.1+i*.16?txt(x,113,168+i*62,30,{a:'middle'}):'').join(''):''))):'')
   +(t>di?certo(t,di,1196,540,28,{esp:14}):''))
   +poeTira(t,s.c+.35,'o cadastro',62,400,24,-1.500,'cima',{cor:C.tin,tin:C.am})+(t>va?poeTira(t,va+.2,'só uma coluna nova',52,860,30,1.500,'dir',{cor:C.fol,tin:C.pap}):'')},
// 8. o laboratório
(t,s)=>{const[l,p]=s.d,ba=s.q('conectar')-.5,de=s.q('decida')-.3,si=s.q('simples')-.4;
  return voo(t,[700,336,1.100],[de,640,346,1.030,1])(O.listras('#d9e6e0','#e6efe9')
   +bota(t,{x:120,y:200,w:280,h:360,t0:s.c+.03,de:'esq',dur:.36,sd:3},()=>em(0,0,busto('exemplo',t,0),0,1.040))
   +bota(t,{x:470,y:170,w:690,h:390,g:-1,t0:s.c+.14,de:'dir',dur:.36,sd:4},()=>O.janela?peca(corta(684,384,18,1.600),C.pap,`<path d="M0 0H682V62H0Z" fill="${C.pet}"/>`+txt(l,30,44,36,{cor:C.pap})):'')
   +(t>ba?bota(t,{x:510,y:256,w:600,h:130,t0:ba,de:'baixo',dur:.3,sd:5},()=>O.balao(p,600,44,C.am,C.tin,'esq')):'')
   +(t>de?bota(t,{x:640,y:440,w:220,h:90,t0:de,de:'baixo',dur:.26,sd:6},()=>O.botao('Negar',C.ver,0,C.pap,40))+bota(t,{x:890,y:440,w:220,h:90,t0:de+.12,de:'baixo',dur:.26,sd:7},()=>O.botao('Aprovar',C.cin,0,C.tin,36)):'')
   +(t>si?risca(t,si,.45,laco(736,484,132,62,5),{cor:C.ver,esp:12}):''))
   +poeTira(t,s.c+.4,'você decide',62,640,24,-1.500,'cima',{cor:C.tin,tin:C.am})}];
CENAS['minierp-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'baixo',5:'esq',6:'dir',7:'baixo'};
CENAS['minierp-exemplo'].capa={cena:0,t:s=>s.fim-.2};}
