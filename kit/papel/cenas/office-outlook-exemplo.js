// Do e-mail à proposta em 18 minutos: um cronômetro no canto acompanha o pedido do hotel até o avião de papel.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const aviao=(cor=C.pap)=>recorta(`<path d="M0 46Q10 30 40 34L120 40L78 0H104L172 42Q206 44 216 58Q206 70 172 72L104 112H78L120 76L44 80L20 104H2L14 66Z" fill="${cor}"/>`),
 // cronômetro com os minutos no meio
 crono=(m,r=64)=>{const a=m/60*6.2832,x=Math.sin(a)*(r-16),y=-Math.cos(a)*(r-16);return recorta(`<path d="M${n1(-r*.2)} ${n1(-r*1.300)}H${n1(r*.2)}V${-r+6}H${n1(-r*.2)}Z" fill="${C.cin}"/><circle r="${r}" fill="${C.tom}"/>`)+`<circle r="${n1(r*.84)}" fill="${C.pap}"/>`+(m>.3?`<path d="M0 0V${-(r-16)}A${r-16} ${r-16} 0 0 1 ${n1(x)} ${n1(y)}Z" fill="${C.am}"/>`:'')+txt(String(Math.floor(m)),0,r*.3,r*.84,{a:'middle'})},
 IT=[()=>recorta(`<path d="M34 0H66V22H34Z" fill="${C.tom}"/><path d="M28 24H72Q100 40 100 74V170Q100 184 86 184H14Q0 184 0 170V74Q0 40 28 24Z" fill="${C.ceu}"/>`)+`<path d="M8 86H92V140H8Z" fill="${C.pap}"/>`,
  ()=>recorta(`<path d="M0 20L20 0H130V160H0Z" fill="${C.fol}"/>`)+`<path d="M0 20H112V160H0Z" fill="#6d9a72"/><circle cx="56" cy="92" r="36" fill="${C.pap}"/>`,
  ()=>recorta(`<path d="M0 14Q0 0 14 0H126Q140 0 140 14V46H0Z" fill="${C.fol}"/><path d="M0 46H140V86Q140 100 126 100H14Q0 100 0 86Z" fill="${C.am}"/>`),
  ()=>recorta(`<path d="M18 170V104L2 62Q-4 46 10 42Q20 40 26 54L34 74V16Q34 2 46 2Q58 2 58 16V62L62 8Q64-4 76-2Q88 0 87 12L84 62L96 20Q100 8 111 12Q122 16 119 28L108 72V120L102 170Z" fill="${C.ros}"/>`),
  ()=>recorta(`<path d="M0 10Q40-8 76 10T150 8L144 112Q108 128 74 112T4 116Z" fill="${C.pap}"/>`)+`<path d="M14 36Q74 24 138 36M14 92Q74 80 138 92" stroke="${C.tom}" stroke-width="8" fill="none"/>`,
  ()=>recorta(`<path d="M20 26Q66 50 112 26L132 150Q66 172 0 150Z" fill="${C.tin}"/><path d="M40 30L30 0L66 16L102 0L92 30Z" fill="#3a3a44"/>`)],
 TAM=[[100,184],[130,160],[140,100],[120,170],[150,120],[132,164]],item=(i,l)=>{const[w,h]=TAM[i],z=Math.min(l/w,l/h);return em((l-w*z)/2,(l-h*z)/2,e2(IT[i](),z))},
 QTD=['100','50','200','80','150','100'],PRE=['12,00','6,00','2,00','10,00','6,00','14,00'],
 hotel=()=>e2(O.predio(C.ros,4),.800)+em(-22,-26,tira('Hotel Mirante',40,C.pet,C.pap,5).s,-2),
 colina=`<path d="M560 700Q760 420 1000 390T1420 470Q1560 510 1680 700Z" fill="${C.fol}"/><path d="M420 700Q640 540 900 560T1420 600Q1560 620 1640 700Z" fill="#7d9a6c"/>`,
 // a tabela do pedido. q, p = quantas linhas já têm quantidade e preço
 tab=(q,p,desc='',cheia=1)=>peca(corta(620,486,12,1.600),C.pap,`<path d="M0 0H620V58H0Z" fill="${C.fol}"/>`+[['item',30],['quantidade',160],['preço',450]].map(([x,a])=>txt(x,a,42,38,{cor:C.pap})).join('')+lista(6,i=>{const y=58+i*58;return`<path d="M0 ${y}H620V${y+58}H0Z" fill="${i%2?C.pap:'#e5ecdb'}"/>`+em(34,y+5,item(i,48))+(i<q?txt(QTD[i],300,y+44,44,{a:'middle'}):'')+(i<p?txt(PRE[i],590,y+44,44,{a:'end'}):'')})+`<path d="M0 406H620" stroke="${C.tin}" stroke-width="5"/>`+txt('desconto',30,464,48)+(desc?em(430,416,tira(desc,50,C.am,C.tin,4).s,-2):cheia?`<path d="M440 420h150v52h-150z" fill="none" stroke="${C.ver}" stroke-width="6" stroke-dasharray="14 10"/>`:''));
