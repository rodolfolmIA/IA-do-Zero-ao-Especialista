// O mapa do celular: a viagem inteira é contada uma vez, e as curvas chegam uma a uma.
{const terra=()=>fundo('#cfe0c0',pontos('#bcd2ab',-60,-60,44,32,21,8)),ruas=()=>`<g fill="none" stroke="#fffaf0" stroke-linecap="round" stroke-linejoin="round"><path d="M-200 500H900V300H1500M300 800V180H1500M620 800V-100M900 300V-100M-200 180H300M1120 300V900" stroke-width="58"/></g><g fill="none" stroke="#e3d9c2" stroke-width="4" stroke-dasharray="22 18"><path d="M-200 500H900V300H1500M300 800V180H1500M620 800V-100M1120 300V900"/></g>`+[[60,40,180,100],[380,240,190,200],[690,350,150,100],[960,20,210,110],[700,40,140,90],[380,40,190,90],[60,250,190,190]].map(([x,y,w,h],i)=>`<path d="${corta(w,h,i+3,2)}" transform="translate(${x} ${y})" fill="${['#b4cf9f','#e9d9b4','#e6c3a8','#b4cf9f','#d8d2c4','#e9d9b4','#a9cbd1'][i]}"/>`).join(''),ROTA=[[120,500],[620,500],[620,180],[1040,180]],
 cap=(i,st,w=80,h=104)=>peca(corta(w,h,i+3,1.300),st===2?'#e9b3a6':st===1?'#cfe3c9':C.pap,txt(i+1,w/2,48,40,{a:'middle',cor:st===2?C.ver:C.tin})+[0,1].map(k=>`<path d="M14 ${66+k*18}h${[w-28,w-44][k]}" stroke="${st===2?C.ver:C.cin}" stroke-width="7" stroke-linecap="round"/>`).join(''),0),
 seta1=(s,w,cor,z=46,esq)=>peca(esq?`M${w} 0H40L0 42L40 84H${w}Z`:`M0 0H${w-40}L${w} 42L${w-40} 84H0Z`,cor,txt(s,w/2+(esq?12:-12),58,z,{a:'middle',cor:cor===C.tom||cor===C.fol?C.pap:C.tin}));
CENAS['por-partes-teoria']=[
// 1. uma dica certa pela metade
(t,s)=>{const[di,me,pi]=s.d,a=s.q('peça')-.35,p=s.q('projeto')-.25,b=s.q('metade')-.25,q=suave(lim((doze(t)-b)/.5)),nota=()=>peca(corta(820,300,8,2.400),C.am,quebra(di,118,760,`700 118px ${TIT}`).map((l,i)=>txt(l,410,136+i*118,118,{a:'middle'})).join(''),0),Z='L452 60L392 124L440 186L388 244L420 340';
  return voo(t,[640,330,1.080],[b-.2,640,344,1.030,.7])(terra()+(t<a+.1?ruas():'')
   +(t>a?`<clipPath id="m0"><path d="M-40-40H410${Z}H-40Z"/></clipPath><clipPath id="m1"><path d="M900-40H410${Z}H900Z"/></clipPath>`+bota(t,{x:230,y:130,w:820,h:300,g:-2,t0:a,de:'perto',dur:.3,sd:4},()=>`<g transform="translate(${n1(-26*q)} 0) rotate(${n1(-3*q)})"><g clip-path="url(#m0)">${nota()}</g></g><g transform="translate(${n1(40*q)} ${n1(56*q)}) rotate(${n1(8*q)} 800 300)" opacity="${n1(1-.0*q)}"><g clip-path="url(#m1)">${nota()}</g></g>`):'')
   +(t>p?poeTira(t,p,pi,62,640,474,2,'baixo',{cor:C.pap,t1:b-.25,para:'baixo'})+(t<b-.1?xis(t,p+.5,640,516,70,{cor:C.ver,esp:18}):''):'')
   +(t>b+.45?certo(t,b+.45,300,200,50,{esp:20})+(()=>mao('?',1120,300,170,C.ver,8))():'')+(t>b+.1?poeTira(t,b+.1,me,62,560,500,-2,'baixo',{cor:C.tin,tin:C.am}):''))},
// 2. o destino inteiro, uma curva por vez
(t,s)=>{const[de,di,cv]=s.d,a=s.q('destino')-.35,b=s.f(1)-.15,c=s.q('curva')-.2,d=s.q('vez')-.3,q1=suave(lim((t-b)/.9)),q2=suave(lim((t-d)/.8)),x=mist(120,620,q1),y=mist(500,180,q2);
  return voo(t,[560,312,1.060],[b,560,380,1.260,.9],[d+.1,640,300,1.080,.9])(terra()+ruas()
   +(t>a+.25?`<path d="M${ROTA.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${C.azu}" stroke-width="20" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="${n1(lim((t-a-.25)/.8)*100)/100} 2"/>`:'')
   +(t>a?em(1040,176,bota(t,{x:-60,y:-150,w:120,h:150,t0:a,de:'cima',dur:.34,sd:3},()=>em(60,150,O.alfinete(C.ver,1.500))))+poeTira(t,a+.35,di,46,910,246,-2,'dir',{cor:C.tom,tin:C.pap,t1:b,para:'dir'}):'')
   +em(x-62,y-62,O.carro(t*200,C.tom),0,.360)
   +(t>c?bota(t,{x:700,y:330,w:210,h:170,t0:c,t1:d+.1,para:'dir',de:'dir',dur:.3,sd:5},()=>peca(corta(200,160,9,1.800),C.pet,`<path d="M58 132V86Q58 62 84 62H136M112 36L140 62L112 88" fill="none" stroke="${C.am}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" transform="translate(200 0) scale(-1 1)"/>`)):'')
   +(t>d+.2?bota(t,{x:340,y:200,w:210,h:170,t0:d+.2,de:'esq',dur:.3,sd:6},()=>peca(corta(200,160,9,1.800),C.pet,`<path d="M58 132V86Q58 62 84 62H136M112 36L140 62L112 88" fill="none" stroke="${C.am}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`)):'')
   +(t>c+.2?poeTira(t,c+.2,cv,54,350,392,-1,'esq',{cor:C.am}):''))},
// 3. o engano que se espalha
(t,s)=>{const[en,r5,r1]=s.d,a=s.q('engano')-.3,b=s.q('espalha')-.3,c=s.f(1)-.1,d=s.q('cinco')-.4,e=s.q('primeiro')-.5,f=s.q('um',2)-.4,M=[0,2,4,7,9],X=i=>100+i*90;
  return voo(t,[420,250,1.400],[b-.1,640,262,1.080,1],[e-.3,640,344,1.040,.9])(fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8))
   +lista(12,i=>{const k=M.indexOf(i),ve=k===0?t>a+.1:k>0&&t>b+k*.16;return bota(t,{x:X(i),y:180,w:80,h:104,t0:s.c+.03+i*.05,de:'cima',dur:.28,sd:i+3,mudo:i%3>0},()=>cap(i,ve?2:0))})
   +(t>a?risca(t,a+.1,.4,laco(140,232,62,72,3,1.200),{cor:C.am,esp:8,t1:c})+poeTira(t,a+.25,en,50,300,318,-3,'baixo',{cor:C.ver,tin:C.pap,t1:c,para:'baixo'}):'')
   +(t>d?poeTira(t,d,r5,72,1010,62,2,'dir',{cor:C.ver,tin:C.pap}):'')
   +(t>e?lista(12,i=>bota(t,{x:X(i),y:430,w:80,h:104,t0:e+i*.04,de:'baixo',dur:.28,sd:i+5,mudo:i%3>0},()=>cap(i,i?(t>f+i*.05?1:0):2))):'')
   +(t>f?poeTira(t,f,r1,72,1010,322,-2,'dir',{cor:C.fol,tin:C.pap}):''))},
