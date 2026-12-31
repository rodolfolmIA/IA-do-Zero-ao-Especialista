// A pessoa nova na oficina: da peneira à serra. O assistente ganha liberdade um degrau por vez.
{const NOVA={pele:'#8a5535',cabelo:'#1d120c',tipo:'coque',roupa:C.am,gola:C.pet};
CENAS['autonomos-teoria']=[
// 1. o primeiro dia
(t,s)=>{const[a,b,c]=s.d,se=s.q('serra')-.35,cl=s.q('Claro')-.1,pe=s.q('peneira')-.4,ol=s.q('olha')-.1,ba=Math.sin(doze(t)*5)*7;
  return voo(t,[620,310,1.04],[se,690,310,1,.8],[pe,560,316,1.1,.9])(O.painel()+[['martelo',150,60],['serrote',330,40],['esquadro',980,50],['rolo',1130,80]].map(([n,x,y],i)=>em(x,y,O.ferramenta(n,1.050),[-8,6,4,-6][i])).join('')
   +bota(t,{x:170,y:190,w:264,h:330,t0:s.c+.05,de:'esq',dur:.5,sd:2},()=>em(0,0,O.gente({...NOVA,boca:t>se&&t<cl?4:t>ol?1:0,olha:1,pisca:pisca(t)}),0,1.100))+O.madeira(512)
   +(t<pe+.4?bota(t,{x:700,y:196,w:420,h:330,t0:se,de:'dir',dur:.4,t1:pe-.15,para:'dir',sd:3},()=>O.serra(t*520)):'')
   +(t>cl&&t<pe+.2?xis(t,cl,910,300,120,{esp:26,s:4}):'')
   +(t>pe?bota(t,{x:470,y:300,w:260,h:180,t0:pe,de:'cima',dur:.4,sd:4},()=>em(120,90,O.peneira(ba),0,1.250)+lista(16,i=>{const q=((t-pe)*1.500+i*.23)%1;return`<circle cx="${n1(60+(i*37%120)+ba)}" cy="${n1(190+q*70)}" r="${3+i%3}" fill="#c58a54"/>`})):''))
   +(t>s.f(1)-.1?poeTira(t,s.f(1)-.1,a,56,250,28,-3,'esq',{cor:C.pap}):'')+(t>se&&t<pe?poeTira(t,se+.3,b,72,900,84,3,'dir',{cor:C.tom,tin:C.pap,t1:pe-.15,para:'cima'}):'')+(t>pe?poeTira(t,pe+.25,c,80,930,210,-2,'dir',{cor:C.am}):'')},
// 2. o Claude com hora marcada
(t,s)=>{const[a,b,c,d,e]=s.d,h=[s.q('hora')-.3,s.q('faz')-.2,s.q('deixa')-.2],k=t<h[1]?0:t<h[2]?1:2,X=[210,620,1030],q=k?suave(lim((doze(t)-h[k])/.45)):1,vx=k?mist(X[k-1],X[k],q):t<h[0]?620:mist(620,X[0],suave(lim((doze(t)-h[0])/.45))),tk=s.q('sem')-.2;
  return voo(t,[640,300,1.05],[h[0],640,316,1,.8])(fundo(C.noi,pontos('#23505a',-60,-60,44,32,22,7)+`<path d="${corta(3000,600,72,3)}" transform="translate(-900 560)" fill="${C.pet}"/>`)
   +bota(t,{x:120,y:290,w:200,h:200,t0:h[0],de:'cima',dur:.36,sd:3},()=>em(96,100,O.relogio(7+lim((doze(t)-h[0]-.1)/.7)*1.117,96)))
   +bota(t,{x:500,y:290,w:250,h:210,t0:h[1],de:'baixo',dur:.36,sd:4},()=>em(0,0,O.planilha([96,120],[['281','4 dias'],['282','5 dias'],['283','ok']],{h:50,z:27,cab:0,pinta:(i,j)=>i<2&&t>h[1]+.4+i*.25?C.am:0})))
   +bota(t,{x:930,y:270,w:240,h:240,t0:h[2],de:'dir',dur:.36,sd:5},()=>em(0,0,O.diario('Diário',[['8h07','#8e1f0c'],['li 8'],['achei 4']],{z:38,w:240,h:236})))
   +em(vx-86,58+Math.abs(Math.sin(q*3.14))*-34,O.vigia(t,{olha:k===1?-.4:0}),q<1?Math.sin(doze(t)*20)*5:0,.92)
   +[[b,X[0]],[d,X[1],h[1]+.35],[e,X[2]+6,h[2]+.35]].map(([x,cx,t0],i)=>poeTira(t,i?t0:h[0]+.4,i?x:(t>tk?c:b),i||t>tk?40:50,cx,520,[-2,1.500,-1][i],'baixo',{cor:[C.am,C.pap,C.ros][i]})).join(''))+(t<h[0]?poeTira(t,s.c+.2,a,72,640,452,-2,'esq'):'')},
// 3. as cinco peças
(t,s)=>{const[a,N,D]=s.d,h=[1,2,3,4,5].map(i=>s.f(i)-.12),k=h.filter(x=>t>=x).length-1,ic=[()=>em(8,0,O.ferramenta('alvo',1.180)),()=>em(66,62,O.relogio(8.117,62)),()=>em(-2,34,O.chave(C.am),-12,.92),()=>em(16,0,O.diario('',[['li 8'],['achei 4']],{z:36,w:110,h:124})),()=>em(-6,10,O.emergencia(t>h[4]+.4&&t<h[4]+.6?1:0),0,.46)];
  return voo(t,[640,320,1],[h[0],600,330,1.03,.8],[h[3],690,330,1.03,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8))
   +(t<h[0]+.1?bota(t,{x:540,y:200,w:200,h:230,t0:s.c+.05,de:'baixo',dur:.36,t1:h[0]-.1,para:'cima',sd:3},()=>O.vigia(t)):'')
   +N.map((n,i)=>bota(t,{x:34+i*246,y:176,w:228,h:330,g:[-2,1.400,-1,1.600,-1.400][i],t0:h[i],de:i%2?'cima':'baixo',dur:.38,z:k===i?1.070:1,sd:i+4},()=>peca(corta(228,322,i+30,2),C.pap,em(48,30,ic[i]())+`<path d="${corta(228,62,i+36,1.400)}" transform="translate(0 176)" fill="${C.tin}"/>`+txt(n,114,221,42,{a:'middle',cor:C.am})+mao(D[i],114,282,34,C.tin),0))).join(''))
   +poeTira(t,s.c+.1,a,70,640,34,-1.500,'esq',{cor:C.am})},
// 4. os três degraus
(t,s)=>{const[a,N,D,p]=s.d,h=[1,2,3].map(i=>s.f(i)-.12),fi=s.f(4)-.1,k=h.filter(x=>t>=x).length-1,P=[[274,288],[574,208],[874,128]],vai=(i,q)=>[mist(P[i-1][0],P[i][0],q),mist(P[i-1][1],P[i][1],q)-Math.sin(q*3.14)*70];
  let v=P[0];for(const i of[1,2])if(t>=h[i])v=vai(i,suave(lim((doze(t)-h[i])/.45)));if(t>=fi){const q=suave(lim((doze(t)-fi)/.55));v=[mist(P[2][0],P[0][0],q),mist(P[2][1],P[0][1],q)-Math.sin(q*3.14)*60]}
  return voo(t,[640,320,1],[h[0],520,330,1.120,.8],[h[1],640,320,1.040,.8],[h[2],720,306,1.040,.8],[fi,470,350,1.160,.9])(fundo(C.ceu,pontos('#fff',-60,-60,40,28,20,7)+`<path d="${corta(3000,600,73,3)}" transform="translate(-900 566)" fill="#7fb0b9"/>`)
   +em(190,260,O.degraus(k<0?[0,1,2]:t>=fi?[0]:[k],h.map((x,i)=>lim((doze(t)-s.c-.1-i*.12)/.35)),160,80))
   +N.map((n,i)=>t>h[i]?txt(n,340+i*300,480-i*80,56,{a:'middle',cor:i===1&&k===1?C.tin:C.pap})+quebra(D[i],30,262,`600 30px ${LEG}`).map((l,j)=>txt(l,340+i*300,514-i*80+j*32,29,{a:'middle',f:'l',cor:i===1&&k===1?C.tin:C.pap})).join(''):'').join('')
   +(k>=0?em(v[0],v[1],O.vigia(t),0,.66):''))
   +(t<h[0]+.2?poeTira(t,s.c+.15,a,76,640,40,-2,'esq',{t1:h[0],para:'cima'}):'')
   +(t>fi+.3?poeTira(t,s.q('começa')-.2,p,54,900,110,3,'dir',{cor:C.tom,tin:C.pap})+seta(t,s.q('começa')+.2,[840,214],[760,300],[600,316],{cor:C.tom,esp:13,s:4}):'')},
// 5. o teto
(t,s)=>{const[a,L,b,c]=s.d,te=s.q('teto')-.35,h=[s.q('Dinheiro'),s.q('saúde'),s.q('contrato'),s.q('dado'),s.q('mensagem')].map(x=>x-.12),pa=s.q('param')-.2,ul=s.q('última')-.35,P=[[330,166],[640,166],[960,166],[430,256],[820,256]],y=t<te?-200:mist(-120,92,suave(lim((doze(t)-te)/.3)));
  return voo(t,[640,320,1.02],[pa,640,330,1.050,.8])(fundo(C.mae,pontos('#c08245',-60,-60,44,32,20,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 566)" fill="${C.pap}" opacity=".6"/>`)
   +em(430,386,O.degraus(t>pa?[1]:[0,1],[1,1,1]),0,.62)+txt('Avisar',523,572,36,{a:'middle',cor:C.pap})+txt('Preparar',709,536,38,{a:'middle',cor:C.tin})+txt('Fazer',895,540,38,{a:'middle',cor:C.pap})
   +em(649,326+(t>pa&&t<pa+.4?-Math.sin((t-pa)/.4*3.14)*26:0),O.vigia(t,{olha:.6,alerta:t>pa&&t<pa+.5}),0,.6)
   +em(-60,y,O.faixa(1400,'',5))
   +L.map((x,i)=>poeTira(t,h[i],x,44,P[i][0],P[i][1],[-3,2,-1.500,2.500,-2][i],'cima',{cor:[C.pap,C.ros,C.ceu,C.pap,C.ros][i]})).join('')
   +(t>pa?xis(t,pa+.35,895,456,42,{esp:16,s:3}):'')
   +(t>ul?bota(t,{x:985,y:340,w:300,h:150,t0:ul,de:'dir',dur:.4,sd:6},()=>O.dedo('#b87650',C.ver)):''))
   +(t<h[0]?poeTira(t,s.c+.15,a,76,640,t<te?200:200,-2,'esq',{cor:C.tin,tin:C.pap,t1:h[0]-.1,para:'cima'}):'')+(t>ul?poeTira(t,ul+.1,c[0],46,214,398,-3,'esq',{cor:C.ver,tin:C.pap})+poeTira(t,ul+.25,c[1],70,214,462,-2,'esq',{cor:C.ver,tin:C.am}):t>pa?poeTira(t,pa+.1,b[0],50,190,392,-3,'esq',{cor:C.tin,tin:C.pap})+poeTira(t,pa+.25,b[1],62,218,460,-2,'esq',{cor:C.tin,tin:C.am}):'')},
// 6. vale a pena?
(t,s)=>{const[a,b,c,d,e]=s.d,an=s.q('Acontece')-.1,pe=s.q('pedido')-.2,se=s.q('Repete')-.1,va=s.q('vale')-.55;
  return voo(t,[640,320,1],[an,420,330,1.120,.9],[se,880,330,1.120,.9],[va,790,322,1.040,.8])(fundo(C.mar,pontos('#e4d8bf',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,75,3)}" transform="translate(-900 556)" fill="${C.ros}"/>`)
   +bota(t,{x:130,y:200,w:160,h:180,g:-4,t0:s.c+.2,de:'esq',dur:.4,sd:3},()=>em(0,0,O.calendario('1',C.ver,70),0,1.300))
   +(t>pe?bota(t,{x:350,y:206,w:250,h:200,t0:pe,de:'cima',dur:.36,sd:4},()=>O.folha(230,190,{linhas:3,y0:84,tit:'Pedido',sd:7}))+certo(t,pe+.35,520,350,44,{esp:16,s:3}):'')
   +lista(4,i=>bota(t,{x:650+i*70,y:206+i*10,w:130,h:150,g:-6+i*4,t0:Math.min(se+i*.13,1e9),de:'cima',dur:.3,sd:i+5},()=>O.calendario(['4','11','18','25'][i],C.fol,56)))
   +(t>va?bota(t,{x:1034,y:176,w:200,h:230,t0:va,de:'dir',dur:.36,sd:7},()=>em(0,Math.sin(doze(t)*5)*5,O.vigia(t,{olha:-.6}),0,1.040)):'')
   +(t>an?poeTira(t,an+.1,b,46,214,404,-2,'baixo',{cor:C.pap}):'')+(t>pe?poeTira(t,pe+.2,c,42,430,488,1.500,'baixo',{cor:C.tin,tin:C.pap}):'')+(t>se?poeTira(t,se+.35,d,50,806,416,-1.500,'baixo',{cor:C.am}):'')+(t>va?poeTira(t,va+.2,e,58,1136,424,3,'perto',{cor:C.fol,tin:C.pap}):''))
   +(t<an+.5?poeTira(t,s.c+.15,a,76,640,40,-2,'dir',{cor:C.tom,tin:C.pap,t1:an+.1,para:'cima'}):'')},
// 7. dez dias e o convite
(t,s)=>{const[a,b,c,e]=s.d,di=s.q('dez')-.2,pr=s.q('próximo')-.3,ex=s.f(2)-.15,n=Math.floor(lim((doze(t)-di)/1.300)*10),q=suave(lim((doze(t)-pr-.1)/.5));
  return voo(t,[640,320,1],[di,600,322,1.050,.8],[ex,660,316,1.010,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +em(150,254,O.degraus(q>.5?[1]:[0],[1,1,0]),0,.9)+em(mist(213,483,q),mist(290,200,q)-Math.sin(q*3.14)*70,O.vigia(t),0,.72)
   +lista(10,i=>t>di+i*.1-.1?em(214+i*52,518,`<circle r="21" fill="${i<n?C.am:'#1b474f'}"/>`+(i<n?`<path d="M-9 1l6 8 13-16" stroke="${C.tin}" stroke-width="6" fill="none" stroke-linecap="round"/>`:'')):'')
   +(t<ex+.2?bota(t,{x:860,y:180,w:240,h:220,t0:s.c+.1,de:'dir',dur:.4,t1:ex-.05,para:'dir',sd:4},()=>em(110,110,O.peneira(Math.sin(doze(t)*5)*7),0,1.150)):bota(t,{x:900,y:170,w:260,h:260,g:2,t0:ex,de:'dir',dur:.4,sd:5},()=>em(130,130,retrato('exemplo',0,pisca(t)),0,1.850))))
   +(t<di?poeTira(t,s.c+.12,a,70,640,40,-2,'esq',{cor:C.am}):t<ex?poeTira(t,di,b,62,350,36,-2,'esq',{cor:C.pap})+(t>pr?poeTira(t,pr,c,58,924,60,2,'dir',{cor:C.am}):''):poeTira(t,s.q('erro')-.35,e,58,700,40,-1.500,'esq',{cor:C.tom,tin:C.pap}))}];
CENAS['autonomos-teoria'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo',6:'esq'};
CENAS['autonomos-teoria'].capa={cena:3,t:s=>s.f(3)+1.6};}