CENAS['office-outlook-exemplo']=[
// 1. o pedido desce do hotel; três arquivos abertos; tempo correndo
(t,s)=>{const L=s.d,pe=s.q('pediu')-.5,dz=s.q('doze')-.45,qn=s.q('até')-.35,ab=s.q('Abri')-.5,F=[s.q('três')-.35,s.q('três')-.15,s.q('três')+.05],ma=s.q('marquei')-.2,qt=s.q('Quanto')-.35,X=1280;if(t>ma)ev(ma,'clique',.8);
  return claro()+voo(t,[900,300,1.150],[pe+.1,640,344,1.035,.9],[ab,X+620,344,1.035,.9])(O.morros(560,'#b9cdb0',4,3500,-500)+colina+em(900,110,hotel())
   +O.madeira(604)+em(1500,0,O.madeira(604))
   +bota(t,{x:60,y:300,w:280,h:310,t0:-9,sd:5},()=>quem(t,'exemplo',1.020))
   +salta(t,pe,1.100,[930,250],[420,470],190,()=>O.envelope(C.am,1.150),{gira:-360})
   +poeTira(t,dz,L[0],92,360,60,-2,'cima',{cor:C.tom,tin:C.pap})+poeTira(t,qn,L[1],76,420,188,2,'esq',{cor:C.pap})
   +em(X,0,em(50,300,quem(t,'exemplo',1.020))+[['e-mail',C.azu],['preços',C.fol],['modelo',C.pet]].map(([x,c],i)=>bota(t,{x:380+i*214,y:[236,216,236][i],w:200,h:250,g:[-4,1,5][i],t0:F[i],de:'baixo',dur:.28,sd:i+3},()=>O.janela(196,240,{barra:c,sd:80+i},txt(x,98,60,50,{a:'middle'})+lista(3,k=>`<path d="M26 ${96+k*32}h${[140,110,130][k]}" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`)))).join('')
     +bota(t,{x:1030,y:230,w:220,h:280,t0:ma-.35,de:'cima',dur:.3,sd:6},()=>em(100,160,crono(t>ma?lim((t-ma)/2)*2.400:0,96),t>ma&&t<ma+.3?Math.sin(t*60)*6:0))+poeTira(t,qt,L[2],80,600,62,-1.500,'cima',{cor:C.am})))},
// 2. seis itens e uma dúvida
(t,s)=>{const L=s.d,re=s.q('resumo')-.35,se=s.q('Seis')-.4,du=s.q('dúvida')-.5,vi=s.q('visto')-.5,an=s.q('Anotei')-.45,k=suave(lim((t-re)/.5)),h=mist(470,210,k);
  return areia()+voo(t,[400,344,1.080],[se-.1,640,344,1.035,.7])(O.madeira(604)+em(1180,130,crono(2+lim((t-s.c)/8)*3,60))
   +em(60,104,peca(corta(390,Math.round(h),8,2),C.pap,`<path d="M0 0H390V56H0Z" fill="${C.azu}"/>`+txt('Hotel Mirante',24,40,38,{cor:C.pap})+(k<.5?lista(12,i=>`<path d="M28 ${92+i*30}h${[330,310,340,290,325,300,335,280,320,340,300,180][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`):lista(2,i=>`<path d="M28 ${92+i*34}h${[330,250][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)+(t>du?`<path d="M20 148h${n1(350*lim((t-du-.3)/.4))}v46h-${n1(350*lim((t-du-.3)/.4))}z" fill="#ffe083"/>`:'')+txt('entrega no sábado?',28,184,38,{f:'l',cor:t>du?C.ver:C.cin}))))
   +[0,1,2,3,4,5].map(i=>bota(t,{x:510+(i%3)*190,y:190+(i/3|0)*200,w:176,h:186,g:[-3,2,-2,3,-2,2][i],t0:se+i*.09,de:'perto',dur:.24,sd:i+2},()=>peca(corta(170,180,i+2,1.800),[C.ros,C.pap,C.ceu,C.am,'#d3dfc2',C.mar][i],em(20,24,item(i,130))))).join('')+poeTira(t,se,L[0],92,770,58,-2,'cima',{cor:C.fol,tin:C.pap})
   +(t>du&&t<an?em(anda(t,[[du,760],[du+.5,150],[an-.6,330]]),anda(t,[[du,640],[du+.5,270],[an-.6,274]]),O.lupa(58,`<path d="M-60 0H60" stroke="${C.ver}" stroke-width="22" opacity=".35"/>`,'o2')):'')+poeTira(t,du+.1,L[1],66,262,340,-3,'perto',{cor:C.tom,tin:C.pap})
   +bota(t,{x:80,y:446,w:330,h:150,g:2,t0:an,de:'baixo',dur:.3,sd:4},()=>peca(corta(320,140,4,2),C.am,mao('perguntar',160,92,74,C.tin,0,'middle'))))},
// 3. quantidades, preços e o desconto em branco
(t,s)=>{const L=s.d,T=[s.q('quantidades')-.45,s.q('preços')-.4],de=s.q('desconto',0)-.35,br=s.q('branco')-.35,dc=s.q('decisão')-.45,di=s.q('diretoria')-.5,q=Math.max(0,Math.min(6,Math.floor((t-T[0])/.13))),p=Math.max(0,Math.min(6,Math.floor((t-T[1]-.3)/.13)));if(q&&q<6)ev(T[0]+q*.13,'clique',.3);
  return verde()+voo(t,[490,344,1.045],[T[1]-.2,640,344,1.035,.7])(O.madeira(604)+em(1180,130,crono(5+lim((t-s.c)/10)*4,60))
   +em(50,98,tab(q,p))+(t>br?`<path d="M490 518h150v52h-150z" fill="${C.ver}" opacity="${n1(.12+.14*Math.abs(Math.sin(t*4)))}"/>`:'')
   +poeTira(t,T[0],L[0],60,870,86,-2,'dir',{cor:C.ceu,t1:de,para:'dir'})
   +bota(t,{x:780,y:230,w:300,h:350,g:2,t0:T[1]-.25,t1:de+.05,para:'baixo',de:'dir',dur:.3,sd:6},()=>peca(corta(290,340,6,2),C.am,lista(6,i=>`<path d="M30 ${102+i*38}h110M200 ${102+i*38}h60" stroke="${C.mae}" stroke-width="13" stroke-linecap="round"/>`)))+poeTira(t,T[1],L[1],64,925,212,3,'dir',{cor:C.pap,t1:de,para:'dir'})
   +lista(6,i=>salta(t,T[1]+.05+i*.13,.32,[940,320+i*38],[520,166+i*58],60,()=>tira(PRE[i],36,C.am,C.tin,3).s,{gira:0,fica:0,som:0}))
   +poeTira(t,de,L[2],84,900,86,-2,'cima',{cor:C.tom,tin:C.pap})+(t>br?seta(t,br,[820,232],[720,330],[668,500],{cor:C.ver,esp:17,ponta:38}):'')
   +bota(t,{x:870,y:292,w:280,h:318,t0:dc-.1,de:'dir',dur:.34,sd:5},()=>gente(t,SONIA,{olha:-1,boca:t>di?2:3},1.050))+poeTira(t,di+.1,'diretoria',60,1010,520,-3,'baixo',{cor:C.pet,tin:C.pap}))},
// 4. o mesmo número nos três lugares
(t,s)=>{const L=s.d,cf=s.q('Conferi')-.2,ds=s.q('desconto')-.3,pr=s.q('proposta')-.4,mo=s.q('modelo')-.45,tr=s.q('três',0)-.4,me=s.q('mesmos')-.4,lu=s.q('lugares')-.45,X=[36,460,856],num=(x,y,h)=>t>h?em(x,y,tira('4.750',62,t>me?C.am:C.pap,C.tin,4).s,-2,Math.max(.1,volta(lim((t-h)/.25)))):'';
  return rosa()+voo(t,[250,334,1.340],[pr-.15,X[1]+176,334,1.340,.8],[tr-.3,X[2]+190,334,1.340,.8],[me-.2,640,344,1.035,.8])(O.madeira(604)
   +em(X[0],150,e2(tab(6,6,t>ds?'5%':''),.620))+num(X[0]+150,470,ds+.35)+(t>cf?em(X[0]+34,246,tira(L[0],62,C.fol,C.pap,5).s,-9,Math.max(.1,volta(lim((t-cf)/.22)))):'')
   +bota(t,{x:X[1],y:140,w:350,h:440,g:-1,t0:pr,de:'baixo',dur:.32,sd:5},()=>peca(corta(340,420,5,2),C.pap,(t>mo?`<path d="M0 0H${n1(340*lim((t-mo)/.4))}V54H0Z" fill="${C.pet}"/>`+(t>mo+.4?`<path d="M0 404H340V420H0Z" fill="${C.tom}"/>`:''):'')+txt('Proposta',28,118,62)+lista(5,i=>`<path d="M30 ${158+i*34}h${[270,250,280,236,170][i]}" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`)))+num(X[1]+66,470,pr+.5)
   +[0,1,2].map(i=>bota(t,{x:X[2]+10+i*22,y:140+i*112,w:340,h:200,g:[-2,1,-1][i],t0:tr+i*.16,de:'dir',dur:.28,sd:i+4},()=>peca(corta(330,190,i+4,1.800),'#fff',`<path d="M0 0H330V40H0Z" fill="${C.pet}"/>`+(i<2?`<path d="M26 78h${[200,150][i]}" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/>`:'')))).join('')+num(X[2]+130,470,tr+.7)
   +poeTira(t,tr+.15,L[2],66,X[2]+200,108,2,'cima',{cor:C.tom,tin:C.pap})+poeTira(t,pr+.1,L[1],66,X[1]+170,108,-2,'cima',{cor:C.ceu})
   +[0,1].map(i=>t>lu+i*.15?em([428,836][i],512,`<path d="M-28-13H28M-28 13H28" stroke="${C.pap}" stroke-width="32" stroke-linecap="round"/><path d="M-28-13H28M-28 13H28" stroke="${C.fol}" stroke-width="17" stroke-linecap="round"/>`,0,Math.max(.1,volta(lim((t-lu-i*.15)/.25)))):'').join(''))},
// 5. três leituras, envio e dezoito minutos
(t,s)=>{const L=s.d,ra=s.q('rascunho')-.4,T=[s.q('quem')-.4,s.q('promete')-.5,s.q('anexos')-.45],ax=s.q('Anexei')-.3,en=s.q('enviei')-.1,dz=s.q('Dezoito')-.4,Y=[190,330,470];if(t>en)ev(en,'clique',.8);
  return claro()+voo(t,[420,344,1.080],[T[0]-.3,640,344,1.035,.7])(O.morros(560,'#b9cdb0',4,2600,-500)+`<path d="M760 700Q960 470 1120 450T1420 500V700Z" fill="${C.fol}"/>`+em(1052,270,e2(O.predio(C.ros,4),.480))+O.madeira(604)
   +bota(t,{x:60,y:104,w:560,h:490,g:-1,t0:-9,sd:5},()=>O.janela(550,480,{barra:C.azu,sd:84},(t>ra-.2?txt('Para: Hotel Mirante',28,58,44)+`<path d="M28 82H520" stroke="${C.cin}" stroke-width="4"/>`+lista(5,i=>`<path d="M28 ${126+i*42}h${[470,440,480,410,260][i]}" stroke="${i===1&&t>T[1]?C.tom:C.cin}" stroke-width="16" stroke-linecap="round"/>`)+[0,1].map(i=>em(28+i*190,340,peca(corta(176,64,i+3,1.600),t>ax?C.am:C.mar,txt(['proposta','slides'][i],88,43,36,{a:'middle'})))).join(''):`<path d="M28 60v44" stroke="${C.tin}" stroke-width="${(t*3|0)%2?7:0}"/>`)))
   +(t>T[0]-.1&&t<ax+.2?em(anda(t,[[T[0]-.1,460],[T[0]+.2,350],[T[1]-.1,350],[T[1]+.25,420],[T[2]-.1,420],[T[2]+.25,300],[ax,300]]),anda(t,[[T[0]-.1,640],[T[0]+.2,206],[T[1]-.1,206],[T[1]+.25,320],[T[2]-.1,320],[T[2]+.25,520],[ax,520]]),O.lupa(64,`<path d="M-60 0H60" stroke="${C.tin}" stroke-width="18" opacity=".5"/>`,'o5')):'')
   +T.map((h,i)=>t>h?poeTira(t,h+.05,L[i],60,820,Y[i]-64,[-2,1.500,-1.500][i],'esq',{cor:[C.am,C.ros,C.ceu][i],t1:dz,para:'dir'})+(t<dz?certo(t,h+.35,[1012,1060,1000][i]-6,Y[i]-20,34,{esp:18}):''):'').join('')
   +salta(t,en,1.200,[330,300],[1090,170],200,()=>aviao(C.pap),{gira:0,fica:0,z:.5})
   +(t>dz?bota(t,{x:700,y:190,w:320,h:400,t0:dz,de:'baixo',dur:.34,sd:6},()=>em(150,210,crono(mist(14,18,lim((t-dz-.2)/.5)),132),t>dz+.7&&t<dz+1?Math.sin(t*60)*5:0))+poeTira(t,dz+.15,L[3],84,850,60,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 6. fecho
fecho(areia,'exemplo',['Pare','envie'],[290,300,262],64,'trinta',(t,o)=>bota(t,{x:440,y:400,w:220,h:200,t0:o-.1,de:'baixo',dur:.28,sd:4},()=>em(20,190,O.pilha(10,170,4,8))+em(-6,66,tira('30 pedidos',46,C.pet,C.pap,4).s,-4)))];
CENAS['office-outlook-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo'};
capa('office-outlook-exemplo',()=>claro()+O.madeira(604),['Do e-mail',132,100,32,C.am,C.tin,-1.500],['à proposta',124,330,184,C.tom,C.pap,1.500],()=>em(70,430,O.envelope(C.am,1.300),-6)+em(330,500,crono(18,96))+em(890,326,quem(1,'exemplo',1.060)));}
