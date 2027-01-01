// O atendente por dentro: a consulta que vai e volta, o cupom que bate na barra, e a prova antes de publicar.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 cla=(w=230,h=180)=>peca(corta(w,h,9,2),C.am,txt('Claude',w/2,h/2+20,58,{a:'middle',cor:C.ver})),
 cup=(v,cor=C.am)=>peca(corta(270,140,5,2),cor,`<path d="M78 0V140" stroke="${C.tin}" stroke-width="4" stroke-dasharray="10 9"/>`+txt(v,174,90,62,{a:'middle',cor:C.ver})+`<g transform="translate(48 70) rotate(-90)">${txt('cupom',0,0,28,{a:'middle',f:'l'})}</g>`);
CENAS['api-exemplo']=[
// 1. a pergunta e a tampa
(t,s)=>{const[m1,m2]=s.d,a=s.q('atrasou')-.4,b=s.q('abrir')-.5,ab=doze(lim((t-b)/.6));
  return voo(t,[640,344,1.120],[b,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(470,70,bota(t,{x:0,y:0,w:330,h:540,t0:s.c+.02,de:'baixo',dur:.36,sd:4},()=>e2(O.celular(b&&t>b?`<path d="M0 0H200V390H0Z" fill="${C.pet}"/>`+[[60,90,46,C.am,1],[136,150,38,C.tom,-1.300],[70,236,42,C.ceu,1.100],[140,300,32,C.ros,-1.500]].map(([x,y,r,c,v])=>`<g transform="translate(${x} ${y}) rotate(${n1(t*70*v%360)})">${lista(8,i=>`<path d="M-7 ${-r-9}H7V0H-7Z" fill="${c}" transform="rotate(${i*45})"/>`)}<circle r="${r}" fill="${c}"/><circle r="${r*.36}" fill="${C.pet}"/></g>`).join(''):em(10,54,peca(corta(168,92,3,1.500),C.ceu,quebra(m1,20,142,`700 20px ${TIT}`).map((l,i)=>txt(l,14,38+i*28,20,{f:'l'})).join('')))+(t>a?em(10,170,peca(corta(168,92,4,1.500),C.ceu,quebra(m2,20,142,`700 20px ${TIT}`).map((l,i)=>txt(l,14,38+i*28,20,{f:'l'})).join(''))):''),200,390),1.360)))
   +(t>b?em(mist(486,810,ab),mist(90,120,ab),peca(corta(240,470,5,2),C.am,lista(4,i=>`<circle cx="${i%2?214:26}" cy="${i>1?444:26}" r="9" fill="${C.mae}"/>`)),mist(0,18,ab)):'')
   +(t<b?em(200,210,bota(t,{x:0,y:0,w:240,h:300,t0:s.c+.25,t1:b,para:'esq',de:'esq',dur:.32,sd:5},()=>O.gente({pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol,boca:t>a?3:1,olha:1}))):''))},
// 2. vai e volta
(t,s)=>{const[cp,at]=s.d,a=s.q('sistema')-.5,b=s.q('pede')-.35,c=s.q('vai')-.3,d=s.q('volta')-.3,e=s.q('três')-.4,vai=suave(lim((t-c)/.55)),vem=suave(lim((t-d)/.6));
  return voo(t,[640,344,1.060],[c-.1,640,344,1.030,.8])(areia()+O.madeira(604)
   +bota(t,{x:70,y:150,w:250,h:200,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>cla())+(t<a+.1&&t>s.c+.7?xis(t,s.c+.7,250,330,44,{esp:18}):'')
   +bota(t,{x:740,y:170,w:470,h:330,t0:a,de:'dir',dur:.34,sd:5},()=>e2(O.gaveta('pedidos',e<t?`<path d="M0 0"/>`:'',C.mad,46),1))+(t>a+.2?poeTira(t,a+.2,'sistema da loja',46,975,130,-2,'cima',{cor:C.tin,tin:C.am}):'')
   +`<path d="M330 420H740" stroke="${C.tin}" stroke-width="7" stroke-dasharray="20 14"/>`
   +(t>b&&vem<1?em(mist(mist(330,620,vai),330,vem),mist(360,360,0)+Math.sin((vem>0?vem:vai)*3.140)*-50,bota(t,{x:0,y:0,w:300,h:110,t0:b,de:'esq',dur:.26,sd:3},()=>peca(corta(290,96,3,1.800),vem>0?C.ros:C.pap,txt(vem>0?'1042: atrasado':cp,145,60,32,{a:'middle',f:'l'})))):'')
   +(t>e?poeTira(t,e,at,64,640,536,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 3. o cupom e a barra
(t,s)=>{const[c50,rc,lm]=s.d,a=s.q('pede')-.3,b=s.q('não')-.35,c=s.q('limite')-.4,k=lim((t-a-.3)/1.500),x=mist(40,500,suave(k)),bt=t>b&&t<b+.5?Math.sin((t-b)*46)*9:0;
  return voo(t,[610,344,1.060],[b,660,344,1.040,.8])(rosa()+O.madeira(604)
   +em(780,110,bota(t,{x:0,y:0,w:330,h:500,t0:s.c+.05,de:'dir',dur:.34,sd:5},()=>recorta(`<path d="M0 0H44V500H0ZM286 0H330V500H286Z" fill="${C.pet}"/><path d="M-20 -36H350V66H-20Z" fill="${C.pet}"/>`)+txt('seu código',165,34,54,{a:'middle',cor:C.am})+`<path d="M44 66H286V230H44Z" fill="${C.ver}" opacity=".9"/>`+lista(5,i=>`<path d="M${44+i*48} 66h24L${44+i*48} 230h-24Z" fill="${C.pap}" opacity=".35"/>`)))
   +(t>c?poeTira(t,c,lm,48,945,300,-1.500,'perto',{cor:C.am}):'')
   +(t>a?em(x+bt-(t>b?60:0),330,bota(t,{x:0,y:0,w:300,h:290,t0:a,de:'esq',dur:.3,sd:4},()=>e2(cup(c50.replace('cupom de ','')),1)+`<path d="M80 140V250M190 140V250" stroke="${C.tin}" stroke-width="12" stroke-linecap="round" transform="rotate(${n1(t<b?Math.sin(t*12)*7:0)} 135 140)"/>`)):'')
   +(t>b?em(330,176,bota(t,{x:0,y:0,w:360,h:140,t0:b,de:'perto',dur:.24,sd:6},()=>O.marcaCarimbo(rc,66,C.ver),0),-9):''))},
// 4. vinte reais passam
(t,s)=>{const[c20,ok]=s.d,a=s.q('leu')-.4,b=s.q('pediu')-.3,c=s.q('vinte')-.5,d=s.q('Aprovado')-.4,k=suave(lim((t-c)/1.500));
  return voo(t,[640,344,1.060],[b,660,344,1.030,.9])(rosa()+O.madeira(604)
   +em(780,110,recorta(`<path d="M0 0H44V500H0ZM286 0H330V500H286Z" fill="${C.pet}"/><path d="M-20 -36H350V66H-20Z" fill="${C.pet}"/>`)+txt('seu código',165,34,54,{a:'middle',cor:C.am})+`<path d="M44 66H286V230H44Z" fill="${C.ver}" opacity=".9"/>`+lista(5,i=>`<path d="M${44+i*48} 66h24L${44+i*48} 230h-24Z" fill="${C.pap}" opacity=".35"/>`)+em(70,166,tira('limite: R$ 20',40,C.am,C.tin,3).s,-1.500))
   +bota(t,{x:80,y:130,w:250,h:200,t0:s.c+.05,de:'esq',dur:.3,sd:4},()=>cla())
   +(t<c?em(360,170+Math.sin(t*2)*6,bota(t,{x:0,y:0,w:270,h:140,t0:s.c+.15,t1:c,para:'cima',de:'perto',dur:.26,sd:5},()=>e2(cup('R$ 50','#d9cfb9'),.900))+(t>a-.2?xis(t,a-.2,122,64,50,{esp:20}):'')):'')
   +(t>c?em(mist(120,960,k),mist(400,420,k)+Math.abs(Math.sin(k*16))*-12,bota(t,{x:0,y:0,w:230,h:180,t0:c,de:'esq',dur:.28,sd:6},()=>e2(cup(c20.replace('cupom de ',''),'#c9dcb4'),.780)+`<path d="M60 110V170M150 110V170" stroke="${C.tin}" stroke-width="11" stroke-linecap="round" transform="rotate(${n1(k<1?Math.sin(t*13)*8:0)} 105 110)"/>`)):'')
   +(t>d?poeTira(t,d,ok,84,470,486,-3,'perto',{cor:C.fol,tin:C.pap}):''))},
// 5. o que o cliente vê
(t,s)=>{const[m]=s.d,a=s.q('resposta')-.4,b=s.q('desculpas')-.3,c=s.q('cupom')-.4;
  return voo(t,[640,344,1.100],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +bota(t,{x:110,y:190,w:260,h:420,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>e2(O.gente({pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol,boca:t>b?2:1,olha:1}),1.360))
   +(t>a-.6?em(470,120,O.recado(t,'Loja',m,690,{z:50,n:Math.floor((t-a+.5)*30)})):'')+(t>a-.8||t<s.c+.3?'':[0,1,2].map(i=>em(560+i*60,300,peca(roda(18,i+3),C.pap),0,1+.3*Math.sin(t*6+i))).join(''))
   +(t>c?em(900,430,bota(t,{x:0,y:0,w:280,h:150,g:-6,t0:c,de:'perto',dur:.28,sd:6},()=>cup('R$ 20'))):''))},
// 6. a prova
(t,s)=>{const L=s.d,h=[s.q('prazo')-.4,s.q('atrasado')-.4,s.q('existe')-.5],a=s.q('cada')-.3,b=s.q('eval')-.5,n=t>a?Math.floor(((t-a)*2.600)%4):0;
  return voo(t,[560,344,1.060],[a,660,344,1.030,.9])(areia()+O.madeira(604)
   +bota(t,{x:90,y:66,w:760,h:530,t0:s.c+.05,de:'esq',dur:.36,sd:4},()=>peca(corta(750,524,7,2),C.pap,`<path d="M0 0H750V78H0Z" fill="${C.pet}"/>`+txt('Prova',375,56,52,{a:'middle',cor:C.am})
    +L.map(([q,r],i)=>t>h[i]?`<path d="M28 ${104+i*136}H722V${222+i*136}H28Z" fill="${[C.ceu,'#f6dd93','#f0c0b2'][i]}"/>`+txt(q,50,178+i*136,q.length>12?42:48)+txt(r,508,176+i*136,38,{a:'middle',f:'l'})+(t>a?peca2(690,164+i*136,i<n||t>a+1.600):''):`<path d="M28 ${104+i*136}H722V${222+i*136}H28Z" fill="${C.cin}" opacity=".22"/>`).join('')))
   +(t>a?em(1030,240,`<g transform="rotate(${n1(-t*150%360)})">`+recorta(`<path d="M0 -84A84 84 0 1 1 -76 -36L-50 -24A56 56 0 1 0 0 -56Z" fill="${C.tom}"/><path d="M0 -112V-28L-46 -70Z" fill="${C.tom}"/>`)+'</g>'):'')+(t>b?poeTira(t,b,'eval',110,1030,470,-3,'perto',{cor:C.am}):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('recusa')-.35,s.q('lista')-.4],v=s.q('brinquedo')-.5,w=s.q('produto')-.4;
  return voo(t,[590,344,1.050],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[365,345,360][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.fol][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(150,452,bota(t,{x:0,y:0,w:150,h:150,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.carro(-t*2,C.tom),.430))):'')+(t>w?em(430,440,bota(t,{x:0,y:0,w:330,h:170,t0:w,de:'dir',dur:.3,sd:7},()=>e2(O.caminhao(-t*3,'',C.am),.500))):''))}];
function peca2(x,y,ok){return em(x,y,peca(roda(30,4,1.500),ok?C.fol:C.cin,ok?`<path d="M-13 1L-4 11L14 -10" fill="none" stroke="${C.pap}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`:''))}
CENAS['api-exemplo'].vira={1:'dir',2:'baixo',3:'corte',4:'dir',5:'esq',6:'baixo'};
CENAS['api-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>rosa()+O.madeira(590)+em(880,236,recorta(`<path d="M0 0H44V370H0ZM266 0H310V370H266Z" fill="${C.pet}"/><path d="M-20 -36H330V66H-20Z" fill="${C.pet}"/>`)+txt('limite: R$ 20',155,34,46,{a:'middle',cor:C.am})+`<path d="M44 66H266V250H44Z" fill="${C.ver}"/>`)+em(110,330,e2(cup('R$ 50'),1.240),-8),x:()=>em(70,50,tira('O código disse não.',98,C.tom,C.pap,4).s,-2)};}
