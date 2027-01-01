// Da reclamação ao conserto: a página em branco vira um fantasma, e cada etapa com o Claude chega mais perto de mandá-lo embora.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const fantasma=(t,o=0)=>recorta(`<path d="M0 236V26Q0 0 26 0H148L192 44V236${'q-16 30-32 0'.repeat(6)}Z" fill="#fff"/>`)+`<path d="M0 236V26Q0 0 26 0H148L192 44V236${'q-16 30-32 0'.repeat(6)}Z" fill="#fff" stroke="${C.azu}" stroke-width="7" stroke-linejoin="round"/><path d="M148 0V44H192Z" fill="${C.ceu}" stroke="${C.azu}" stroke-width="6" stroke-linejoin="round"/>`+O.olhos(t,62,126,96,21,o*6,4)+`<ellipse cx="94" cy="154" rx="15" ry="${n1(17+Math.sin(t*5)*4)}" fill="${C.tin}"/>`,
 cart=(t,boca=0,cheio=0)=>O.carrinho(C.tom,cheio?[[56,C.am],[100,C.ceu],[144,C.ros]].map(([x,c],i)=>t>cheio+i*.12?em(x,mist(-120,-20,volta(lim((t-cheio-i*.12)/.3))),recorta(`<path d="M0 0H44V50H0Z" fill="${c}"/>`)):'').join(''):'')+`<path d="M50 24H196L180 100H62Z" fill="${C.tom}"/>`+O.olhos(t,96,150,50,15,0,3)+(boca?`<ellipse cx="123" cy="84" rx="14" ry="9" fill="${C.tin}"/>`:`<path d="M106 80q17 12 34 0" stroke="${C.tin}" stroke-width="6" fill="none" stroke-linecap="round"/>`),
 pedido=(t,ap,x='')=>O.janela(640,490,{tit:'seus pedidos',sd:81},[0,1].map(i=>em(34,26+i*84,`<path d="M0 0H570V68H0Z" fill="${['#f6dfa6','#cfe2e8'][i]}"/><circle cx="36" cy="34" r="20" fill="${[C.tom,C.fol][i]}"/><path d="M76 34h${[280,210][i]}" stroke="#071315" stroke-opacity=".3" stroke-width="15" stroke-linecap="round"/>`)).join('')+em(100,232,O.tecla('Repetir pedido',440,C.tom,ap,58))+x);
