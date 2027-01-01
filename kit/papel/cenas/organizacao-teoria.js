// A ferramenta que ninguém usa, o problema chato, o caminho do piloto, quem faz o quê e a regra para parar.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.ceu},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 mosca=(x,y,t)=>em(x+Math.sin(t*7)*34,y+Math.sin(t*11)*20,`<ellipse cx="-9" cy="-9" rx="13" ry="7" fill="#fff" opacity=".8" transform="rotate(${n1(Math.sin(t*60)*24)})"/><ellipse cx="9" cy="-9" rx="13" ry="7" fill="#fff" opacity=".8" transform="rotate(${n1(-Math.sin(t*60)*24)})"/><ellipse rx="13" ry="9" fill="${C.tin}"/>`);
CENAS['organizacao-teoria']=[
// 1. a caixa com laço
(t,s)=>{const[fn,nu]=s.d,a=s.q('palestra')-.4,b=s.q('ninguém')-.4,c=s.q('chato')-.8;
  return voo(t,[640,344,1.120],[b,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(470,300,bota(t,{x:0,y:0,w:340,h:310,t0:s.c+.02,de:'cima',dur:.36,sd:4},()=>recorta(`<path d="M0 60H340V304H0Z" fill="${t>b+.3?'#b9a78a':C.tom}"/><path d="M-14 20H354V84H-14Z" fill="${t>b+.3?'#a8977c':C.ver}"/>`)+`<path d="M150 20H190V304H150Z" fill="${t>b+.3?'#d9cfb9':C.am}"/>`+recorta(`<path d="M170 20Q100 -50 92 -6Q96 26 170 20Q244 26 248 -6Q240 -50 170 20Z" fill="${t>b+.3?'#d9cfb9':C.am}"/>`)+(t>b+.3?em(4,88,O.teia(150)):'')))
   +(t>s.c+.35&&t<b+.1?poeTira(t,s.c+.35,fn,54,640,160,-2,'cima',{cor:C.am,t1:b,para:'cima'}):'')
   +(t>a?P.map((p,i)=>bota(t,{x:[60,220,860,1030][i],y:mist(330,330,0),w:180,h:280,t0:a+i*.08,t1:b+i*.1,para:i<2?'esq':'dir',de:'baixo',dur:.28,sd:i+4},()=>e2(O.gente({...p,boca:2}),.880))).join(''):'')
   +(t>b+.2&&t<c+.1?poeTira(t,b+.2,nu,64,640,160,2,'cima',{cor:C.tin,tin:C.am,t1:c,para:'cima'}):'')
   +(t>c?poeTira(t,c,'um problema chato',72,640,160,-2,'perto',{cor:C.tom,tin:C.pap})+mosca(970,120,t)+mosca(330,230,t+2):''))},
// 2. três sinais
(t,s)=>{const L=s.d,h=[s.q('frequente')-.4,s.q('chato')-.4,s.q('reversível')-.5],X=[60,460,860],f=s.q('consertar')-.5;
  return voo(t,[500,344,1.080],[h[1],640,344,1.040,.9])(rosa()+O.madeira(604)
   +X.map((x,i)=>bota(t,{x,y:72,w:370,h:510,g:[-1.500,1,-1][i],t0:i?h[i]-.1:s.c+.15,de:'baixo',dur:.34,sd:i+4},()=>peca(corta(360,500,i+6,2),[C.ceu,C.am,'#c9dcb4'][i],t>h[i]?txt(L[i],180,452,[56,68,58][i],{a:'middle'}):''))).join('')
   +(t>s.c+.4?[0,1,2,3].map(i=>{const k=s.q('acontece')-.3+i*.16;return em(108+(i%2)*142,110+(i>>1)*142,e2(O.calendario('sex',C.ver,40),.900)+(t>k?certo(t,k,64,80,30,{esp:13}):''))}).join(''):'')
   +(t>h[1]?em(534,160,bota(t,{x:0,y:0,w:240,h:300,t0:h[1],de:'perto',dur:.28,sd:5},()=>e2(O.gente({...P[1],boca:3,olha:Math.sin(t*3)}),.900)))+mosca(570,170,t)+mosca(740,210,t+1.700):'')
   +(t>h[2]?em(1044,290,(t<f?'':`<g transform="rotate(${n1(-suave(lim((t-f)/.9))*360)})">`+recorta(`<path d="M0 -140A140 140 0 1 1 -128 -56L-88 -40A96 96 0 1 0 0 -96Z" fill="${C.fol}"/><path d="M0 -172V-62L-68 -117Z" fill="${C.fol}"/>`)+'</g>')+bota(t,{x:-100,y:-52,w:200,h:110,t0:h[2],de:'perto',dur:.26,sd:3},()=>e2(t<f+.5?O.etiqueta('errou',C.ros,34):O.etiqueta('certo',C.pap,34),1.050))):''))},
// 3. três ideias, uma vaga
(t,s)=>{const[q]=s.d,a=s.q('vaga')-.5,T=['Registrar pedidos do e-mail','Negar crédito sozinho','Trocar o sistema inteiro'],ic=['envelope','balanca','predio'];
  return voo(t,[640,344,1.100],[a,640,344,1.040,.9])(esc()+O.cortica()+''
   +T.map((x,i)=>bota(t,{x:80+i*390,y:128,w:330,h:330,g:[-3,2,-2][i],t0:s.c+.1+i*.28,de:'cima',dur:.3,sd:i+4},()=>peca(corta(326,324,i+4,2),[C.am,C.ceu,C.ros][i],em(113,26,O.ferramenta(ic[i],1))+quebra(x,40,280,`700 40px ${TIT}`).map((l,j)=>txt(l,163,186+j*48,40,{a:'middle'})).join(''))+em(150,-8,O.alfinete(C.ver,1)))).join('')
   +(t>a?em(640,500,bota(t,{x:-230,y:-60,w:470,h:130,t0:a,de:'baixo',dur:.3,sd:7},()=>em(230,60,tira(q,64,C.pap,C.ver,4).s))):''))},
// 4. o caminho
(t,s)=>{const L=s.d,h=[s.q('regras')-.35,s.q('meça')-.4,s.q('piloto')-.5,s.q('decida')-.35],X=[150,455,760,1065],Y=[380,270,380,250],ic=['prancheta','trena','alvo','balanca'],k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.5)):0),0)-1,i0=Math.max(0,Math.min(3,Math.floor(k))),fr=Math.max(0,k)-i0,px=mist(X[i0],X[Math.min(3,i0+1)],fr),py=mist(Y[i0],Y[Math.min(3,i0+1)],fr)-Math.sin(fr*3.140)*80;
  return voo(t,[520,344,1.080],[h[2]-.2,660,344,1.030,1])(areia()+O.madeira(618)
   +`<path d="M-60 460Q40 390 150 380T455 270T760 380T1065 250T1400 130" fill="none" stroke="${C.pap}" stroke-width="60"/><path d="M-60 460Q40 390 150 380T455 270T760 380T1065 250T1400 130" fill="none" stroke="${C.cin}" stroke-width="6" stroke-dasharray="22 18"/>`
   +X.map((x,i)=>em(x,Y[i],peca(roda(72,i+4,2),t>h[i]?[C.ceu,C.am,C.tom,C.fol][i]:C.pap,t>h[i]?em(-40,-40,O.ferramenta(ic[i],.800)):txt(String(i+1),0,26,76,{a:'middle',cor:C.cin})))).join('')
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i]+.15,x,52,[190,455,790,1050][i],Y[i]+[116,116,116,118][i],[-2,2,-1,1][i],'baixo',{cor:[C.ceu,C.am,C.tom,C.fol][i],tin:i>1?C.pap:C.tin}):'').join('')
   +(k>-.95?em(px,py-66,em(-30,-62,e2(O.peao(C.ver),.720))):''))},
