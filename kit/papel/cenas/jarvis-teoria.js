// Um bom garçom ouve, repete e só então serve. O assistente por voz faz igual.
{const cli=(t,o={})=>O.gente({pele:'#f0c8a0',cabelo:'#a8552a',tipo:'chanel',roupa:C.fol,pisca:pisca(t),...o});
CENAS['jarvis-teoria']=[
// 1. o garçom
(t,s)=>{const[a,b,c,d]=s.d,h=[s.q('ouve')-.25,s.q('repete')-.25,s.q('cozinha')-.7],na=s.f(1)-.1,x=t<h[2]?760:t<na?mist(760,1330,suave(lim((doze(t)-h[2])/.8))):760;
  return voo(t,[640,330,1.100],[h[1],700,330,1.120,.8],[h[2],640,330,1.040,.8],[na,560,330,1.080,.8])(fundo('#a8432f',pontos('#b5503a',-60,-60,44,32,21,8))+`<path d="M-500 566H1800V900H-500Z" fill="${C.mae}"/>`
   +bota(t,{x:210,y:210,w:250,h:300,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,cli(t,{boca:t<h[1]?1+Math.floor(t*6)%2:0,olha:1}),0,1.080))
   +bota(t,{x:0,y:206,w:320,h:360,t0:s.c+.2,de:'dir',dur:.44,sd:4},()=>em(x,0,O.garcom(t,{boca:t>h[1]&&t<h[2]?1+Math.floor(t*6)%2:0,olha:t>na?1:-1,bandeja:t>h[2]?em(18,-2,O.xicara(t),0,.8):''}),0,1.080))
   +recorta(`<path d="M130 486H640V514H130Z" fill="${C.pap}"/><path d="M160 514H610V640H160Z" fill="#efe6d3"/>`)+lista(7,i=>`<path d="M${200+i*62} 520V640" stroke="#d6cab0" stroke-width="5"/>`)
   +(t<h[1]?bota(t,{x:440,y:176,w:250,h:100,t0:s.c+.5,de:'perto',dur:.24,sd:6},()=>O.balao('Um café…',260,46,C.pap,C.tin,'esq',5)):t<h[2]+.2?bota(t,{x:436,y:170,w:330,h:140,t0:h[1],de:'perto',dur:.24,sd:7},()=>O.balao('Um café. É isso?',300,44,C.am,C.tin,'dir',5)):''))
   +[a,b,c].map((x,i)=>t>h[i]&&t<na?poeTira(t,h[i],x,62,[250,640,1010][i],30,[-2,1.500,-1.500][i],'cima',{cor:[C.tin,C.am,C.tin][i],tin:[C.am,C.tin,C.am][i],t1:na-.05,para:'cima'}):'').join('')+(t>na?poeTira(t,na+.3,d,62,640,36,-1.500,'perto',{cor:C.pap}):'')},
// 2. cinco peças
(t,s)=>{const[a,L]=s.d,h=['ouvido','cabeça','mãos','voz','freio'].map((w,i)=>s.q(w,i===3?1:0)-.25),I=['interfone','lupa','alicate','campainha'],X=i=>60+i*238,Y=i=>346+(i%2)*20;
  return voo(t,[640,300,1.140],[h[0],640,335,1.020,.8])(O.painel()
   +bota(t,{x:548,y:138,w:184,h:204,t0:s.c+.05,de:'cima',dur:.42,sd:3},()=>em(0,0,O.teco(t,{modo:t>h[4]?4:t>h[3]?3:t>h[1]?2:t>h[0]?1:0}),0,.82))
   +L.map((x,i)=>t>h[i]?bota(t,{x:X(i),y:Y(i),w:214,h:230,g:[-2,1.500,-1,2,-1.500][i],t0:h[i],de:'baixo',dur:.32,sd:i+4},()=>peca(corta(210,226,i+14,1.700),[C.ceu,C.am,C.ros,C.pap,C.pap][i],(i<4?em(38,16,O.ferramenta(I[i],1.340)):em(26,4,O.freio(t>h[4]+.4?1:0),0,.84))+txt(x,105,206,40,{a:'middle'}))+(i<4?'':'')):t>s.c+.3+i*.06?`<path d="${corta(200,216,i+44,1.300)}" transform="translate(${X(i)+5} ${Y(i)+5})" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="14 11"/>`:'').join(''))
   +poeTira(t,s.c+.15,a,58,640,24,-1.500,'esq',{cor:C.am})},
// 3. só ouve depois do toque
(t,s)=>{const[a,b]=s.d,to=s.q('toque')-.2,fe=s.q('fecha')-.2,mi=s.q('Microfone')-.2,gr=s.q('grava')-.3,q=t>to&&t<to+.35?1:0,ou=t>to+.2&&t<fe;
  return voo(t,[560,330,1.120],[mi,700,330,1.040,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))+O.madeira(556)
   +(t<mi+.3?bota(t,{x:640,y:200,w:260,h:280,t0:s.c+.1,de:'dir',dur:.4,t1:mi-.05,para:'dir',sd:3},()=>em(0,0,O.teco(t,{modo:ou?1:0,olha:-1}),0,1.180))+bota(t,{x:250,y:380,w:220,h:140,t0:s.c+.05,de:'baixo',dur:.36,t1:mi-.05,para:'esq',sd:4},()=>em(110,70,O.toque(q,C.ver)))+em(mist(-160,360,suave(lim((doze(t)-to+.7)/.5))),mist(330,396,q),`<g transform="rotate(62 8 52) scale(-1 1)">${O.dedo('#b87650',C.fol)}</g>`,0,1)+(ou?em(560,330,O.som(t,5,C.fol,50)):''):'')
   +(t>mi?bota(t,{x:200,y:196,w:190,h:300,t0:mi,de:'cima',dur:.38,sd:5},()=>em(0,0,O.microfone(),0,2))+[0,1,2].map(i=>t>gr+i*.18?bota(t,{x:520+i*210,y:236+(i%2)*22,w:210,h:280,t0:gr+i*.18,de:'baixo',dur:.34,sd:i+6},()=>em(0,0,O.gente({...[{pele:'#6b432c',cabelo:'#1d120c',tipo:'tranca',roupa:C.tom},{pele:'#e6b08a',cabelo:'#8d8a82',tipo:'careca',roupa:C.mae},{pele:'#b87650',cabelo:'#2a1a12',tipo:'liso',roupa:C.azu}][i],boca:4,olha:-1,pisca:pisca(t+i)}),0,.92)):'').join('')+(t>gr?`<circle cx="290" cy="150" r="${Math.floor(t*2)%2?20:15}" fill="${C.ver}"/>`:''):''))
   +(t>to-.3&&t<mi?poeTira(t,to-.25,a,62,640,34,-2,'cima',{cor:C.tin,tin:C.am,t1:mi-.05,para:'cima'}):'')+(ou?poeTira(t,to+.25,b,44,1010,150,2,'perto',{cor:C.fol,tin:C.pap}):'')+(t>mi?poeTira(t,mi+.1,'aberto o dia todo?',62,640,34,-1.500,'cima',{cor:C.ver,tin:C.pap}):'')},
// 4. fala pouco, e como gente
(t,s)=>{const[a,b,c,d]=s.d,vo=s.q('volta')-.3,ge=s.q('gente')-.4,de=s.q('dez')-.25,re=s.q('resto')-.25;
  return voo(t,[560,330,1.100],[ge,680,330,1.080,.8],[re,640,330,1.020,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+O.madeira(556)
   +bota(t,{x:120,y:220,w:260,h:290,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:3,olha:1}),0,1.240))
   +(t>vo-.4&&t<ge+.3?bota(t,{x:560,y:180,w:440,h:300,t0:vo-.4,de:'dir',dur:.36,t1:ge-.03,para:'dir',sd:4},()=>em(0,0,O.caderno(lista(7,i=>`<path d="M30 ${50+i*28}H${180-(i*37%50)}" stroke="${C.cin}" stroke-width="8" stroke-linecap="round"/>`)),0,1))+xis(t,vo+.3,770,320,90,{cor:C.ver,esp:18,s:3}):'')
   +(t>ge?bota(t,{x:470,y:184,w:300,h:130,g:-3,t0:ge,de:'cima',dur:.3,sd:5},()=>peca(corta(296,126,8,1.800),C.pap,txt(b,148,88,84,{a:'middle',f:'l'}))+(t>de?`<path d="M30 74L268 52" stroke="${C.ver}" stroke-width="12" stroke-linecap="round"/>`:'')):'')
   +(t>de?bota(t,{x:470,y:350,w:430,h:130,t0:de,de:'perto',dur:.28,sd:6},()=>O.balao(c,430,70,C.fol,C.pap,'esq',5)):'')
   +(t>re?bota(t,{x:940,y:150,w:210,h:400,g:3,t0:re,de:'dir',dur:.36,sd:7},()=>O.celular(lista(9,i=>`<path d="M16 ${50+i*32}H${160-(i*47%60)}" stroke="${i?C.cin:C.tin}" stroke-width="${i?9:15}" stroke-linecap="round"/>`),200,390)):''))
   +poeTira(t,s.q('pouco')-.25,a,72,400,34,-2,'esq',{cor:C.tin,tin:C.am})+(t>re?poeTira(t,re+.15,d,46,900,40,2,'dir',{cor:C.tom,tin:C.pap}):'')},
