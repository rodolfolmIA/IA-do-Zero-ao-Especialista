// Na padaria, quem anota lê o pedido de volta. O assistente faz igual, com o "sim" da pessoa.
{const atende=(t,o={})=>O.gente({pele:'#6b432c',cabelo:'#1d120c',tipo:'tranca',roupa:C.fol,gola:C.pap,pisca:pisca(t),...o});
CENAS['jarvis-acao-teoria']=[
// 1. o balcão
(t,s)=>{const[a,b]=s.d,le=s.q('lê')-.2,is=s.q('isso')-.35,so=s.f(1)-.1;
  return voo(t,[620,330,1.060],[so,700,330,1.040,.8])(O.listras('#d99a5b','#e2a869')
   +bota(t,{x:640,y:170,w:280,h:330,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,atende(t,{boca:t<so?1+Math.floor(t*6)%2:2,olha:t>so?1:-1}),0,1.160))
   +bota(t,{x:270,y:216,w:260,h:300,t0:s.c+.2,de:'esq',dur:.4,sd:4},()=>em(t>so?mist(0,-420,suave(lim((doze(t)-so-.5)/.8))):0,0,O.gente({pele:'#e6b08a',cabelo:'#2a1a12',tipo:'curto',roupa:C.azu,boca:t>is&&t<so?2:0,olha:1,barba:1,pisca:pisca(t+1)}),0,1.060))
   +`<path d="M-500 470H1800V900H-500Z" fill="${C.mae}"/><path d="M-500 470H1800V500H-500Z" fill="${C.mad}"/>`
   +em(840,404,O.pao(),0,.7)+em(930,404,O.pao(),6,.7)+em(1050,388,O.xicara(t),0,.96)
   +(t>le&&t<so+.2?bota(t,{x:900,y:170,w:300,h:110,t0:le,de:'perto',dur:.26,sd:5},()=>O.balao(t>is?b:'…',t>is?290:170,58,C.pap,C.tin,'esq',5)):''))
   +(t>le?poeTira(t,le+.1,a,60,t>so?640:400,30,-1.500,'cima',{cor:C.tin,tin:C.am}):'')},
// 2. três listas
(t,s)=>{const L=s.d,h=[s.q('Sozinho')-.25,s.q('pergunta')-.35,s.q('Nunca')-.25],P=[['ler','contar','rascunhar'],['criar','mudar','enviar'],['dinheiro','porta','apagar']],X=[60,460,860],K=[C.fol,C.am,C.ver];
  return voo(t,[640,330,1.090],[h[0],440,330,1.080,.7],[h[1],640,330,1.060,.7],[h[2],840,330,1.080,.7],[s.fim-.8,640,330,1,.7])(O.painel()
   +L.map(([tit,it],i)=>t>h[i]?bota(t,{x:X[i],y:120,w:360,h:440,g:[-1.500,.8,-1][i],t0:h[i],de:'baixo',dur:.36,sd:i+3},()=>peca(corta(352,430,i+13,2),C.pap,`<path d="${corta(352,92,i+23,1.500)}" fill="${K[i]}"/>`+txt(tit,176,62,i===1?42:50,{a:'middle',cor:i===1?C.tin:C.pap})+it.map((x,j)=>{const k=s.q(P[i][j])-.25;return t>k?em(24,112+j*102,em(0,0,O.ferramenta([['livro','trena','lapis'],['encaixe','chave','caixapostal'],['balanca','porta','estilete']][i][j],.8))+txt(x,98,56,46)):''}).join(''))):t>s.c+.1+i*.1?`<path d="${corta(344,422,i+43,1.600)}" transform="translate(${X[i]+4} 124)" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="16 12"/>`:'').join(''))
   +(t<h[0]?poeTira(t,s.c+.15,'três listas',66,640,30,-2,'cima',{cor:C.am,t1:h[0]-.05,para:'cima'}):'')},
// 3. quatro dados
(t,s)=>{const[a,L,q]=s.d,h=['pessoa','dia','hora','duração'].map(w=>s.q(w)-.25),fa=s.f(1)-.1,pe=s.q('pergunta')-.3,I=['cracha','planta','relogio','trena'];
  return voo(t,[640,330,1.040],[fa,664,340,1.040,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))+O.madeira(560)
   +L.map((x,i)=>{const x0=80+i*284,vaz=i===3&&t>fa;return t>h[i]&&!vaz?bota(t,{x:x0,y:190,w:264,h:270,g:[-2,1.500,-1,2][i],t0:h[i],de:'baixo',dur:.3,sd:i+3},()=>peca(corta(256,262,i+13,1.900),[C.am,C.ros,C.pap,C.fol][i],(i===0?em(56,12,O.gente({...NEIDE,pisca:pisca(t)}),0,.60):i===1?em(64,28,O.calendario('19',C.ver,60),0,1):i===2?em(128,100,`<g transform="scale(.76)">`+O.relogio(15,90)+'</g>'):em(128,100,recorta(`<circle r="68" fill="${C.pap}"/><path d="M0 0V-58A58 58 0 1 1 -1 -58Z" fill="${C.azu}"/>`)))+txt(x,128,236,46,{a:'middle',cor:i===3?C.pap:C.tin}))):`<path d="${corta(248,254,i+43,1.500)}" transform="translate(${x0+4} 194)" fill="${vaz?'#efe6d3':'none'}" stroke="${vaz?C.ver:C.tin}" stroke-opacity="${vaz?1:.4}" stroke-width="${vaz?8:4}" stroke-dasharray="16 12"/>`+(vaz?txt(q,x0+128,366,170,{a:'middle',cor:C.ver}):'')}).join('')
   )+(t>pe?poeTira(t,pe,'por quanto tempo?',54,860,476,-2,'perto',{cor:C.ver,tin:C.pap}):'')
   +poeTira(t,s.c+.12,a,64,640,40,-2,'cima',{cor:C.tin,tin:C.am})},
// 4. três: da manhã ou da tarde?
(t,s)=>{const[a,b,c]=s.d,ma=s.q('manhã')-.3,ta=s.q('tarde')-.3,ad=s.f(1)-.1,cu=s.q('custar')-.3;
  return voo(t,[640,330,1.100],[ma,560,330,1.060,.6],[ta,720,330,1.060,.6],[ad,640,330,1.020,.7])(
   `<path d="M-500-200H640V900H-500Z" fill="${C.pet}"/><path d="M640-200H1800V900H640Z" fill="${C.am}"/>`+lista(16,i=>`<circle cx="${60+(i*137%540)}" cy="${40+(i*89%320)}" r="${2+i%3}" fill="${C.pap}"/>`)
   +em(200,190,`<path d="M0-62A62 62 0 1 0 52 34A48 48 0 1 1 0-62Z" fill="${C.pap}"/>`)+em(1090,180,O.sol(56,C.ver))
   +bota(t,{x:530,y:190,w:220,h:220,t0:s.c+.04,de:'perto',dur:.3,sd:3},()=>em(110,110,`<g transform="scale(1.180)">`+O.relogio(3,90)+'</g>'))
   +(t>ma?bota(t,{x:120,y:290,w:330,h:120,g:-3,t0:ma,de:'esq',dur:.32,sd:4},()=>peca(corta(324,112,14,1.900),C.pap,txt(b,162,76,58,{a:'middle'}))):'')
   +(t>ta?bota(t,{x:840,y:290,w:330,h:120,g:3,t0:ta,de:'dir',dur:.32,sd:5},()=>peca(corta(324,112,15,1.900),C.pap,txt(c,162,76,58,{a:'middle'}))):''))
   +(t>ad?poeTira(t,ad+.1,'adivinhar: 2 segundos',46,350,470,-2,'baixo',{cor:C.pap}):'')+(t>cu?poeTira(t,cu,'custo: 1 compromisso',46,930,476,2,'baixo',{cor:C.ver,tin:C.pap}):t<ma?poeTira(t,s.c+.2,'às '+a,70,640,42,-2,'cima',{cor:C.tin,tin:C.am,t1:ma-.05,para:'cima'}):'')},
// 5. o interfone (pergunta)
(t,s)=>{const[a]=s.d,to=s.q('toca')-.2,vo=s.q('voz')-.3,po=s.q('pode')-.25;
  return voo(t,[430,330,1.120],[vo,640,330,1.040,.8])(fundo('#7d95a0',pontos('#889fa9',-60,-60,44,32,21,8))+O.madeira(560)
   +em(760,222,O.portao(0))
   +bota(t,{x:140,y:150,w:240,h:350,t0:s.c+.05,de:'cima',dur:.4,sd:3},()=>em(0,0,O.interfonao(t,t>to&&t<po+2?1:0),0,1.500))
   +(t>to&&t<vo+.4?em(420,240,O.som(t,5,C.ver,60)):'')
   +(t>po?bota(t,{x:400,y:170,w:380,h:140,t0:po,de:'perto',dur:.24,sd:4},()=>O.balao(a,370,62,C.pap,C.tin,'esq',5)):'')
   +(t>vo?bota(t,{x:440,y:330,w:200,h:220,t0:vo,de:'baixo',dur:.34,sd:5},()=>em(0,0,O.teco(t,{modo:2,olha:t>po?-1:1}),0,.96)):'')
   +(t>vo+.6?bota(t,{x:872,y:286,w:140,h:180,t0:vo+.6,de:'perto',dur:.3,sd:6},()=>`<path d="M70 16Q112 16 112 64Q112 92 96 104Q134 116 138 176H2Q6 116 44 104Q28 92 28 64Q28 16 70 16Z" fill="${C.tin}"/>`+txt('?',70,92,66,{a:'middle',cor:C.pap})):''))},
// 6. duas saídas
(t,s)=>{const[a,b]=s.d,pa=s.q('parar')-.4,fr=s.f(1)-.1,de=s.q('desfaz')-.3;
  return voo(t,[400,330,1.100],[fr,720,330,1.050,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+O.madeira(560)
   +(t<pa?`<ellipse cx="350" cy="420" rx="150" ry="86" fill="none" stroke="${C.mae}" stroke-width="5" stroke-dasharray="16 12"/>`:bota(t,{x:200,y:310,w:300,h:220,t0:pa,de:'cima',dur:.34,sd:3},()=>em(150,120,O.toque(t>pa+.6&&t<pa+.95?1:0,C.ver,a),0,1.340)))
   +(t>fr?bota(t,{x:840,y:240,w:280,h:310,t0:fr,de:'dir',dur:.38,sd:4},()=>em(0,0,O.gente({...SONIA,boca:t>de?1+Math.floor(t*6)%2:0,olha:-1,pisca:pisca(t)}),0,1.120)):'')
   +(t>de?bota(t,{x:470,y:170,w:380,h:130,t0:de,de:'perto',dur:.26,sd:5},()=>O.balao(b,370,58,C.pap,C.tin,'dir',5))+em(640,400,`<g transform="rotate(${n1(-lim((doze(t)-de)/.8)*180)})">`+recorta(`<path d="M-66 0A66 66 0 1 1 -10 65" fill="none" stroke="${C.tom}" stroke-width="22" stroke-linecap="round"/><path d="M-102-4L-66 40L-32-6Z" fill="${C.tom}"/>`)+'</g>'):''))
   +poeTira(t,s.c+.12,'duas saídas',64,t<fr?380:640,40,-2,'esq',{cor:C.tin,tin:C.am})},
// 7. ele repete, você diz sim, ele mostra
(t,s)=>{const L=s.d.slice(0,3),h=[s.c+.06,s.q('Você')-.3,s.q('mostra')-.5],ex=s.f(1)-.1,ma=s.q('massa')-.7,X=[230,640,1050];
  return t<ex+.3?voo(t,[640,330,1.040])(O.painel()+X.map((x,i)=>t>h[i]?bota(t,{x:x-170,y:150,w:340,h:350,g:[-2,1,-1.500][i],t0:h[i],de:'baixo',dur:.34,t1:ex-.03,para:'cima',sd:i+3},()=>peca(corta(334,340,i+13,1.900),[C.ceu,C.am,C.ros][i],i===1?em(78,16,O.gente({...SONIA,boca:2,pisca:pisca(t)}),0,.74):em(74,24,O.teco(t,{modo:i?1:3}),0,.86)+(i?`<path d="M216 210l24 26 44-52" stroke="${C.fol}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''))+em(0,268,quebra(L[i],36,320,`700 36px ${TIT}`).map((l,j)=>txt(l,167,30+j*38,36,{a:'middle'})).join(''))):t<ex?`<path d="${corta(326,332,i+43,1.500)}" transform="translate(${x-166} 154)" fill="#1f4c55" stroke="${C.pap}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="16 12"/>`:'').join(''))
   :voo(t,[640,330,1.040],[ma,670,330,1.040,.8])(O.listras('#6d8f8c','#7a9c99')+O.madeira(540)+bota(t,{x:110,y:150,w:300,h:300,g:-2,t0:ex+.05,de:'esq',dur:.4,sd:5},()=>em(150,150,retrato('exemplo',0,pisca(t)),0,2.150))
     +bota(t,{x:660,y:150,w:420,h:420,t0:ex+.35,de:'baixo',dur:.4,sd:6},()=>em(70,0,O.gente({...SONIA,boca:1,pisca:pisca(t)}),0,1.180)+em(0,214,O.massa(t,SONIA.pele,SONIA.roupa),0,1)))
     +(t>ma?poeTira(t,ma+.1,s.d[3],58,880,52,2,'perto',{cor:C.am}):'')}];
CENAS['jarvis-acao-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'baixo',5:'esq',6:'dir'};
CENAS['jarvis-acao-teoria'].capa={cena:0,t:s=>s.fim-1.4};}