// 5. cada pessoa
(t,s)=>{const L=s.d,h=[s.q('banca')-.5,s.q('dono')-.5,s.q('TI')-.4,s.q('usa')-.4],ic=['cinto','chave','cadeado','oculos'];
  return voo(t,[480,344,1.070],[h[2]-.2,660,344,1.030,1])(claro()+O.madeira(604)
   +L.map((x,i)=>{const X=44+i*300,on=t>h[i];return bota(t,{x:X,y:90,w:280,h:490,g:[-1.500,1,-1,1.500][i],t0:s.c+.05+i*.16,de:'cima',dur:.32,sd:i+4},()=>recorta(`<path d="M110 -50H170V30H110Z" fill="${[C.ver,C.azu,C.fol,C.tin][i]}"/>`)+peca(corta(276,480,i+6,2),on?[C.ceu,C.am,'#c9dcb4',C.ros][i]:C.pap,on?em(38,26,e2(O.gente({...P[i],boca:t<h[i]+1.600?fala(t)?2:1:1}),.840))+em(88,284,O.ferramenta(ic[i],1))+quebra(x,38,250,`700 38px ${TIT}`).map((l,j,A)=>txt(l,138,(A.length>1?418:440)+j*40,38,{a:'middle'})).join(''):em(138,200,peca(roda(64,i+2),C.cin))+`<path d="M60 350H216" stroke="${C.cin}" stroke-width="18" stroke-linecap="round"/>`))}).join(''))},