// 5. o freio
(t,s)=>{const[a,b]=s.d,fr=s.q('freio')-.25,en=s.q('enviar')-.3,re=s.q('repete')-.3,es=s.q('espera')-.3;
  return voo(t,[480,330,1.140],[en,640,330,1.060,.8],[es,620,330,1.100,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:130,y:226,w:260,h:330,t0:s.c+.05,de:'cima',dur:.42,sd:3},()=>em(0,0,O.freio(t>fr+.2?1:0),0,1.560))
   +(t>en?bota(t,{x:470,y:140,w:420,h:180,g:-2,t0:en,de:'baixo',dur:.34,sd:4},()=>peca(corta(416,176,8,1.900),C.pap,txt(a,30,60,38)+lista(3,i=>`<path d="M30 ${92+i*26}H${380-(i*67%130)}" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`))):'')
   +(t>re?bota(t,{x:910,y:280,w:240,h:270,t0:re,de:'dir',dur:.36,sd:5},()=>em(0,0,O.teco(t,{modo:t>es?4:3,olha:-1}),0,1.120)):'')
   +(t>es?bota(t,{x:560,y:372,w:300,h:130,t0:es,de:'perto',dur:.24,sd:6},()=>O.balao(b,290,78,C.am,C.tin,'dir',5)):''))},