// 4. quatro placas para o mesmo lado, ou cada uma para um lado
(t,s)=>{const[L,ca]=s.d,h=['serve','usar','regras','prazo'].map(w=>s.q(w)-.4),b=s.q('cada')-.25,q=suave(lim((doze(t)-b)/.45)),W=[440,420,300,280];
  return voo(t,[560,344,1.080],[b-.1,640,344,1.030,.7])(fundo('#a9cfae',pontos('#98c19e',-60,-60,44,32,21,8))+O.morros(560,'#8fb58a')+fundoChao()
   +em(0,0,recorta(`<path d="M500 90H530V640H500Z" fill="${C.mae}"/><circle cx="515" cy="84" r="24" fill="${C.am}"/>`))
   +L.map((x,i)=>{const g=[-1,1,-1,1][i]+q*[-13,15,12,-14][i],vira=q>.5&&i%2;return t>h[i]?bota(t,{x:vira?516-W[i]:470,y:136+i*100,w:W[i],h:84,t0:h[i],de:'dir',dur:.34,sd:i+3},()=>em(0,0,seta1(x,W[i],[C.am,C.pap,C.ceu,C.ros][i],50,vira),g)):''}).join('')
   +(t>b+.3?poeTira(t,b+.3,ca,50,890,520,-2,'baixo',{cor:C.tom,tin:C.pap}):''))},
