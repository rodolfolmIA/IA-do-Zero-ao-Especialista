// A gaveta com nome guarda o assunto. A memória guarda o que é da pessoa.
{const claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),doc=(w=120,h=150,sd=5)=>O.folha(w,h,{linhas:4,y0:36,passo:26,m:16,sd}),PES={pele:'#a8693f',cabelo:'#2a1a12',tipo:'cacho',roupa:C.tom,brinco:C.am},
 jan=(w,h,cor,x='',sd=3)=>O.janela(w,h,{barra:cor,sd},x),
 cheia=(n,a=0)=>(n>0?em(70,40,O.pasta(C.am),-3,.720):'')+(n>1?em(200,6,doc(120,160,6),4):'')+(n>2?em(296,22,doc(110,150,8),-5):'')+(a?em(330,-4,O.bilhete('',110,120,C.ros),6)+`<path d="M346 44h70M346 70h54" stroke="${C.tin}" stroke-opacity=".6" stroke-width="9" stroke-linecap="round" transform="rotate(6 346 44)"/>`:'');
CENAS['projetos-teoria']=[
// 1. o mesmo documento, toda segunda
(t,s)=>{const[md,sg]=s.d,a=s.q('cola')-.3,k=i=>a+i*.62,b=s.q('devolver')-.4,X=i=>40+i*308;
  return voo(t,[330,330,1.110],[a+.7,930,330,1.110,1.500],[b-.5,640,344,1.030,.7])(claro()+O.madeira(592)
   +sg.map((x,i)=>bota(t,{x:X(i),y:64,w:280,h:490,t0:s.c+.02+i*.22,de:i%2?'cima':'baixo',dur:.3,sd:i+3,mudo:i>1},()=>em(70,0,O.calendario(x,C.ver,44),0,1)+em(0,166,jan(276,300,C.pet,(t>k(i)+.42?em(66,82,doc(140,180,5)):''),i+3)))+(t>k(i)&&t<k(i)+.44?salta(t,k(i),.42,[X(i)+(i?-180:-260),i?330:420],[X(i)+66,248],110,()=>doc(140,180,5),{som:'papel'}):'')).join('')
   +(t>s.q('mesmo')-.2?poeTira(t,s.q('mesmo')-.2,md,54,640,494,-1.500,'baixo',{cor:C.am}):'')
   +(t>b?em(640,300,bota(t,{x:-170,y:-170,w:340,h:340,t0:b,de:'perto',dur:.3,sd:7},()=>em(170,170,O.relogio(11-(t-b)*2.300,160)))):''))},
// 2. a gaveta com nome
(t,s)=>{const[pj,ar,ins,uv]=s.d,a=s.q('nome')-.35,b=s.q('arquivos')-.4,c=s.q('instruções')-.5,d=s.q('uma',1)-.3,n=t>b+1.050?3:t>b+.75?2:t>b+.45?1:0,A=t>c+.45;
  return voo(t,[640,344,1.160],[b-.3,640,344,1.050,.8])(areia()+O.madeira(560)
   +bota(t,{x:352,y:190,w:580,h:390,t0:s.c+.04,de:'baixo',dur:.38,sd:4},()=>em(0,0,O.gaveta(t>a?pj:'',cheia(n,A),C.mad,46),0,1.250))
   +[[80,120,()=>em(0,0,O.pasta(C.am),0,.9),[440,240]],[30,330,()=>em(0,0,doc(150,200,6)),[600,200]],[200,70,()=>em(0,0,doc(140,190,8)),[722,218]]].map(([x,y,f,p],i)=>t<b+.02+i*.3+.43?(t<b+i*.3?bota(t,{x,y,w:200,h:200,t0:s.q('guarda')-.3+i*.08,de:'esq',dur:.26,sd:i+3,mudo:i>0},f):salta(t,b+i*.3,.43,[x,y],p,120,f,{som:'papel',fica:0})):'').join('')
   +(t>c-.5&&t<c+.46?(t<c?bota(t,{x:1000,y:150,w:230,h:220,t0:c-.5,de:'dir',dur:.26,sd:6},()=>O.bilhete(ins,220,190,C.ros,{z:46})):salta(t,c,.44,[1000,150],[768,190],120,()=>O.bilhete(ins,220,190,C.ros,{z:46}),{som:'papel',fica:0})):'')
   +(t>b-.1&&t<c-.2?poeTira(t,b-.1,ar,56,1030,420,3,'dir',{cor:C.ceu,t1:c-.3,para:'dir'}):'')+(t>c&&t<9e9?poeTira(t,c,ins,56,1046,440,3,'dir',{cor:C.ros}):'')
   +(t>d?poeTira(t,d,uv,78,640,62,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 3. cada conversa nova já sai sabendo
(t,s)=>{const[cn,js]=s.d,h=[s.q('conversa')-.3,s.q('aberta')-.2,s.q('dentro')-.3],b=s.q('já')-.35,P=[[70,88],[500,62],[930,88]];
  return voo(t,[640,370,1.140],[h[0],640,344,1.030,1.200])(areia()+O.madeira(574)
   +P.map(([x,y],i)=>t>h[i]?salta(t,h[i],.5,[540,330],[x,y],60,()=>jan(290,210,[C.pet,C.tom,C.azu][i],(t>h[i]+.5?`<path d="M26 82h${[170,150,190][i]}" stroke="${C.am}" stroke-width="18" stroke-linecap="round"/>`:'')+(t>b+i*.3?`<path d="M26 118h${[220,236,200][i]}M26 148h${[150,180,130][i]}" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`:''),i+3),{z0:.3,som:'papel'})+(t>b+i*.3?poeTira(t,b+i*.3,js,52,x+150,y+[170,146,170][i],[-3,2,-2][i],'perto',{cor:C.fol,tin:C.pap}):''):'').join('')
   +em(410,340,O.gaveta('Projeto',cheia(3,1),C.mad,46))+(t>h[0]&&t<b?poeTira(t,h[0]+.2,cn,54,220,t>0?420:0,-2,'esq',{cor:C.tin,tin:C.am,t1:b-.05,para:'esq'}):''))},
// 4. um assunto de um lado, uma pessoa do outro
(t,s)=>{const[pj,as,me,vc]=s.d,a=s.q('memória',0)-.3,b=s.q('Projeto')-.45,c=s.q('escolhe')-.4,d=s.q('memória',1)-.5,e=s.q('preferências')-.35,f=s.q('leva')-.3,q=suave(lim((t-f)/1.100));
  return voo(t,[640,344,1.080],[b,330,344,1.190,.8],[d,950,344,1.130,.9])(areia()+`<g transform="translate(640 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="${C.pet}"/></g>`
   +(t<b+.4?poeTira(t,a,me+'?',110,640,230,-2,'perto',{cor:C.am,t1:b-.05,para:'cima'}):'')
   +(t>b?poeTira(t,b,pj,70,216,98,-2,'cima',{cor:C.tom,tin:C.pap})+bota(t,{x:90,y:262,w:470,h:320,t0:b+.1,de:'baixo',dur:.36,sd:4},()=>em(0,0,O.gaveta(as,cheia(t>c+1.050?3:2,0),C.mad,44),0,1.020)):'')
   +(t>c&&t<c+1.100?(()=>{const q2=suave(lim((t-c-.3)/.55));return em(mist(500,420,q2),mist(-60,150,q2),doc(110,150,8),-5)+em(mist(490,410,q2),mist(-240,-30,q2),O.pinca('#8d5a3b',C.tom),180,0)+em(mist(470,390,q2),mist(-210,0,q2),em(200,262,O.pinca('#8d5a3b',C.tom),180,1))})():'')
   +(t>d?poeTira(t,d,me,70,950,98,-2,'cima',{cor:C.am})+bota(t,{x:850,y:300,w:210,h:280,t0:d+.15,de:'baixo',dur:.36,sd:5},()=>em(0,0,O.gente({...PES,boca:1,pisca:pisca(t)}),0,.880))+poeTira(t,s.q('você',1)-.3,vc,52,956,524,-2,'baixo',{cor:C.pap}):'')
   +(t>e?[[676,C.ceu],[1076,C.ros]].map(([x,k],i)=>bota(t,{x,y:196,w:240,h:190,t0:e+i*.2,de:i?'dir':'esq',dur:.3,sd:i+6},()=>jan(226,180,k,`<path d="M24 ${i?104:78}h${i?120:150}" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`,i+4))).join('')+em(mist(664,1062,q),290-Math.sin(q*3.14)*96,bota(t,{x:0,y:0,w:260,h:64,t0:e+.25,de:'perto',dur:.24,sd:2},()=>tira('me chame de Lia',31,C.am,C.tin,3,14).s)):''))},
// 5. onde isso deve morar?
(t,s)=>{const[fr]=s.d,a=s.c+.05,b=s.q('português')-.5,w=Math.sin(t*2.600)*5;
  return voo(t,[640,330,1.120],[b,640,344,1.040,.6])(areia()+`<g transform="translate(640 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="${C.pet}"/></g>`
   +bota(t,{x:80,y:318,w:400,h:270,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>em(0,0,O.gaveta('Projeto',cheia(2),C.mad,46),0,.870))+bota(t,{x:880,y:304,w:220,h:290,t0:s.c+.1,de:'baixo',dur:.34,sd:5},()=>em(0,0,O.gente({...PES,boca:0,pisca:pisca(t),olha:-1}),0,.930))
   +bota(t,{x:330+w*3,y:84,w:620,h:210,g:w*.35,t0:a,de:'cima',dur:.34,sd:6},()=>O.bilhete(fr,610,200,C.am,{z:62,g:-1}))
   +(t>b?[[540,400],[750,400]].map(([x,y],i)=>em(x,y,bota(t,{x:-50,y:-50,w:100,h:100,t0:b+i*.15,de:'perto',dur:.24,sd:i+2},()=>em(50,50,peca(roda(44,i+4,2),C.tom,txt('?',0,26,76,{a:'middle',cor:C.pap})))))).join(''):''))},
// 6. quatro linhas de instruções
(t,s)=>{const[ti,L]=s.d,h=[s.q('Quem')-.3,s.q('Qual')-.2,s.q('nunca')-.4,s.q('formato')-.4],i=h.filter(x=>t>x).length-1,q=i>=0?lim((t-h[i])/.5):0;
  return voo(t,[560,330,1.120],[h[1],640,350,1.060,1.500])(claro()+O.madeira(594)
   +bota(t,{x:250,y:64,w:780,h:520,g:-1,t0:s.c+.02,de:'baixo',dur:.36,sd:4},()=>O.folha(770,510,{linhas:0,sd:6,x:txt(ti,40,80,64,{cor:C.ver})+`<path d="M40 104H${40+Math.round(330*lim((t-s.c-.3)/.4))}" stroke="${C.ver}" stroke-width="6" stroke-linecap="round"/>`+L.map(([x,y],j)=>t>h[j]?txt(x,40,184+j*88,48)+mao(y.slice(0,Math.ceil(y.length*lim((t-h[j])/.55))),262,184+j*88,50,j===2?C.ver:C.azu,0,'start'):'').join('')+[1,2,3].map(j=>`<path d="M40 ${122+j*88}H730" stroke="${C.cin}" stroke-opacity=".6" stroke-width="3"/>`).join('')}))
   +(i>=0?em(mist(520,900,q),226+i*88+Math.sin(t*26)*3*(q<1),O.lapis(C.am),-40,.950):''))},
// 7. um projeto por assunto vivo
(t,s)=>{const L=s.d,h=[s.q('projeto')-.4,s.q('instruções')-.4,s.q('memória')-.35],v=s.q('Vasco')-.4,g=s.q('reforma')-.4;
  return voo(t,[500,344,1.100],[v-.1,660,344,1.030,.9])(esc()+O.madeira(594)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[330,350,390][i],82+i*112,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +(t>v?bota(t,{x:900,y:86,w:310,h:320,t0:v,de:'dir',dur:.38,sd:6},()=>busto('exemplo',t)):'')
   +bota(t,{x:770,y:330,w:470,h:320,t0:s.c+.1,de:'baixo',dur:.36,sd:7},()=>em(0,0,O.gaveta(t>g?'Reforma':'Projeto',cheia(3,1),C.mad,46),0,.960))+(t>g&&t<g+.9?O.brilho(t,[[840,520,20],[1150,500,24],[990,470,16]]):''))}];
CENAS['projetos-teoria'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['projetos-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(574)+em(60,290,O.gaveta('Projeto',cheia(3,1),C.mad,46),0,.960)+em(900,260,O.gente({...PES,boca:1}),0,1.080),x:()=>em(300,46,tira('Projeto, memória',92,C.am,C.tin,4).s,-2)+em(360,176,tira('ou conversa?',92,C.tom,C.pap,6).s,1.500)};}