// 6. a placa antes da largada
(t,s)=>{const[rg,an]=s.d,a=s.q('regra')-.5,b=s.q('antes')-.4,c=s.q('investimento')-.6,d=s.q('motivo')-.5,x=t>c?mist(140,1500,Math.pow(lim((t-c-.2)/2.600),1.600)):140;
  return voo(t,[520,344,1.090],[b,660,344,1.030,.9])(claro()+O.morros(400,'#c9dcb4',5)+`<path d="M-200 470H1700V900H-200Z" fill="#8b9599"/>`+lista(12,i=>`<path d="M${-100+i*150} 560h80" stroke="${C.pap}" stroke-width="10"/>`)
   +`<path d="M600 470V700" stroke="${C.pap}" stroke-width="26" stroke-dasharray="22 16"/>`
   +(t>a?em(760,110,bota(t,{x:0,y:0,w:250,h:400,t0:a,de:'cima',dur:.34,sd:5},()=>recorta(`<path d="M112 200H138V390H112Z" fill="${C.mae}"/><path d="M76 0H174L244 70V168L174 238H76L6 168V70Z" fill="${C.tom}"/>`)+txt('PARE',125,142,76,{a:'middle',cor:C.pap}))):'')
   +em(x,370,bota(t,{x:0,y:0,w:360,h:180,t0:s.c+.05,de:'esq',dur:.4,sd:4},()=>O.carro(x/40,C.am)))
   +(t>a+.2?poeTira(t,a+.2,rg,52,400,130,-2,'esq',{cor:C.am}):'')+(t>b?poeTira(t,b,an,60,410,230,1.500,'esq',{cor:C.tom,tin:C.pap}):'')
   +(t>d?[['já pagamos',1130,96],['falta pouco',1130,256]].map(([w,X,Y],i)=>bota(t,{x:X-110,y:Y,w:270,h:90,t0:d+i*.25,de:'perto',dur:.24,sd:i+3},()=>e2(O.balao(w,230,36,C.pap,C.tin,'esq'),1))).join(''):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('piloto')-.4,s.q('dono')-.4],v=s.q('conta')-.6;
  return voo(t,[590,344,1.050],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,58,[380,370,385][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:[C.tom,C.am,C.ceu][i],tin:i?C.tin:C.pap}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(280,440,bota(t,{x:0,y:0,w:170,h:200,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.calculadora('269,92',34),.620))):''))}];
CENAS['organizacao-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['organizacao-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(640)+em(70,330,e2(O.gente({...P[0],boca:3}),1.050))+em(950,330,e2(O.gente({...P[1],boca:3}),1.050))+mosca(440,390,1)+mosca(860,380,2),x:()=>em(150,30,tira('Comece por um',108,C.am,C.tin,4).s,-2)+em(230,160,tira('problema chato.',108,C.tom,C.pap,6).s,1.500)};}