// 5. doze capítulos, e a primeira mensagem em branco
(t,s)=>{const[ma,ca]=s.d,a=s.q('manual')-.3,b=s.q('doze')-.35;
  return voo(t,[640,344,1.060],[b,640,344,1.090,1.500])(fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8))
   +bota(t,{x:150,y:110,w:330,h:440,g:-4,t0:s.c+.05,de:'esq',dur:.38,sd:4},()=>em(0,0,O.apostila(ma,'',C.tom),0,1.260))
   +(t>b?lista(12,i=>bota(t,{x:590+(i%6)*96,y:158+Math.floor(i/6)*120,w:80,h:104,t0:b+i*.04,de:'perto',dur:.2,sd:i+3,mudo:i%3>0},()=>cap(i,0)))+poeTira(t,b+.5,ca,58,860,62,0,'cima',{cor:C.am}):'')
   +bota(t,{x:560,y:436,w:620,h:130,t0:s.c+.4,de:'baixo',dur:.34,sd:6},()=>peca(corta(610,120,7,1.800),C.pap,`<path d="M36 34V86" stroke="${C.tin}" stroke-width="${Math.floor(t*2)%2?7:0}"/>`+em(528,30,peca(roda(30,4,1),C.tom,`<path d="M-9 12V-12M-18-3L-9-13L0-3" transform="translate(9 1)" stroke="${C.pap}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)))))},
// 6. nem tudo se divide
(t,s)=>{const[[c1,r1],[c2,r2],[c3,r3]]=s.d,a=s.q('Cabe')-.3,ar=s.q('Peça')-.25,b=s.f(1)-.15,br=s.q('três')-.35,bo=s.q('resto')-.5,c=s.f(2)-.15,cr=s.q('Plano')-.35,T=(t0,x,cx,cor,tin,y=62)=>poeTira(t,t0,x,60,cx,y,-2,'cima',{cor,tin}),R=(t0,x,cx)=>poeTira(t,t0,x,76,cx,484,1.500,'baixo',{cor:C.tom,tin:C.pap});
  return voo(t,[640,344,1.060],[b,2040,344,1.060,1],[c,3440,344,1.060,1])(O.cortica()+(t<a+.3?poeTira(t,s.c+.1,'Dividir sempre?',92,640,230,-2,'perto',{cor:C.tin,tin:C.am,t1:a-.1,para:'esq'}):'')
   +(t>a?T(a,c1,640,C.am)+bota(t,{x:330,y:214,w:620,h:190,t0:a+.2,de:'esq',dur:.34,sd:4},()=>O.folha(620,180,{linhas:1,y0:92,m:60,cl:C.tin,sd:7})):'')+(t>ar?R(ar,r1,640)+certo(t,ar+.35,900,300,46,{esp:18}):'')
   +(t>b?T(b+.4,c2,2040,C.ceu)+lista(40,i=>{const x=1530+(i%10)*104,y=176+Math.floor(i/10)*74,p=i<3,ok=p?t>br+i*.14:t>bo+i*.012;return bota(t,{x,y,w:90,h:60,t0:b+.1+i*.012,de:'cima',dur:.24,sd:i+2,mudo:i%8>0},()=>peca(corta(90,60,i+4,1.200),ok?(p?C.am:'#cfe3c9'):C.pap,`<path d="M14 22H76M14 40H54" stroke="${ok?C.fol:C.cin}" stroke-width="7" stroke-linecap="round"/>`,0))}):'')+(t>br?R(br+.2,r2,2040)+risca(t,br+.3,.4,laco(1680,206,172,54,4,1.150),{cor:C.ver,esp:10}):'')
   +(t>c?T(c+.4,c3,3440,C.ros)+lista(6,i=>bota(t,{x:3050+(i%3)*265,y:186+Math.floor(i/3)*136,w:240,h:120,g:[-3,2,-2,3,-1,2][i],t0:c+.15+i*.07,de:['esq','cima','dir'][i%3],dur:.3,sd:i+3,mudo:i%2>0},()=>peca(corta([240,200,230,210,240,220][i],[110,120,100,116,96,118][i],i+6,2),[C.pap,C.ceu,C.am,'#cfe3c9',C.ros,C.mar][i],`<path d="M22 40h${[150,110,140,120,160,120][i]}M22 68h${[110,140,90,130,100,90][i]}" stroke="${C.tin}" stroke-opacity=".35" stroke-width="9" stroke-linecap="round"/>`))):'')+(t>cr?R(cr,r3,3440):''))},
// 7. a fatia que dá para conferir
(t,s)=>{const[q0,lc]=s.d,a=s.q('tamanho')-.3,b=s.f(1)-.15,c=s.q('ler')-.35;
  return voo(t,[440,344,1.120],[b,700,344,1.040,.9])(O.cozinha('#cfe0c0','#dbe8cf')+O.madeira(566)
   +bota(t,{x:130,y:130,w:460,h:440,t0:s.c+.03,de:'esq',dur:.38,sd:4},()=>em(0,0,O.bolo(C.ros),0,1.700)+(t>b+.3?`<path d="M296 128L400 112V288L296 290Z" fill="#b9765f"/>`:''))
   +(t>a?poeTira(t,a,q0,64,t>b?360:370,t>b?62:62,-2,'cima',{cor:C.am}):'')
   +(t>b+.3?salta(t,b+.3,.6,[430,250],[760,392],110,()=>em(-20,-60,O.fatia(C.ros),0,1.400)):'')
   +(t>b+.1?bota(t,{x:700,y:488,w:330,h:90,t0:b+.1,de:'dir',dur:.3,sd:3,mudo:1},()=>recorta(`<ellipse cx="165" cy="44" rx="164" ry="36" fill="${C.pap}"/><ellipse cx="165" cy="38" rx="120" ry="22" fill="${C.cin}"/>`)):'')
   +(t>b+.3?salta(t,b+.3,.6,[430,250],[760,392],110,()=>em(-20,-60,O.fatia(C.ros),0,1.400),{som:'clique'}):'')
   +(t>c?poeTira(t,c,lc,56,960,170,2,'dir',{cor:C.fol,tin:C.pap})+certo(t,c+.45,1130,350,46,{esp:19}):''))},
// 8. o caminho, e o Vasco
(t,s)=>{const[p,a_,c_,n_]=s.d,h=['plano','parte','conferência','decisão'].map(w=>s.q(w)-.3),v=s.q('Vasco')-.4,cx=440,P=[[190,236],[480,352],[190,462]];
  return voo(t,[460,344,1.120],[v-.1,640,344,1.030,.9])(fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8))
   +(t>h[0]?poeTira(t,h[0],p,86,360,70,-2,'cima',{cor:C.am}):'')
   +(t>h[1]?seta(t,h[1]-.1,[300,184],[250,200],[254,228],{cor:C.pap,esp:10}):'')
   +[a_,c_,n_].map((x,i)=>t>h[i+1]?bota(t,{x:P[i][0]-80,y:P[i][1],w:330,h:100,t0:h[i+1],de:i===1?'dir':'esq',dur:.32,sd:i+4},()=>tira(x,66,[C.ceu,C.ros,'#a9cfae'][i],C.tin,i+5).s):'').join('')
   +(t>h[2]+.2?seta(t,h[2]+.2,[390,274],[480,288],[520,338],{cor:C.pap,esp:10}):'')+(t>h[3]+.1?seta(t,h[3]+.1,[530,454],[500,496],[414,506],{cor:C.pap,esp:10,s:3}):'')+(t>h[3]+.7?seta(t,h[3]+.7,[140,456],[70,380],[108,306],{cor:C.am,esp:12,s:4}):'')
   +(t>v?bota(t,{x:850,y:170,w:390,h:400,t0:v,de:'dir',dur:.4,sd:5},()=>em(0,0,busto('exemplo',t),0,1.300)):''))}];
function fundoChao(){return`<path d="${corta(3000,900,44,3,60)}" transform="translate(-900 560)" fill="#8fb58a"/>`}
CENAS['por-partes-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo',7:'dir'};
CENAS['por-partes-teoria'].capa={cena:1,t:s=>s.fim-.2,fundo:()=>terra()+ruas()+`<path d="M${ROTA.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${C.azu}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`+em(1040,186,O.alfinete(C.ver,2))+em(40,396,O.carro(0,C.tom),0,.760),x:()=>em(70,44,tira('Conte tudo',92,C.am,C.tin,4).s,-2)+em(760,300,tira('peça uma parte',66,C.tom,C.pap,6).s,2)};}
