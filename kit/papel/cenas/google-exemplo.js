// A prateleira que esvaziou duas vezes, o pedido exato, o porteiro, a linha do ponto de compra e a instalação.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 garrafa=(cor=C.azu)=>recorta(`<path d="M30 0H58V20H30Z" fill="${C.tom}"/><path d="M26 20H62V40Q88 50 88 80V170Q88 180 78 180H10Q0 180 0 170V80Q0 50 26 40Z" fill="${cor}"/><path d="M12 92H76V146H12Z" fill="${C.pap}"/>`),
 prat=(x,y,w)=>peca(`M${x} ${y}h${w}v22h-${w}Z`,C.mad);
CENAS['google-exemplo']=[
// 1. acabou, de novo
(t,s)=>{const[ac,dn]=s.d,a=s.q('acabou')-.4,b=s.q('duas')-.4,c=s.q('cliente')-.6,d=s.q('alarme')-.5;
  return voo(t,[500,344,1.090],[c,640,344,1.040,.9])(claro()+O.madeira(604)+prat(90,300,620)+prat(90,540,620)
   +lista(8,i=>{const x=120+(i%4)*146,y=i>3?362:122,h=a+.05+(i%8)*.06;return t<h+.4?em(x,y-(t>h?Math.pow((t-h)/.3,2)*500:0),bota(t,{x:0,y:0,w:90,h:182,t0:s.c+.02+i*.03,de:'cima',dur:.2,sd:i+3,mudo:i%3},()=>garrafa(i%2?C.azu:C.fol))):''})
   +(t>a+.5?poeTira(t,a+.5,ac,88,400,210,-4,'perto',{cor:C.tom,tin:C.pap}):'')+(t>b+.3?poeTira(t,b+.3,dn,88,400,440,3,'perto',{cor:C.ver,tin:C.am}):'')
   +(t>c&&t<d+.1?em(800,230,bota(t,{x:0,y:0,w:260,h:330,t0:c,t1:d,para:'dir',de:'dir',dur:.32,sd:5},()=>e2(O.gente({pele:'#a9714b',cabelo:'#1d1512',tipo:'black',roupa:C.am,boca:4,olha:-1}),1.220))):'')
   +(t>d?em(900,210,bota(t,{x:0,y:0,w:280,h:330,t0:d,de:'dir',dur:.32,sd:6},()=>e2(O.sino(C.am,Math.sin(t*17)*12),2.200))):''))},
// 2. o pedido exato
(t,s)=>{const L=s.d,h=[s.q('nome')-.4,s.q('entra')-.4,s.q('recusar')-.5,s.q('avisar')-.4],c=s.q('cinquenta')-.5;
  return voo(t,[560,344,1.060],[c,660,344,1.030,.9])(areia()+O.madeira(604)
   +bota(t,{x:80,y:62,w:780,h:540,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>peca(corta(770,530,6,2),C.pap,L.map(([q,o],i)=>`<path d="M24 ${20+i*126}H746V${132+i*126}H24Z" fill="${t>h[i]?[C.ceu,C.am,'#f0c0b2','#c9dcb4'][i]:C.cin}" opacity="${t>h[i]?1:.25}"/>`+(t>h[i]?txt(q,48,92+i*126,46,{cor:C.ver})+mao(o.slice(0,Math.ceil((t-h[i]-.1)*26)),258,92+i*126,46,C.tin,0,'start'):'')).join('')))
   +(t>c?lista(9,i=>t>c+i*.07?em(900+(i%3)*96,150+(i/3|0)*96+Math.sin(t*9+i)*5,bota(t,{x:0,y:0,w:120,h:80,t0:c+i*.07,de:'dir',dur:.18,sd:i+3,mudo:i%2},()=>O.envelope([C.pap,C.ros,C.ceu][i%3],.620))):'')+xis(t,c+.9,1040,280,120,{cor:C.ver,esp:24}):''))},
// 3. o porteiro
(t,s)=>{const[tr,rc,gr,av]=s.d,a=s.q('Tranca')-.4,b=s.q('errado')-.5,c=s.q('certo')-.5,d=s.q('Grava')-.35,e=s.q('compara')-.35,f=s.q('avisa')-.4,cai=(h,x0)=>mist(-160,x0,suave(lim((t-h)/.7)));
  return voo(t,[640,344,1.100],[a,640,344,1.040,.9])(rosa()+O.madeira(604)
   +em(480,130,bota(t,{x:0,y:0,w:270,h:470,t0:s.c+.02,de:'baixo',dur:.34,sd:4},()=>e2(O.porta(t>c?doze(lim((t-c-.3)/.5)):0,C.pet),1.300)))
   +(t>a?em(t>c?390:566,330,bota(t,{x:0,y:0,w:130,h:150,t0:a,de:'cima',dur:.28,sd:5},()=>e2(O.tranca(t>c?1:0,C.am),1.050)))+poeTira(t,a+.2,tr,52,280,130,-2,'esq',{cor:C.am,t1:b,para:'esq'}):'')
   +(t>s.c+.3?em(770,290,bota(t,{x:0,y:0,w:210,h:310,t0:s.c+.3,de:'dir',dur:.32,sd:6},()=>e2(O.vigia(t,{alerta:t>b+.5&&t<c?1:0}),1.100))):'')
   +(t>b&&t<c+.2?em(cai(b,200)-(t>b+1?Math.pow(t-b-1,2)*500:0),380,peca(corta(210,130,7,2),C.pap,txt('código',105,48,34,{a:'middle',f:'l'})+txt('ZZ-99',105,98,46,{a:'middle',cor:C.ver})))+(t>b+.7?poeTira(t,b+.7,rc,64,310,220,-6,'perto',{cor:C.tom,tin:C.pap,t1:c,para:'cima'}):''):'')
   +(t>c?em(mist(cai(c,200),560,suave(lim((t-c-.7)/.6))),380,t<c+1.300?peca(corta(210,130,8,2),C.pap,txt('código',105,48,34,{a:'middle',f:'l'})+txt('ESP-4',105,98,46,{a:'middle',cor:'#2f5a34'})):''):'')
   +(t>d?poeTira(t,d,gr,58,210,160,-2,'esq',{cor:C.fol,tin:C.pap}):'')+(t>e?poeTira(t,e,'compara',54,230,262,1.500,'esq',{cor:C.ceu}):'')+(t>f?poeTira(t,f,av,66,1110,180,3,'perto',{cor:C.tom,tin:C.pap}):''))},
// 4. a linha do ponto de compra
(t,s)=>{const[n0,nF,cp]=s.d,a=s.q('cinco')-.5,b=s.q('caiu')-.3,c=s.q('ponto')-.5,d=s.q('chegou')-.6,k=suave(lim((t-b)/1)),v=Math.round(mist(255,250,k));
  return voo(t,[420,344,1.080],[c,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(120,120,bota(t,{x:0,y:0,w:300,h:480,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>recorta(`<path d="M0 0H290V476H0Z" fill="${C.pap}"/>`)+`<path d="M16 ${n1(mist(120,210,k))}H274V460H16Z" fill="${k>=1?C.am:C.fol}"/>`+txt(String(v),145,350,104,{a:'middle',cor:C.tin})+`<path d="M-10 210H300" stroke="${C.ver}" stroke-width="8" stroke-dasharray="20 12"/>`))
   +(t>c?poeTira(t,c,'ponto de compra',40,540,330,-2,'esq',{cor:C.tom,tin:C.pap}):'')
   +(t>a?lista(5,i=>{const k2=lim((t-a-.1-i*.12)/.7);return k2>0&&k2<1.01?em(mist(330,520+i*52,k2),mist(330,140+(i%2)*40,k2)-Math.sin(k2*3.140)*60,peca(corta(64,44,i+3,1.500),C.am,`<path d="M0 26H64V44H0Z" fill="${C.fol}"/>`),k2*360+(i%2?8:-9)):''})+poeTira(t,a+.4,'- 5 esponjas',44,660,230,2,'perto',{cor:C.pap,t1:d,para:'cima'}):'')
   +(t>d?em(770,110,bota(t,{x:0,y:0,w:400,h:300,t0:d,de:'dir',dur:.34,sd:6},()=>O.janela(390,270,{barra:C.pet},em(28,28,O.envelope(C.am,.700))+txt('Aviso',160,74,44,{})+txt(cp,195,172,56,{a:'middle',cor:C.ver}))))+(t>d+.5?em(1060,390,bota(t,{x:0,y:0,w:130,h:150,t0:d+.5,de:'perto',dur:.24,sd:3},()=>O.sino(C.am,Math.sin(t*18)*11))):''):''))},
// 5. quatro passos
(t,s)=>{const L=s.d,h=[s.q('Cole')-.35,s.q('Troque')-.35,s.q('Execute')-.35,s.q('cole',1)-.4],ic=['prancheta','envelope','engrenagem','interfone'];
  return voo(t,[520,344,1.070],[h[2]-.2,660,344,1.030,1])(areia()+O.madeira(618)
   +L.map((x,i)=>{const X=40+i*302,Y=[330,260,190,120][i];return em(X,Y,bota(t,{x:0,y:0,w:290,h:520,t0:s.c+.05+i*.12,de:'baixo',dur:.32,sd:i+4},()=>peca(corta(290,620,i+6,2),t>h[i]?[C.ceu,C.am,C.ros,'#c9dcb4'][i]:C.pap,t>h[i]?em(95,24,O.ferramenta(ic[i],1))+quebra(x,38,258,`700 38px ${TIT}`).map((l,j)=>txt(l,145,172+j*44,38,{a:'middle'})).join(''):txt(String(i+1),145,110,90,{a:'middle',cor:C.cin}))))}).join('')+O.madeira(604))},
// 6. quem descobre primeiro
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('recuse')-.35,s.q('um')-.35],v=s.q('descobre')-.5;
  return voo(t,[590,344,1.050],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[345,375,370][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.fol][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?em(620,380,bota(t,{x:0,y:0,w:200,h:220,t0:v,de:'baixo',dur:.28,sd:5},()=>e2(O.sino(C.am,Math.sin(t*17)*12),1.400))):''))}];
CENAS['google-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['google-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>claro()+O.madeira(590)+prat(70,520,430)+prat(810,520,420)+em(110,342,garrafa(C.fol))+em(930,250,e2(O.sino(C.am,10),2)),x:()=>em(110,40,tira('Acabou de novo?',112,C.tom,C.pap,4).s,-2)+em(320,190,tira('Ligue um alarme.',84,C.am,C.tin,6).s,1.500)};}