// 6. um pedido só
(t,s)=>{const[a,b,c]=s.d,um=s.q('um')-.25,vi=s.q('Vinte')-.2,df=s.q('defeitos')-.6;
  return voo(t,[430,330,1.120],[vi,740,330,1.060,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))+O.madeira(556)
   +bota(t,{x:170,y:268,w:260,h:290,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,O.teco(t,{modo:t<vi?1:0,cor:C.fol,olha:1}),0,1.120))
   +(t>um?bota(t,{x:300,y:172,w:360,h:110,t0:um+.1,de:'perto',dur:.26,sd:4},()=>O.balao('Como é o meu dia?',360,34,C.pap,C.tin,'esq',5)):'')
   +(t>vi?lista(20,i=>{const k=vi+.1+i*.05,x=690+(i%5)*98,y=160+Math.floor(i/5)*92,e=t>df+i*.03;return doze(t)>k?em(x,y+(e?Math.sin(i*3)*8:0),peca(corta(86,80,i+20,1.200),e?C.ver:[C.ceu,C.am,C.ros,C.pap][i%4],em(9,6,O.ferramenta(['engrenagem','chave','morsa','lapis','trena','alicate','motor','fenda','placa','controle'][i%10],.68)))+(e?`<path d="M20 20L66 62M66 20L20 62" stroke="${C.pap}" stroke-width="10" stroke-linecap="round"/>`:''),e?(i%3-1)*9:0):''}):''))
   +(t>um?poeTira(t,um,a,70,360,40,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>vi?poeTira(t,vi,t>df?c:b,60,930,40,2,'dir',{cor:t>df?C.ver:C.pap,tin:t>df?C.pap:C.tin}):'')},
// 7. o nome é seu
(t,s)=>{const[a,b,c]=s.d,no=s.q('nome')-.3,ex=s.f(1)-.1,te=s.q('Teco')-.35;
  return t<ex+.3?voo(t,[640,330,1.080])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))+O.madeira(556)+bota(t,{x:500,y:220,w:280,h:300,t0:s.c+.03,de:'baixo',dur:.38,t1:ex-.03,para:'esq',sd:3},()=>em(0,0,O.teco(t,{modo:0,cor:C.azu}),0,1.300)+(t>no?bota(t,{x:44,y:150,w:200,h:90,g:-4,t0:no,de:'perto',dur:.26,sd:4},()=>peca(corta(196,86,8,1.500),C.am,mao(Math.floor(t*2)%2?'?':'? ?',98,64,62))):'')))
     +poeTira(t,s.c+.12,a,60,640,30,-2,'esq',{cor:C.tin,tin:C.pap,t1:no-.05,para:'cima'})+(t>no?poeTira(t,no,b,80,640,30,-2,'perto',{cor:C.am,t1:ex-.05,para:'cima'}):'')
   :voo(t,[640,330,1.040],[te,670,330,1.050,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))+bota(t,{x:120,y:170,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +bota(t,{x:560,y:200,w:260,h:300,t0:s.q('Sônia')-.3,de:'baixo',dur:.36,sd:6},()=>em(0,0,O.gente({...SONIA,boca:1,olha:1,pisca:pisca(t)}),0,1.080))
     +(t>te?bota(t,{x:870,y:240,w:260,h:290,t0:te,de:'dir',dur:.34,sd:7},()=>em(0,0,O.teco(t,{modo:3,olha:-1}),0,1.120)):''))
     +(t>te?poeTira(t,te+.15,c,84,1000,90,3,'perto',{cor:C.am}):'')}];
CENAS['jarvis-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'baixo',5:'dir',6:'esq'};
CENAS['jarvis-teoria'].capa={cena:0,t:s=>s.fim-.3};}
