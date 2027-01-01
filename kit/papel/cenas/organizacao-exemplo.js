// A Girassol, cento e vinte pedidos por semana, a entrevista, a conta honesta e a decisão em uma página.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z);
CENAS['organizacao-exemplo']=[
// 1. cento e vinte
(t,s)=>{const[p,sm,mao1]=s.d,a=s.q('cento')-.4,b=s.q('semana')-.4,c=s.q('digita')-.5,n=Math.floor(lim((t-a)/2)*120);
  return voo(t,[640,344,1.100],[c,660,344,1.040,.9])(claro()+O.madeira(604)
   +poeTira(t,s.c+.05,'Distribuidora Girassol',48,390,106,-1.500,'cima',{cor:C.am})
   +lista(18,i=>{const h=a+i*.1;return t>h?em(96+(i%6)*88,470-(i/6|0)*100,bota(t,{x:0,y:0,w:130,h:90,g:[-5,4,-2,6,-4,3][i%6],t0:h,de:'cima',dur:.22,sd:i+2,mudo:i%3},()=>O.envelope([C.pap,C.ceu,C.ros][i%3],.800))):''})
   +(t>a?em(930,150,bota(t,{x:-170,y:-60,w:340,h:150,t0:a,de:'perto',dur:.26,sd:3},()=>em(170,90,txt(String(n),0,20,170,{a:'middle',cor:C.ver})))):'')+(t>b?poeTira(t,b,sm,46,930,270,-2,'baixo',{cor:C.tin,tin:C.am}):'')
   +(t>c?em(700,330,bota(t,{x:0,y:0,w:470,h:280,t0:c,de:'dir',dur:.34,sd:6},()=>em(150,-10,e2(O.gente({pele:'#c98d62',cabelo:'#3a2418',tipo:'cacho',roupa:C.fol,boca:3,olha:-1,pisca:Math.sin(t*2)>.9}),.800))+em(20,170,e2(O.note('',230,140),1))+`<path d="M${n1(250+Math.sin(t*26)*9)} 214l26 20M${n1(330+Math.cos(t*29)*9)} 214l-26 20" stroke="#c98d62" stroke-width="20" stroke-linecap="round"/>`))+poeTira(t,c+.5,mao1,50,1130,486,3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 2. a entrevista
(t,s)=>{const[q1,q2,r]=s.d,a=s.q('entrevista')-.5,b=s.q('apareceu')-.2,c=s.q('entrega')-.5;
  return voo(t,[500,344,1.080],[c-.1,660,344,1.030,.9])(areia()+O.madeira(604)
   +(t>s.c+.1&&t<a+.1?poeTira(t,s.c+.1,'a solução',76,380,300,-3,'esq',{cor:C.pap,t1:a,para:'esq'})+xis(t,s.c+.8,380,300,90,{esp:26,t1:a}):'')
   +(t>a?em(90,110,O.recado(t,'eu',q1,430,{z:54,n:Math.floor((t-a)*16),cor:C.ceu})):'')
   +lista(4,i=>{const h=s.q('quarta')-.9+i*.22;return t>h?em(580+i*78,96,bota(t,{x:0,y:0,w:70,h:70,t0:h,de:'perto',dur:.18,sd:i+3},()=>peca(roda(32,i+3,1.500),i===3?C.tom:C.pap,txt(String(i+1),0,14,40,{a:'middle',cor:i===3?C.pap:C.tin})))):''})
   +(t>b?em(90,270,O.recado(t,'Claude',q2,620,{z:50,n:Math.floor((t-b)*9.500)})):'')
   +(t>c?em(mist(1300,760,doze(lim((t-c)/.7))),300,e2(O.caminhao(-t*(t<c+.7?4:0),`<g transform="translate(40 40)">${[0,1].map(i=>em(i*96,70,e2(O.caixa('',C.am,20,C.mae),.560))).join('')}<path d="M196 76h78v70h-78Z" fill="none" stroke="${C.ver}" stroke-width="7" stroke-dasharray="14 10"/>${txt('?',235,132,58,{a:'middle',cor:C.ver})}</g>`,C.pap),.780))+poeTira(t,c+.5,r,54,980,240,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 3. seis e dois
(t,s)=>{const[m6,m2]=s.d,a=s.q('seis')-.5,b=s.q('dois')-.5,c=s.q('conferindo')-.7,k6=suave(lim((t-a)/.8)),k2=suave(lim((t-b)/.6));
  return voo(t,[500,344,1.090],[b-.2,640,344,1.040,.9])(rosa()+O.madeira(604)
   +[[150,k6,6,C.tom,m6,a],[640,k2,2,C.fol,m2,b]].map(([x,k,n,cr,tx,h],j)=>t>h-.1||!j?lista(n,i=>{const q=lim(k*n-i);return q>0?em(x,520-i*72,peca(corta(mist(20,300,q),64,i+j*7+3,1.800),cr)):''})+(t>h+.3?poeTira(t,h+.3,tx,90,x+150,j?370:96,-2,'cima',{cor:j?C.am:C.pap,tin:C.ver}):''):'').join('')
   +em(560,210,bota(t,{x:-70,y:-70,w:150,h:150,t0:s.c+.1,de:'perto',dur:.28,sd:5},()=>em(70,70,O.relogio(t*1.300,64,C.pap))))
   +(t>c?em(980,300,bota(t,{x:0,y:0,w:240,h:310,t0:c,de:'dir',dur:.3,sd:6},()=>e2(O.gente({pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am,boca:2,oculos:1,olha:-1}),1)))+certo(t,c+.6,1090,246,46,{esp:20}):''))},
// 4. a conta honesta
(t,s)=>{const[hh,vv,li,so]=s.d,a=s.q('oitenta')-.3,a0=s.q('adere')-.8,b=s.q('tirei')-.4,c=s.q('Sobraram')-.4,d=s.q('pouco')-.4,L=[[hh,'liberadas',s.c+.5],[vv,'vale esse tempo',a],['- R$ 700,00',li,b]];
  return voo(t,[440,344,1.080],[c,640,344,1.040,.9])(claro()+O.madeira(604)
   +bota(t,{x:90,y:62,w:600,h:540,g:-.8,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>peca(corta(590,530,6,2),C.pap,`<path d="M0 0H590V72H0Z" fill="${C.pet}"/>`+txt('A conta honesta',295,52,44,{a:'middle',cor:C.pap})
    +L.map(([v,o,h],i)=>t>h?txt(v,556,150+i*96,60,{a:'end',cor:i===2?C.ver:C.tin})+txt(o,34,146+i*96,30,{f:'l'}):'').join('')+(t>c-.2?`<path d="M34 378H556" stroke="${C.tin}" stroke-width="6"/>`:'')+(t>c?txt('por mês',34,464,34,{f:'l'})+txt(so,556,468,76,{a:'end',cor:'#2f5a34'}):'')))
   +(t>a0&&t<c?em(866,310,bota(t,{x:-150,y:-150,w:300,h:300,t0:a0,t1:c,para:'dir',de:'dir',dur:.3,sd:5},()=>em(150,150,lista(10,i=>{const A=(i*36-90)*Math.PI/180;return em(Math.cos(A)*110,Math.sin(A)*110,peca(roda(28,i+2,1.500),i<8||t<a?C.fol:C.cin,`<circle cy="-6" r="9" fill="${C.pap}"/><path d="M-14 17Q0 -2 14 17Z" fill="${C.pap}"/>`))})+(t>a?txt('80%',0,22,70,{a:'middle',cor:C.ver}):'')))):'')
   +(t>c?em(790,420,e2(bota(t,{x:0,y:0,w:330,h:190,t0:c,de:'dir',dur:.3,sd:6},()=>[0,1,2].map(i=>em(i*24,i*20,O.cedula(['100','100','50'][i],['#8fc29a','#9fd0c8','#f0d07a'][i]))).join('')),1.350)):'')+(t>d?poeTira(t,d,'pouco, mas é verdade',46,930,300,-2,'cima',{cor:C.am}):''))},
// 5. os erros
(t,s)=>{const[a5,a2,nh]=s.d,a=s.q('cinco')-.4,b=s.q('dois')-.4,c=s.q('incompleto')-.5,er=t>b?2:5;
  return voo(t,[430,344,1.090],[b,640,344,1.040,.9])(esc()+O.madeira(604)
   +lista(100,i=>{const x=110+(i%10)*50,y=92+(i/10|0)*48,k=[14,37,52,71,88].indexOf(i),on=t>a+.1+(k>0?k*.08:0)&&k>=0&&(k<2||t<b+(k-2)*.16);return t>s.c+(i%10)*.03+(i/10|0)*.03?`<path d="M${x} ${y}h38v34h-38Z" fill="${on?C.tom:C.pap}" opacity="${on?1:.85}"/>`+(on?`<path d="M${x+8} ${y+8}l22 18M${x+30} ${y+8}l-22 18" stroke="${C.pap}" stroke-width="5"/>`:''):''})
   +(t>a?poeTira(t,a,a5,72,870,150,-2,'dir',{cor:C.tom,tin:C.pap}):'')+(t>b?poeTira(t,b,a2,84,900,272,2,'dir',{cor:C.fol,tin:C.pap})+(t<b+9?seta(t,b+.1,[1050,140],[1130,170],[1096,232],{cor:C.am,esp:9}):''):'')
   +(t>c?em(720,396,bota(t,{x:0,y:0,w:470,h:190,t0:c,de:'baixo',dur:.32,sd:6},()=>peca(corta(460,180,6,2),C.pap,txt('pedido incompleto',230,56,42,{a:'middle'})+em(40,66,e2(O.sino(C.am,t>s.q('hora')-.5?Math.sin(t*18)*9:0),.720))+(t>s.q('hora')-.4?txt(nh,290,136,66,{a:'middle',cor:C.ver}):'')))):''))},
// 6. uma página
(t,s)=>{const L=s.d,h=[s.q('Seguir')-.35,s.q('Olhar')-.35,s.q('parar')-.4],a=s.q('página')-.4,cr=[C.fol,C.am,C.tom],k=t>h[2]?0:t>h[1]?1:2;
  return voo(t,[600,344,1.070],[h[1],640,344,1.040,.9])(areia()+O.madeira(604)
   +bota(t,{x:320,y:60,w:640,h:550,g:-.6,t0:s.c+.1,de:'baixo',dur:.36,sd:4},()=>peca(corta(630,536,7,2),C.pap,txt('Decisão',315,76,62,{a:'middle',cor:C.ver})+`<path d="M50 104H580" stroke="${C.tin}" stroke-width="5"/>`
    +L.map((x,i)=>t>h[i]?em(86,186+i*128,peca(roda(38,i+3,1.500),cr[i]))+quebra(x,40,430,`700 40px ${TIT}`).map((l,j,A)=>txt(l,150,200+i*128+(j-(A.length-1)/2)*44,40)).join(''):'').join('')))
   +(t>h[0]?em(1040,200,bota(t,{x:0,y:0,w:140,h:340,t0:h[0],de:'dir',dur:.32,sd:5},()=>O.semaforo(k))):'')
   +(t>h[1]&&t<h[2]+9?em(100,230,bota(t,{x:0,y:0,w:160,h:180,t0:h[1],de:'esq',dur:.3,sd:6},()=>e2(O.calendario('sex',C.ver,44),1.250))):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('conta')-.35,s.q('decisão')-.35],v=s.q('laboratório')-.5;
  return voo(t,[590,344,1.050],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[380,355,330][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(560,400,bota(t,{x:0,y:0,w:170,h:200,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.calculadora(String(Math.floor(((t*3)%9)*111)),38),.760))):''))}];
CENAS['organizacao-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['organizacao-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+lista(12,i=>em(i%2?870+(i%4)*84:50+(i%4)*90,250+(i/3|0)*82,O.envelope([C.pap,C.ceu,C.ros][i%3],.860),[-7,5,-3,8][i%4])),x:()=>em(210,36,tira('120 pedidos.',124,C.am,C.tin,4).s,-2)+em(330,196,tira('Tudo à mão.',104,C.tom,C.pap,6).s,1.500)};}
