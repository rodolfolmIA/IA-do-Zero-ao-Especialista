// Sessenta pães para vender até quinta, cinco formatos e uma ficha só.
{const dona=(t,o={})=>O.gente({...PADARIA.dona,pisca:pisca(t),...o});
const paes=(t,t0,n,x,y,z=.39,c=8,dx=60,dy=44,v=.02)=>lista(n,i=>doze(t)>t0+i*v?em(x+(i%c)*dx,y+Math.floor(i/c)*dy,O.redondo(i%2),0,z):'');
CENAS['instagram-exemplo']=[
// 1. sexta, sessenta pães
(t,s)=>{const[a,b,c]=s.d,se=s.q('sessenta')-.25,do_=s.q('dona')-.3,hj=s.q('Hoje')-.2,de=s.q('dez')-.25;
  return voo(t,[380,330,1.120],[se,560,330,1.060,.8],[do_,700,330,1.040,.9])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +bota(t,{x:60,y:180,w:400,h:380,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>em(0,0,O.forno(t,1,t<se?em(136,246,O.redondo(1),0,1):''),0,1))
   +(t>do_?bota(t,{x:968,y:230,w:260,h:330,t0:do_,de:'dir',dur:.4,sd:4},()=>em(0,0,dona(t,{boca:t>hj?1:2,olha:-1}),0,1.120)):'')+O.madeira(560)
   +(t>se?paes(t,se,60,486,206):''))
   +(t<hj?poeTira(t,s.c+.12,a,68,300,30,-2,'esq',{cor:C.tin,tin:C.am,t1:hj-.05,para:'esq'}):'')+(t>se+.6?poeTira(t,se+.7,b,80,690,76,-2,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>hj?bota(t,{x:120,y:30,w:130,h:140,g:-4,t0:hj+.1,de:'cima',dur:.3,sd:6},()=>em(0,0,O.calendario('seg',C.azu,52))):'')+(t>de?poeTira(t,de,c,64,1080,122,2,'dir',{cor:C.tin,tin:C.am}):'')},
// 2. a ficha, uma pergunta por vez
(t,s)=>{const[a,L]=s.d,h=[s.q('pão')-.3,s.q('horas')-.4,s.q('reserva')-.4,s.q('alergia')-.35],Q=['Que pão é esse?','A que horas sai?','Como se reserva?','Causa alergia?'],k=h.filter(x=>t>x).length-1;
  return voo(t,[640,325,1.060],[h[0],620,330,1.030,.8],[h[3],650,340,1.040,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))+O.madeira(560)
   +bota(t,{x:90,y:290,w:230,h:270,t0:s.c+.08,de:'esq',dur:.4,sd:3},()=>em(0,0,O.vigia(t,{olha:t>h[0]?1:0,cor:C.tom}),0,1.180))
   +(k>=0?bota(t,{x:80,y:150,w:360,h:120,t0:h[k],de:'perto',dur:.2,sd:k+4,mudo:1},()=>O.balao(Q[k],380,44,k===3?C.am:C.pap,C.tin,'esq',5)):'')
   +bota(t,{x:510,y:130,w:660,h:420,g:1,t0:s.c+.2,de:'dir',dur:.42,sd:4},()=>peca(corta(656,410,9,2),C.pap,`<path d="${corta(656,78,12,1.400)}" fill="${C.mae}"/>`+txt(a,30,54,44,{cor:C.pap})+L.map(([q,x],i)=>`<path d="M24 ${162+i*78}H632" stroke="${C.cin}" stroke-width="3"/>`+(t>h[i]?(i===3?`<path d="${corta(616,66,63,1.200)}" transform="translate(20 ${94+i*78})" fill="${C.am}"/>`:'')+txt(q,36,142+i*78,38)+(t>h[i]+.35?txt(x,236,142+i*78,36,{f:'l'}):''):'')).join(''))))},
// 3. o pedido
(t,s)=>{const[a,b]=s.d,us=s.q('use')-.25,ob=s.q('objetivo')-.25,cr=s.q('Crie')-.25,n=t<us?0:t<ob?Math.floor((t-us)*26)+1:t<cr?26+Math.floor((t-ob)*30):48+Math.floor((t-cr)*30);
  return voo(t,[600,300,1.100],[cr,640,335,1.020,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +bota(t,{x:190,y:78,w:900,h:220,g:-.8,t0:s.c+.08,de:'baixo',dur:.36,sd:4},()=>O.recado(t,'A dona da padaria',a,880,{z:48,n}))
   +[0,1,2,3,4].map(i=>t>cr+.15+i*.14?bota(t,{x:170+i*196,y:336,w:160,h:210,g:[-2,1.500,-1,2,-1.500][i],t0:cr+.15+i*.14,de:'baixo',dur:.28,sd:i+5},()=>em(0,0,peca(corta(200,250,i+31,1.500),C.pap,`<path d="${corta(172,150,i+41,1)}" transform="translate(14 14)" fill="${[C.ceu,C.ros,C.tin,C.tom,C.fol][i]}" opacity=".55"/>`+txt('?',100,120,90,{a:'middle',cor:C.pap})+`<path d="M24 194H170M24 218H130" stroke="${C.cin}" stroke-width="8" stroke-linecap="round"/>`),0,.8)):'').join(''))
   +(t>us+1?poeTira(t,us+1.100,b,58,980,212,-3,'perto',{cor:C.am}):'')},
// 4. cada formato tem o seu trabalho
(t,s)=>{const L=s.d,h=[s.q('legenda')-.3,s.q('carrossel')-.3,s.q('vídeo')-.3,s.q('story')-.3,s.q('resposta')-.3],ci=s.q('cinco')-.3,X=i=>86+i*226;
  return voo(t,[420,352,1.180],[h[1],500,352,1.180,.6],[h[2],640,352,1.180,.6],[h[3],780,352,1.180,.6],[h[4],860,352,1.160,.6],[s.fim-1.700,640,335,1.020,.9])(fundo(C.ros,pontos('#d99a86',-60,-60,44,32,21,8))
   +L.map(([n,x],i)=>(t>h[i]?bota(t,{x:X(i),y:150+(i%2)*10,w:204,h:280,g:[-1.500,1.200,-1,1.500,-1.200][i],t0:h[i],de:'baixo',dur:.32,sd:i+4},()=>O.formato(i,'17h',{t})):`<path d="${corta(196,266,i+51,1.300)}" transform="translate(${X(i)+2} ${152+(i%2)*10})" fill="#d99a86" stroke="${C.pap}" stroke-width="4" stroke-dasharray="14 11"/>`)
     +(t>h[i]+.3?bota(t,{x:X(i)-6,y:440+(i%2)*10,w:216,h:84,t0:h[i]+.3,de:'baixo',dur:.24,sd:i+9,mudo:1},()=>peca(corta(212,i===4?92:80,i+71,1.300),C.tin,txt(n,106,i===4?34:36,30,{a:'middle',cor:C.am})+quebra(x,28,200).map((l,k)=>txt(l,106,(i===4?60:66)+k*25,i===4?24:30,{a:'middle',cor:C.pap,f:'l'})).join(''))):'')).join('')
   +(t>ci?bota(t,{x:X(2)+146,y:120,w:84,h:84,g:8,t0:ci,de:'perto',dur:.24,sd:15},()=>em(42,42,O.relogio(5,42))):''))},
// 5. conferir com o dedo
(t,s)=>{const[a,b]=s.d,h=[s.q('Dezessete')-.15,s.q('Dezessete',1)-.15,s.q('Dezessete',2)-.15],ig=s.q('igual')-.35,X=[120,480,840],k=t<h[1]?0:t<h[2]?1:2,q=suave(lim((doze(t)-h[k]+.2)/.26)),dx=k?mist(X[k-1],X[k],q):mist(-220,X[0],suave(lim((doze(t)-s.c-.5)/.5)));
  return voo(t,[560,340,1.080],[h[2],700,340,1.060,.8],[ig,640,330,1.020,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +X.map((x,i)=>bota(t,{x,y:128,w:300,h:400,g:[-1.500,1,-1][i],t0:s.c+.05+i*.1,de:'baixo',dur:.36,sd:i+3},()=>em(0,0,O.formato([0,2,3][i],a,{t,cor:t>h[i]?C.am:'#e3dac6'}),0,1.440))).join('')
   +X.map((x,i)=>t>h[i]+.2?bota(t,{x:x+226,y:110,w:84,h:84,t0:h[i]+.2,de:'perto',dur:.2,sd:i+9},()=>recorta(`<circle cx="42" cy="42" r="38" fill="${C.fol}"/>`)+`<path d="M24 42l14 16 26-32" stroke="${C.pap}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):'').join('')
   +(t<ig+.4?em(dx+196,476+Math.sin(doze(t)*6)*5+(t>ig?(doze(t)-ig)*600:0),O.dedo(PADARIA.dona.pele,C.fol),24,1):''))
   +(t>ig?poeTira(t,ig,b,96,640,30,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 6. o que só ela pode fazer
(t,s)=>{const[a,L]=s.d,h=[s.q('foto')-.3,s.q('autorização')-.3,s.q('música')-.3],X=[390,680,970],D=[()=>em(38,14,O.celular(`<path d="M0 0H200V390H0Z" fill="${C.ceu}"/>`+em(6,90,O.redondo(1),0,1.100)+`<circle cx="90" cy="306" r="30" fill="${C.pap}"/><circle cx="90" cy="306" r="22" fill="${C.ver}"/>`,200,390),0,.62),
     ()=>`<clipPath id="pd2"><path d="M20 16H246V176H20Z"/></clipPath><path d="M20 16H246V176H20Z" fill="${C.mar}"/><g clip-path="url(#pd2)">${em(40,20,O.gente({...PADARIA.padeiro,boca:t>h[1]+.5?1:0,pisca:pisca(t)}),0,.76)}</g><path d="M40 238H226" stroke="${C.cin}" stroke-width="4"/>`+risca(t,h[1]+.6,.6,[[56,234],[78,200],[92,238],[116,208],[136,236],[170,212],[212,230]],{cor:C.azu,esp:7,s:4,mudo:1}),
     ()=>recorta(`<path d="M98 44L204 22V160" fill="none" stroke="${C.tin}" stroke-width="15"/><path d="M98 44V190" stroke="${C.tin}" stroke-width="15"/><ellipse cx="74" cy="194" rx="33" ry="24" fill="${C.tin}"/><ellipse cx="180" cy="166" rx="33" ry="24" fill="${C.tin}"/>`)+(t>h[2]+.6?em(186,196,recorta(`<circle cx="26" cy="26" r="30" fill="${C.fol}"/>`)+`<path d="M12 26l10 12 20-24" stroke="${C.pap}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`):'')];
  return voo(t,[430,330,1.080],[h[1],660,330,1.050,.8],[h[2],740,330,1.040,.8])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))
   +bota(t,{x:70,y:240,w:270,h:320,t0:s.c+.05,de:'esq',dur:.4,sd:3},()=>em(0,0,dona(t,{boca:1,olha:1}),0,1.130))+O.madeira(560)
   +L.map((x,i)=>t>h[i]?bota(t,{x:X[i],y:142,w:270,h:360,g:[-1.500,1.200,-1.200][i],t0:h[i],de:'dir',dur:.36,sd:i+4},()=>peca(corta(266,356,i+14,1.800),C.pap,D[i]()+quebra(x,30,240,`700 30px ${TIT}`).map((l,k,A)=>txt(l,133,(A.length>1?288:304)+k*36,30,{a:'middle'})).join(''))):t>s.c+.15+i*.1?`<path d="${corta(256,344,i+44,1.500)}" transform="translate(${X[i]+5} 148)" fill="#8fbfc7" stroke="${C.pap}" stroke-width="4" stroke-dasharray="16 12"/>`:'').join(''))
   +poeTira(t,s.c+.12,a,64,640,24,-1.500,'esq',{cor:C.tin,tin:C.am})},
// 7. dez minutos, uma semana
(t,s)=>{const[a,b,c]=s.d,se=s.q('semana')-.35,la=s.f(1)-.1,pe=s.q('peça')-.3,sm=s.q('Sem')-.2,qu=s.q('quatro')-.3,P=[['60 pães',C.ros],['fermentação natural',C.ceu],['reserve até quinta',C.am]];
  return t<la+.3?voo(t,[640,330,1.060])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))+em(320,320,`<path d="M0 0L0-150A150 150 0 0 1 130-75Z" fill="${C.tom}"/>`+O.relogio(10+suave(lim((doze(t)-s.c-.2)/.9))/6,150)+`<path d="M0-8L0-132A132 132 0 0 1 ${n1(Math.sin(Math.max(.01,suave(lim((doze(t)-s.c-.2)/.9))*1.047))*132)} ${n1(-Math.cos(suave(lim((doze(t)-s.c-.2)/.9))*1.047)*132)}Z" fill="${C.tom}" opacity=".6"/>`)
     +(t>se?['seg','ter','qua','qui','sex'].map((x,i)=>bota(t,{x:560+i*122,y:250,w:112,h:140,g:i%2?2:-2,t0:se+i*.07,de:'dir',dur:.26,t1:la-.03,para:'dir',sd:i+5,mudo:i%2},()=>peca(corta(110,136,i+15,1.300),C.pap,`<path d="${corta(110,38,i+25,.9)}" fill="${C.tom}"/>`+txt(x,55,30,28,{a:'middle',cor:C.pap})+`<path d="M30 88l18 20 34-42" stroke="${C.fol}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`))).join(''):''))
     +poeTira(t,s.c+.1,a,74,860,96,-2,'dir',{cor:C.tin,tin:C.am,t1:la-.05,para:'cima'})
   :voo(t,[520,330,1.060],[sm,700,330,1.060,.8])(O.quadriculado()
     +bota(t,{x:120,y:150,w:540,h:400,g:-1,t0:la+.05,de:'esq',dur:.4,sd:5},()=>peca(corta(536,396,11,2),C.pap,P.map(([x,k],i)=>t>pe+i*.22?bota(t,{x:28,y:28+i*(i>1?120:88)+(i>1?-0:0),w:480,h:72,t0:pe+i*.22,de:'dir',dur:.24,sd:i+6},()=>peca(corta(476,72,i+36,1.400),k,txt(x,24,49,42),0)):'').join('')+`<path d="M34 210H500V262H34Z" fill="none" stroke="${C.ver}" stroke-width="5" stroke-dasharray="14 10"/>`))
     +(t>qu?bota(t,{x:800,y:250,w:250,h:310,t0:qu,de:'dir',dur:.36,sd:7},()=>em(0,0,O.gente({pele:'#e6b08a',cabelo:'#8d8a82',tipo:'topete',roupa:C.azu,boca:4,olha:-1,pisca:pisca(t)}),0,1.060)):'')+O.madeira(560))
     +poeTira(t,la+.2,b,64,340,40,-2,'esq',{cor:C.am})+(t>qu?poeTira(t,qu+.1,c,110,930,84,3,'perto',{cor:C.ver,tin:C.pap}):'')}];
CENAS['instagram-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'baixo',5:'dir',6:'baixo'};
CENAS['instagram-exemplo'].capa={cena:0,t:s=>s.q('Hoje')-.3};}