CENAS['github-claude-exemplo']=[
// 1. o clique e o fantasma
(t,s)=>{const L=s.d,c=s.q('clica')-.1,b=s.q('branco')-.5,e=s.q('Eu')-.35,d=s.q('Dá')-.3,l=s.q('linha')-.4,q=suave(lim((t-b)/.3));if(t>c+.35)ev(c+.35,'clique',.5);
  return voo(t,[470,340,1.130],[e-.1,640,344,1.035,.8])(areia()+O.madeira(604)
   +bota(t,{x:80,y:96,w:640,h:490,g:-1,t0:-9,sd:3},()=>pedido(t,t>c+.3&&t<c+.55,q>0?`<path d="M4 2H636V${n1(2+436*q)}H4Z" fill="#fff"/>`:''))
   +(t<b+.4?em(anda(t,[[s.c,760],[c+.25,560]]),anda(t,[[s.c,540],[c+.25,424]]),O.cursor(1.100)):'')
   +(t>b+.25?em(300+Math.sin(t*1.600)*22,mist(330,212,volta(lim((t-b-.25)/.4)))+Math.sin(t*3)*10,e2(fantasma(t,t>e?1:0),Math.max(.05,volta(lim((t-b-.25)/.4)))*1.100),Math.sin(t*2)*3):'')
   +poeTira(t,b+.5,L[1],84,400,470,-2,'baixo',{cor:C.azu,tin:C.pap})
   +bota(t,{x:850,y:272,w:320,h:340,t0:e,de:'dir',dur:.34,sd:6},()=>quem(t,'exemplo',1.100))+(t>d&&t<l+.1?txt('?',790,250+Math.sin(t*6)*8,170,{a:'middle',cor:C.ver}):'')+poeTira(t,l,'sem código?',92,950,96,-3,'perto',{cor:C.tom,tin:C.pap}))},
// 2. a issue em quatro quadros
(t,s)=>{const L=s.d,i0=s.q('issue')-.4,T=[s.q('acontece')-.35,s.q('deveria')-.35,s.q('saber')-.3,s.q('mexer')-.5],fr=s.q('frete')-.35,ok=T[2]+1,CC=['#f2c9bd','#c9dcb4','#f6dfa6','#cfe2e8'],XY=[[20,14],[588,14],[20,232],[588,232]];
  return rosa()+voo(t,[640,344,1.040],[T[0]-.1,480,300,1.180,.7],[T[1]-.05,800,300,1.180,.6],[T[2]-.1,480,392,1.180,.7],[T[3]-.05,800,392,1.180,.6],[fr+.6,640,344,1.035,.7])(O.madeira(618)
   +bota(t,{x:56,y:72,w:1170,h:510,t0:-9,sd:4},()=>O.janela(1170,510,{tit:'Nova issue',barra:C.pet,sd:82},XY.map(([x,y],i)=>em(x,y,`<path d="M0 0H560V206H0Z" fill="${t>T[i]?CC[i]:'#efe8d8'}"/>`+(t>T[i]?em(18,16,tira(L[i],56,[C.ver,C.fol,C.azu,C.tin][i],C.pap,i+3).s,-2):txt(String(i+1),280,146,120,{a:'middle',cor:'#ddd2ba'})))).join('')
     +(t>T[0]+.1?em(440+Math.sin(t*2)*8,46+Math.sin(t*3)*5,e2(fantasma(t,-1),.620)):'')
     +(t>T[1]+.1?em(mist(1180,930,suave(lim((t-T[1]-.1)/.45))),62,e2(cart(t),.980)):'')
     +(t>T[2]+.2?em(70,342,O.tecla('Repetir',230,C.tom,t>ok-.1&&t<ok+.15,50))+em(230,390,O.cursor(.760))+(t>ok+.2?em(360,344,e2(cart(t,1),.560)):'')+certo(t,ok+.45,520,360,46,{esp:20}):'')
     +(t>T[3]+.1?em(820,342,e2(O.caminhao(0,txt('frete',200,126,104,{a:'middle',cor:C.azu}),C.pap),.440)):'')+(t>fr?em(806,414,e2(O.faixa(400,'',7),.620),-4):''))))},
// 3. o plano antes do código
(t,s)=>{const L=s.d,c=s.q('chamei')-.35,p=s.q('plano')-.4,a=s.q('antes')-.3,te=s.q('tela')-.4,nu=s.q('número')-.4,ca=s.q('carrinho')-.35,li=s.q('lista')-.4,eu=s.q('eu')-.3,ok=s.q('pode')-.35,X=1290;
  return voo(t,[640,338,1.045],[te-.15,X+640,344,1.035,1])(claro()+O.madeira(604)+em(1500,0,O.madeira(604))
   +bota(t,{x:70,y:96,w:640,h:200,g:-1,t0:s.c+.05,de:'esq',dur:.32,sd:3},()=>O.recado(t,'Você','Claude, leia a issue e me mostre o plano.',640,{z:54}))
   +bota(t,{x:250,y:300,w:520,h:290,g:1.500,t0:p,de:'baixo',dur:.32,sd:5},()=>peca(corta(520,276,6,2),C.pap,`<path d="M0 0H520V84H0Z" fill="${C.am}"/>`+txt(L[0],32,62,60)+[0,1,2].map(i=>t>p+.3+i*.2?txt(String(i+1),34,138+i*54,46,{cor:C.tom})+`<path d="M84 ${122+i*54}h${[360,290,330][i]}" stroke="${C.cin}" stroke-width="16" stroke-linecap="round"/>`:'').join('')))
   +poeTira(t,a,'antes do código',62,962,404,-3,'dir',{cor:C.tom,tin:C.pap})
   // a tela manda uma coisa, o carrinho espera outra
   +em(X,0,bota(t,{x:60,y:250,w:360,h:320,g:-1,t0:-9,sd:6},()=>O.janela(360,300,{tit:'a tela',sd:84},em(28,60,O.tecla('Repetir',300,C.tom,t>nu-.1&&t<nu+.15,66))+O.olhos(t,130,230,206,20,6,0)))
     +em(850,300,e2(cart(t,t>li?1:0),1.700))
     +(t>nu?em(anda(t,[[nu,330],[nu+.8,700],[li-.1,700],[li+.2,640]]),anda(t,[[nu,420],[nu+.8,360]])+(t>li?Math.sin(t*20)*2:0),peca(corta(200,104,5,2),C.am,txt('nº 31',100,72,64,{a:'middle'})),t>li?-9:0):'')+xis(t,li+.25,746,412,58,{esp:20,t1:eu})
     +bota(t,{x:790,y:56,w:300,h:200,t0:li-.05,t1:ok-.1,para:'cima',de:'perto',dur:.3,sd:7},()=>peca(`M24 0H276Q300 0 300 24V156Q300 180 276 180H210L170 226L166 180H24Q0 180 0 156V24Q0 0 24 0Z`,C.pap,[0,1,2].map(i=>`<circle cx="44" cy="${44+i*46}" r="13" fill="${[C.am,C.ceu,C.ros][i]}"/><path d="M76 ${44+i*46}h${[180,140,170][i]}" stroke="${C.tin}" stroke-opacity=".35" stroke-width="15" stroke-linecap="round"/>`).join('')))
     +bota(t,{x:420,y:316,w:280,h:300,t0:eu,de:'baixo',dur:.32,sd:5},()=>quem(t,'exemplo',.960))+poeTira(t,ok,L[1],116,470,70,-3,'perto',{cor:C.fol,tin:C.pap})))},
// 4. a cópia, as doze linhas, o teste e a espera
(t,s)=>{const L=s.d,b=s.q('branch')-.35,d=s.q('doze')-.5,cri=s.q('Criou')-.35,fa=s.q('falha')-.2,an=s.q('antigo')-.2,pa=s.q('parou')-.3,es=s.q('esperando')-.3,n=Math.max(0,Math.min(12,Math.floor((t-d)/.07)));
  return esc()+voo(t,[500,330,1.120],[b-.1,640,344,1.035,.8],[pa-.1,740,352,1.100,.9])(O.via('M-300 150H1900',C.tom)+O.estacao(t,400,150,-9,C.am)
   +bota(t,{x:70,y:88,w:260,h:210,g:-1.500,t0:-9,sd:4},()=>O.janela(260,200,{tit:'no ar',barra:C.fol,sd:85},O.olhos(t,90,170,60,17,0,4,C.tin,1)+`<path d="M112 100q18 12 36 0" stroke="${C.tin}" stroke-width="7" fill="none" stroke-linecap="round"/>`))+lista(3,i=>{const q=(t*.5+i/3)%1;return txt('z',n1(300+q*50),n1(126-q*60),Math.round(34+q*26),{cor:C.pap})})
   +O.via('M400 150C520 150 480 470 620 470H1120',C.azu,suave(lim((t-b)/.8)))+poeTira(t,b,L[0],84,300,400,-3,'esq',{cor:C.azu,tin:C.pap})
   +bota(t,{x:560,y:216,w:300,h:230,g:-1,t0:d-.15,de:'baixo',dur:.3,sd:6},()=>O.janela(300,226,{barra:C.azu,sd:86},lista(n,i=>`<path d="M${24+(i/6|0)*136} ${26+(i%6)*26}h${[104,76,92,110,64,96][(i*5+(i/6|0))%6]}" stroke="${i%3?C.fol:C.tom}" stroke-width="13" stroke-linecap="round"/>`)))+poeTira(t,d+.5,L[1],70,710,436,2,'baixo',{cor:C.am})
   +bota(t,{x:900,y:196,w:330,h:250,g:1.500,t0:cri,de:'dir',dur:.3,sd:7},()=>peca(corta(320,244,7,2),C.pap,`<path d="M0 0H320V66H0Z" fill="${C.pet}"/>`+txt(L[2],160,50,50,{a:'middle',cor:C.pap})+[[fa,'antigo',C.ver],[an+.5,'novo',C.fol]].map(([h,x,c],i)=>t>h?`<circle cx="52" cy="${114+i*78}" r="30" fill="${c}"/>`+(i?`<path d="M38 192l10 12 20-25" stroke="${C.pap}" stroke-width="9" fill="none" stroke-linecap="round"/>`:`<path d="M40 102l24 24m0-24l-24 24" stroke="${C.pap}" stroke-width="9" stroke-linecap="round"/>`)+txt(x,102,132+i*78,54):'').join('')))
   +(t>pa?em(1120,470,`<circle r="34" fill="${C.pap}"/><circle r="27" fill="${C.ver}"/>`)+em(1086,anda(t,[[pa,700],[pa+.35,470]]),O.aceno('#ecb48c',C.azu),Math.sin(t*4)*4,1.050):'')
   +(t>es?lista(3,i=>t>es+i*.22?`<circle cx="${860+i*54}" cy="${n1(536-Math.max(0,Math.sin(t*5-i))*14)}" r="16" fill="${C.pap}"/>`:''):''))},
// 5. três conferências, o carrinho abre, a issue se fecha
(t,s)=>{const L=s.d,T=[s.q('Poucas')-.3,s.q('Testes')-.3,s.q('Frete')-.3],v=s.q('versão')-.45,c=s.q('cliquei')-.1,k=s.q('carrinho')-.35,ab=s.q('abriu')-.25,ap=s.q('aprovei')-.35,i=s.q('issue')-.3,f=s.q('fechou')-.3,X=1250;if(t>c+.35)ev(c+.35,'clique',.5);
  return verde()+voo(t,[520,340,1.090],[v-.1,X+560,344,1.050,1])(O.madeira(604)+em(1500,0,O.madeira(604))
   +bota(t,{x:90,y:66,w:640,h:530,g:-1,t0:-9,sd:5},()=>recorta(`<path d="M0 20H620V520H0Z" fill="${C.mad}"/>`)+`<path d="${corta(576,452,6,2)}" transform="translate(22 52)" fill="${C.pap}"/><path d="M220 0H400V50H220Z" fill="${C.cin}" stroke="${C.pap}" stroke-width="4"/>`+T.map((h,j)=>`<path d="M54 ${96+j*130}h76v76h-76z" fill="none" stroke="${C.tin}" stroke-width="7"/>`+(t>h?txt(L[j],160,154+j*130,54):`<path d="M164 ${136+j*130}h${[300,340,290][j]}" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/>`)).join(''))
   +T.map((h,j)=>risca(t,h+.35,.3,[[160,206+j*130],[186,232+j*130],[244,160+j*130]],{cor:C.fol,esp:20})).join('')
   +bota(t,{x:760,y:300,w:280,h:310,t0:-9,sd:6},()=>quem(t,'exemplo',1))
   +em(X,0,bota(t,{x:60,y:84,w:640,h:500,g:1,t0:-9,sd:3},()=>pedido(t,t>c+.3&&t<c+.55,t>k-.1?`<path d="M4 2H636V438H4Z" fill="#e3f0d8"/>`:''))+poeTira(t,v+.5,'versão de teste',56,500,44,2,'cima',{cor:C.am})
     +(t<k+.3?em(anda(t,[[v+.4,760],[c+.25,540]]),anda(t,[[v+.4,560],[c+.25,414]]),O.cursor(1.100)):'')
     +(t>k?em(mist(-420,190,volta(lim((t-k)/.5))),246,e2(cart(t,t>ab?1:0,ab),1.700)):'')+(t>k&&t<k+1.300?em(mist(330,760,suave(lim((t-k-.1)/1)))+Math.sin(t*20)*8,mist(190,-320,suave(lim((t-k-.1)/1))),fantasma(t,1),12):'')
     +bota(t,{x:800,y:292,w:300,h:320,t0:v+.35,t1:ap-.3,para:'baixo',de:'baixo',dur:.32,sd:7},()=>quem(t,'exemplo',1.040))+bota(t,{x:780,y:150,w:330,h:200,g:-2,t0:ap-.2,de:'dir',dur:.3,sd:8},()=>peca(corta(320,190,6,2),t>f?'#c9dcb4':C.am,txt('issue 31',160,70,64,{a:'middle'})+`<path d="M40 104H280M40 140H220" stroke="#071315" stroke-opacity=".3" stroke-width="15" stroke-linecap="round"/>`))
     +poeTira(t,ap,'aprovado',92,900,388,-4,'perto',{cor:C.fol,tin:C.pap})+poeTira(t,f,'fechada',66,950,232,3,'perto',{cor:C.tom,tin:C.pap})+(t>f+.2?O.brilho(t,[[770,140,30],[1120,170,34],[1100,360,26]],C.pap):'')))},
// 6. fecho
fecho(areia,'exemplo',['Plano','Teste'],[290,300,390],66,'modelo',(t,o)=>bota(t,{x:470,y:424,w:210,h:190,g:-4,t0:o,de:'baixo',dur:.28,sd:5},()=>peca(corta(210,180,6,2),C.pap,`<path d="M0 0H210V56H0Z" fill="${C.tom}"/>`+txt('issue',105,42,44,{a:'middle',cor:C.pap})+lista(3,i=>`<path d="M24 ${88+i*32}h${[150,110,136][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`))))];
CENAS['github-claude-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo'};
capa('github-claude-exemplo',()=>claro()+O.madeira(604),['Da reclamação',112,90,30,C.am,C.tin,-1.500],['ao conserto',112,330,170,C.tom,C.pap,1.500],()=>em(110,336,e2(fantasma(1,1),1.200),-5)+em(900,324,quem(1,'exemplo',1.060)));}
