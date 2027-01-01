// A porta da loja tem regras: o que cada loja pede, as quatro paradas, por que o app volta, a foto do cliente e a vistoria.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 tela=(cor=C.azu)=>`<path d="M0 0H200V84H0Z" fill="${cor}"/>`+lista(3,i=>`<path d="M16 ${104+i*84}H164V${172+i*84}H16Z" fill="${[C.ceu,C.am,C.ros][i]}"/>`),
 loja=(a=0)=>em(40,96,e2(O.porta(a,C.pet,'#f3e3c0'),1.180))+recorta(lista(6,i=>`<path d="M${i*57} 0H${i*57+57}V78Q${i*57+28} 112 ${i*57} 78Z" fill="${i%2?C.pap:C.tom}"/>`))+em(92,-64,tira('loja',50,C.tin,C.am,4).s);
CENAS['apps-lojas']=[
// 1. a porta tem regras
(t,s)=>{const[pr,rg]=s.d,a=s.q('publicar')-.5,b=s.q('porta')-.7,c=s.q('regras')-.5,H=430*suave(lim((t-c)/.9)),x=t>b+.3?mist(120,330,suave(lim((t-b-.3)/.4)))-Math.abs(Math.sin(lim((t-b-.7)/.5)*3.140))*40:120;
  return voo(t,[380,344,1.090],[b,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(x,106,bota(t,{x:0,y:0,w:250,h:500,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.celular(`<path d="M0 0H200V92H0Z" fill="${C.azu}"/>`+certo(t,s.c+.4,90,166,50,{esp:22})+em(8,258,O.botao('Publicar',C.fol,t>a&&t<a+.5?1:0,C.pap,32))),1.240)))
   +(t<b+.2?poeTira(t,s.c+.5,pr,74,600,180,3,'perto',{cor:C.am,t1:b-.1,para:'cima'}):'')
   +(t>a-.2&&t<b+.3?em(mist(390,316,volta(lim((t-a+.1)*2.500))),420,bota(t,{x:0,y:0,w:300,h:160,g:12,t0:a-.2,t1:b,para:'dir',de:'dir',dur:.26,sd:6},()=>O.dedo('#a9714b',C.tom))):'')
   +(t>b?em(800,160,bota(t,{x:0,y:-70,w:350,h:520,t0:b,de:'dir',dur:.36,sd:5},()=>em(0,70,e2(loja(0),.840)))):'')
   +(t>c?em(842,236,e2(recorta(`<path d="M0 0H232V${n1(Math.max(8,H*.84))}H0Z" fill="${C.pap}"/>`)+lista(7,i=>H*.84>64+i*44?`<path d="M20 ${38+i*46}h22v22h-22Z" fill="none" stroke="${C.ver}" stroke-width="5"/><path d="M58 ${50+i*46}H${[206,180,212,190,204,170,196][i]}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="10" stroke-linecap="round"/>`:''),.840))+poeTira(t,c+.2,rg,64,706,300,-3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. o que cada loja pede
(t,s)=>{const[g1,a1,ta,ex]=s.d,h=[s.q('Google')-.4,s.q('Apple')-.4,s.q('testar')-.6,s.q('excluir')-1.100],uv=s.q('vez')-.4,an=s.q('ano')-.5,gr=s.q('grupo')-.6;
  return voo(t,[520,344,1.070],[h[1]-.2,640,344,1.040,.9])(areia()+O.madeira(604)
   +(t>h[0]?em(50,76,bota(t,{x:0,y:0,w:580,h:230,g:-1,t0:h[0],de:'esq',dur:.32,sd:4},()=>peca(corta(570,220,6,2),C.am,txt(g1,30,66,50,{})+em(40,88,e2(O.ferramenta('prancheta',1),1.100))+(t>uv?em(220,104,O.marcaCarimbo('pago',58,C.ver),-5):'')))):'')
   +(t>h[1]?em(650,76,bota(t,{x:0,y:0,w:580,h:230,g:1,t0:h[1],de:'dir',dur:.32,sd:5},()=>peca(corta(570,220,7,2),C.ceu,txt(a1,30,66,50,{})+[1,2,3].map(i=>t>an+(i-1)*.25?em(36+(i-1)*172,88,e2(O.calendario('ano '+i,C.ver,36),.860),[-3,2,-2][i-1]):'').join('')))):'')
   +(t>h[2]?P.map((p,i)=>em(56+i*132,330,bota(t,{x:0,y:0,w:150,h:240,t0:h[2]+i*.1,de:'baixo',dur:.28,sd:i+4},()=>e2(O.gente({...p,boca:t>gr?2:1}),.760)))).join('')+poeTira(t,h[2]+.2,ta,50,440,508,-2,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>h[3]?em(740,340,bota(t,{x:0,y:0,w:470,h:250,t0:h[3],de:'dir',dur:.32,sd:6},()=>O.janela(460,240,{barra:C.pet},txt('Minha conta',30,56,40,{})+em(30,88,O.botao(ex,C.ver,t>s.q("excluir")+.3&&t<s.q("excluir")+.9?1:0,C.pap,42))))):''))},
// 3. quatro paradas
(t,s)=>{const L=s.d,h=[s.q('Teste')-.4,s.q('privacidade')-.8,s.q('Textos')-.4,s.q('revisão')-.5],v=s.q('devolver')-.4,I=['alvo','cadeado','pincel','lupa'],X=[60,364,668,972],k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.5)):0),0)-1,fr=Math.max(0,k)%1,px=t>v?mist(X[3]+70,X[0]+70,suave(lim((t-v)/.9))):(k<0?mist(-220,X[0]+70,k+1):mist(X[0]+70,X[3]+70,k/3)),py=430-Math.sin(fr*3.140)*50-(t>v?Math.sin(lim((t-v)/.9)*3.140)*190:0);
  return voo(t,[520,344,1.070],[h[2]-.2,650,344,1.030,1])(rosa()+O.madeira(604)
   +X.map((x,i)=>em(x,96,bota(t,{x:0,y:0,w:260,h:510,t0:s.c+.04+i*.12,de:'cima',dur:.32,sd:i+4},()=>recorta(`<path d="M0 60H20V508H0ZM236 60H256V508H236Z" fill="${C.mae}"/>`)+peca(corta(256,190,i+5,2),t>h[i]?[C.ceu,C.am,'#c9dcb4',C.tom][i]:C.pap,t>h[i]?em(82,12,e2(O.ferramenta(I[i],1),.920))+quebra(L[i],36,236,`700 36px ${TIT}`).map((l,j,A)=>txt(l,128,(A.length>1?134:150)+j*38,36,{a:'middle',cor:i===3?C.pap:C.tin})).join(''):txt(String(i+1),128,136,110,{a:'middle',cor:C.cin}))))).join('')
   +(k>-.99?em(px,py,e2(O.celular(tela(t>v?C.tom:C.azu)),.440),t>v?-suave(lim((t-v)/.9))*360:0):'')
   +(t>v?poeTira(t,v+.2,'devolvido',62,640,420,-4,'perto',{cor:C.ver,tin:C.am}):''))},
// 4. por que voltou
(t,s)=>{const L=s.d,h=[s.q('revisa')-.5,s.q('privacidade')-.6,s.q('dado')-.5],r=[s.q('entrar')+.2,s.q('app')+.1,s.q('permissão')],X=[46,444,842];
  return voo(t,[540,344,1.070],[h[2]-.2,645,344,1.030,1])(esc()+O.madeira(604)
   +X.map((x,i)=>em(x,76,bota(t,{x:0,y:0,w:384,h:520,g:[1,-1,1][i],t0:s.c+.04+i*.12,de:'baixo',dur:.32,sd:i+4},()=>peca(corta(376,510,i+6,2),t>h[i]?[C.ceu,C.ros,C.am][i]:C.pap,t>h[i]?'':txt('?',188,320,220,{a:'middle',cor:C.cin}))))).join('')
   +(t>h[0]?em(66,206,bota(t,{x:0,y:0,w:190,h:250,t0:h[0],de:'esq',dur:.3,sd:3},()=>e2(O.gente({...P[3],boca:3,olha:1}),.800)))+em(262,216,bota(t,{x:0,y:0,w:140,h:180,t0:h[0]+.2,de:'dir',dur:.3,sd:4},()=>e2(O.tranca(0,C.am),1.300)))+xis(t,r[0]-.1,328,310,54,{esp:18}):'')
   +(t>h[1]?em(470,120,bota(t,{x:0,y:0,w:170,h:300,g:-3,t0:h[1],de:'esq',dur:.28,sd:5},()=>peca(corta(164,290,5,2),C.pap,txt('declarei',82,44,32,{a:'middle',f:'l'})+mao('não uso',82,130,40,C.azu,-3)+mao('local',82,180,44,C.azu,-3))))+em(650,120,bota(t,{x:0,y:0,w:160,h:300,g:3,t0:h[1]+.3,de:'dir',dur:.28,sd:6},()=>e2(O.celular(txt('app',90,60,40,{a:'middle',f:'l'})+em(88,214,e2(O.alfinete(C.ver,1),1.300))+mao('usa local',90,300,40,C.ver,-3)),.760)))+(t>r[1]-.6?em(606,364,bota(t,{x:0,y:0,w:80,h:80,t0:r[1]-.6,de:'perto',dur:.22,sd:3},()=>peca(roda(42,5),C.ver,txt('≠',0,22,62,{a:'middle',cor:C.pap})))):''):'')
   +(t>h[2]?em(1046,236,bota(t,{x:0,y:0,w:170,h:200,t0:h[2],de:'dir',dur:.3,sd:7},()=>e2(O.vigia(t,{}),.840)))+em(mist(866,980,suave(lim((t-h[2]-.5)/1.100))),mist(150,236,suave(lim((t-h[2]-.5)/1.100))),bota(t,{x:0,y:0,w:140,h:160,g:-6,t0:h[2]+.1,de:'perto',dur:.26,sd:4},()=>e2(O.foto(`<rect width="230" height="210" fill="${C.ceu}"/>`+em(18,10,e2(O.gente({...P[1],boca:2}),.800)),'cliente',5),.560))):'')
   +L.map((x,i)=>t>r[i]+.35?poeTira(t,r[i]+.35,x,[42,40,46][i],X[i]+188,536,[-2,1.500,-1][i],'perto',{cor:C.fol,tin:C.pap}):'').join(''))},
// 5. a foto do cliente
(t,s)=>{const[ft,ia]=s.d,a=s.q('foto')-.5,b=s.q('IA')-.5,k=suave(lim((t-b-.2)/1.100));
  return voo(t,[480,344,1.090],[b-.1,640,344,1.040,.9])(claro()+`<path d="M660 -60H1500V800H660Z" fill="#e9b9ab"/>`+O.madeira(604)+lista(6,i=>peca(`M652 ${20+i*100}h18v62h-18Z`,C.tin))
   +em(110,100,bota(t,{x:0,y:0,w:250,h:500,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.celular(tela(C.azu)),1.260)))
   +(t>b?em(960,270,bota(t,{x:0,y:0,w:270,h:340,t0:b,de:'dir',dur:.34,sd:6},()=>e2(O.vigia(t,{cor:C.tin}),1.350)))+poeTira(t,b+.2,ia,54,1010,130,2,'cima',{cor:C.tin,tin:C.am}):'')
   +(t>a?em(mist(372,716,k),mist(190,300,k)-Math.sin(k*3.140)*70,bota(t,{x:0,y:0,w:230,h:260,g:-5,t0:a,de:'perto',dur:.3,sd:5},()=>e2(O.foto(`<rect width="230" height="210" fill="${C.ceu}"/>`+em(18,10,e2(O.gente({...P[1],boca:2}),.800)),'cliente',6),.860)))+poeTira(t,a+.1,ft,48,420,540,-2,'baixo',{cor:C.am}):'')
   +(t>s.fim-.9?em(660,200,bota(t,{x:-90,y:-90,w:180,h:180,t0:s.fim-.9,de:'perto',dur:.26,sd:3},()=>em(90,90,peca(roda(80,7),C.tom,txt('?',0,40,120,{a:'middle',cor:C.pap}))))):''))},
// 6. a vistoria
(t,s)=>{const[pt,ft,n18,n4]=s.d,a=s.q('Item')-.5,h=[s.q('pronto')-.3,s.q('falta')-.3,s.q('aplica')-.6],e=s.q('arquivo')-.4,c=s.q('dezoito')-.7,d=s.q('quatro')-.4,m=s.q('Melhor')-.3,R=[0,0,1,0,2,0];
  return voo(t,[420,344,1.090],[h[0],640,344,1.040,.9])(areia()+O.madeira(604)
   +(t<c+.3?em(110,70,bota(t,{x:0,y:0,w:540,h:535,t0:s.c+.02,t1:c,para:'esq',de:'esq',dur:.34,sd:4},()=>peca(corta(530,530,6,2),C.pap,`<path d="M0 0H530V78H0Z" fill="${C.pet}"/>`+txt('vistoria',265,56,50,{a:'middle',cor:C.am})+R.map((r,i)=>{const q=a+.3+i*.42;return`<path d="M30 ${100+i*70}H500V${158+i*70}H30Z" fill="${t>q?['#c9dcb4','#f0c0b2',C.cin][r]:C.cin}" opacity="${t>q?1:.25}"/>`+txt(['textos','ícone','privacidade','conta de teste','anúncios','suporte'][i],48,140+i*70,36,{f:'l'})+(t>q?(r===0?certo(t,q,456,130+i*70,22,{esp:12,mudo:i%2}):r===1?xis(t,q,456,130+i*70,18,{esp:12}):`<path d="M436 ${130+i*70}h40" stroke="${C.tin}" stroke-width="10" stroke-linecap="round"/>`):'')}).join(''))))
     +[pt,ft,'não se aplica'].map((x,i)=>t>h[i]?poeTira(t,h[i],x,[60,60,46][i],930,[130,236,342][i],[-2,2,-1][i],'dir',{cor:[C.fol,C.tom,C.cin][i],tin:i<2?C.pap:C.tin,t1:c,para:'dir'}):'').join('')
     +(t>e?em(800,400,bota(t,{x:0,y:0,w:300,h:190,g:-2,t0:e,t1:c,para:'dir',de:'baixo',dur:.3,sd:5},()=>e2(O.pasta(C.am,txt('arquivo',120,110,38,{a:'middle'})),1))):''):'')
   +(t>c?lista(22,i=>{const q=c+.1+i*.045,v=i>=18;return t>q&&(!v||t>d+(i-18)*.1)?em(90+(i%6)*92,110+(i/6|0)*112,bota(t,{x:0,y:0,w:84,h:100,t0:v?d+(i-18)*.1:q,de:'perto',dur:.18,sd:i+3,mudo:i%3},()=>peca(corta(80,96,i+3,1.600),v?C.tom:C.fol,v?`<path d="M26 32L54 64M54 32L26 64" stroke="${C.pap}" stroke-width="12" stroke-linecap="round"/>`:`<path d="M20 50L36 66L62 30" fill="none" stroke="${C.pap}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`))):''})
     +poeTira(t,c+.5,n18,130,800,210,-3,'perto',{cor:C.fol,tin:C.pap})+(t>c+.8?txt('prontos',905,296,54,{}):''):'')+(t>d?poeTira(t,d+.2,n4,130,800,410,3,'perto',{cor:C.tom,tin:C.pap})+(t>d+.5?txt('faltando',905,500,54,{}):''):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('declare')-.35,s.q('revise')-.35],v=s.q('lista')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[360,370,390][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(652,404,bota(t,{x:0,y:0,w:170,h:190,g:-3,t0:v,de:'baixo',dur:.28,sd:5},()=>peca(corta(164,184,5,2),C.pap,lista(4,i=>`<path d="M18 ${28+i*38}l8 9l14 -17" fill="none" stroke="${C.fol}" stroke-width="7" stroke-linecap="round"/><path d="M54 ${30+i*38}H${[140,124,146,118][i]}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="9" stroke-linecap="round"/>`)))):''))}];
CENAS['apps-lojas'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['apps-lojas'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+em(880,250,e2(loja(0),.740))+em(130,262,e2(O.celular(tela(C.azu)),.860),-5),x:()=>em(70,40,tira('A porta da loja',112,C.am,C.tin,4).s,-2)+em(330,190,tira('tem regras.',112,C.tom,C.pap,6).s,1.500)};}
