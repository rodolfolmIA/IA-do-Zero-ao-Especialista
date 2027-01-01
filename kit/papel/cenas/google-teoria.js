// Formulário, planilha e aviso. As peças, o caminho da caixa, o teto, o gatilho que some e o vaso pequeno.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 form=(n=3)=>peca(corta(230,300,5,2),C.pap,`<path d="M0 0H230V46H0Z" fill="${C.azu}"/>`+lista(3,i=>`<circle cx="36" cy="${92+i*58}" r="13" fill="${i<n?C.azu:'none'}" stroke="${C.tin}" stroke-width="5"/><path d="M64 ${92+i*58}H${[196,170,184][i]}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="11" stroke-linecap="round"/>`)+`<path d="M60 252H170V284H60Z" fill="${C.fol}"/>`),
 plan=(n=5)=>peca(corta(300,300,6,2),C.pap,`<path d="M0 0H300V46H0Z" fill="${C.fol}"/>`+lista(6,i=>`<path d="M0 ${46+i*42}H300" stroke="${C.cin}" stroke-width="3"/>`)+`<path d="M100 46V300M200 46V300" stroke="${C.cin}" stroke-width="3"/>`+lista(n,i=>`<path d="M16 ${68+i*42}h${[60,48,66,52,60,44][i%6]}M116 ${68+i*42}h${[50,64,44,60,52,58][i%6]}M216 ${68+i*42}h${[60,40,54,66,46,50][i%6]}" stroke="${C.tin}" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>`));
CENAS['google-teoria']=[
// 1. já é um sistema
(t,s)=>{const L=s.d,h=[s.q('formulário')-.4,s.q('planilha')-.4,s.q('aviso')-.4],a=s.q('sistema')-.5,b=s.q('caderno')-1.100;
  return voo(t,[520,344,1.080],[h[2]-.2,640,344,1.040,.9])(areia()+O.madeira(604)
   +(t<b+.3?(t>h[0]?em(110,170,bota(t,{x:0,y:0,w:240,h:310,g:-2,t0:h[0],t1:b,para:'baixo',de:'esq',dur:.32,sd:4},()=>form())):'')+(t>h[1]?em(480,170,bota(t,{x:0,y:0,w:310,h:310,g:1,t0:h[1],t1:b,para:'baixo',de:'baixo',dur:.32,sd:5},()=>plan(Math.floor(lim((t-h[1])/1.200)*6)))):'')+(t>h[2]?em(930,190,bota(t,{x:0,y:0,w:230,h:260,t0:h[2],t1:b,para:'baixo',de:'dir',dur:.32,sd:6},()=>e2(O.sino(C.am,Math.sin(t*17)*11),1.800))):'')
    +(t>a?seta(t,a,[356,320],[420,290],[470,320],{cor:C.ver,esp:11})+seta(t,a+.25,[796,320],[860,290],[910,310],{cor:C.ver,esp:11}):'')+L.map((x,i)=>t>h[i]+.2?poeTira(t,h[i]+.2,x,44,[225,630,1035][i],[520,520,500][i],[-2,1,-1][i],'baixo',{cor:[C.ceu,'#c9dcb4',C.am][i],t1:b,para:'baixo'}):'').join(''):'')
   +(t>b?em(360,170,bota(t,{x:0,y:0,w:600,h:400,t0:b+.1,de:'cima',dur:.34,sd:7},()=>e2(O.caderno(lista(4,i=>`<path d="M36 ${60+i*46}q20 -18 40 0t40 0t40 0" fill="none" stroke="${C.azu}" stroke-width="6"/><path d="M244 ${60+i*46}q16 14 34 0t34 0t34 0" fill="none" stroke="${C.ver}" stroke-width="6"/>`)),1.360)))+em(860,160,bota(t,{x:0,y:0,w:240,h:60,g:40,t0:b+.3,de:'perto',dur:.26,sd:3},()=>O.lapis(C.am))):''))},
// 2. as quatro peças
(t,s)=>{const L=s.d,h=[s.q('Formulário')-.4,s.q('Planilha')-.4,s.q('Script')-.6,s.q('AppSheet')-.45],ic=[()=>e2(form(),.560),()=>e2(plan(5),.540),()=>e2(O.sino(C.am,0),1.250),()=>e2(O.celular(`<path d="M0 0H200V90H0Z" fill="${C.azu}"/>`+lista(4,i=>`<path d="M20 ${120+i*62}H180V${166+i*62}H20Z" fill="${[C.ceu,C.am,C.ros,'#c9dcb4'][i]}"/>`),200,390),.430)];
  return voo(t,[500,344,1.060],[h[2]-.2,660,344,1.030,1])(claro()+O.madeira(604)
   +L.map(([n,o],i)=>bota(t,{x:44+i*300,y:92,w:286,h:490,g:[-1.500,1,-1,1.500][i],t0:s.c+.05+i*.14,de:'baixo',dur:.32,sd:i+4},()=>peca(corta(280,480,i+6,2),t>h[i]?[C.ceu,'#c9dcb4',C.am,C.ros][i]:C.pap,t>h[i]?em([76,60,66,96][i],[40,46,46,34][i],ic[i]())+txt(n,140,296,[46,50,46,50][i],{a:'middle',cor:C.ver})+quebra(o,38,240,`700 38px ${TIT}`).map((l,j)=>txt(l,140,360+j*46,38,{a:'middle',f:'l'})).join(''):txt('?',140,280,140,{a:'middle',cor:C.cin})))).join(''))},
// 3. o caminho da caixa
(t,s)=>{const[x1,x2,x3,x4]=s.d,a=s.q('tira')-.4,b=s.q('saldo')-.5,c=s.q('ponto')-.4,d=s.q('aviso')-.4,n=8-(t>a?1:0)-Math.floor(lim((t-b-.6)/1.500)*3);
  return voo(t,[480,344,1.080],[b,660,344,1.030,.9])(rosa()+O.madeira(604)
   +peca('M70 590h420v16h-420Z',C.mad)+peca('M70 360h420v16h-420Z',C.mad)+peca('M60 120h20v480h-20ZM480 120h20v480h-20Z',C.mae)
   +lista(8,i=>i<n?em(92+(i%4)*98,i<4?484:254,e2(O.caixa('',[C.am,C.tom,C.ceu,C.fol][i%4],20,C.mae),.620)):'')
   +(t>a&&t<a+1.400?em(mist(390,620,suave(lim((t-a)/.9))),mist(254,420,suave(lim((t-a)/.9)))-Math.sin(lim((t-a)/.9)*3.140)*70,e2(O.caixa('',C.fol,20,C.mae),.620)):'')
   +(t>a+.3?em(560,120,bota(t,{x:0,y:0,w:200,h:240,t0:a+.3,de:'perto',dur:.28,sd:4},()=>e2(form(Math.floor(lim((t-a-.5)/.8)*3)),.780)))+poeTira(t,a+.3,x1,46,650,396,-2,'baixo',{cor:C.ceu}):'')
   +(t>b?em(840,96,bota(t,{x:0,y:0,w:360,h:330,t0:b,de:'dir',dur:.32,sd:6},()=>peca(corta(350,320,8,2),C.pap,`<path d="M30 30V280H330" fill="none" stroke="${C.tin}" stroke-width="7"/><path d="M34 214H330" stroke="${C.ver}" stroke-width="6" stroke-dasharray="16 10"/>`+`<path d="M44 66${lista(Math.ceil(lim((t-b-.3)/2)*6),i=>`L${86+i*44} ${66+[20,20,64,64,110,148][i]}`)}" fill="none" stroke="${C.fol}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`)))+poeTira(t,b+.1,x2,48,1030,438,-2,'baixo',{cor:C.fol,tin:C.pap}):'')
   +(t>c?poeTira(t,c,x3,38,1060,342,1.500,'dir',{cor:C.tom,tin:C.pap}):'')+(t>d?em(850,470,bota(t,{x:0,y:0,w:130,h:150,t0:d,de:'perto',dur:.24,sd:3},()=>O.sino(C.am,Math.sin(t*18)*12)))+poeTira(t,d+.1,x4,52,1100,548,2,'baixo',{cor:C.am}):''))},
// 4. o teto
(t,s)=>{const L=s.d,h=[s.q('tempo')-.5,s.q('e-mails')-.5,s.q('linhas')-.5],a=s.q('teto')-.5,b=s.q('página')-.5,X=[180,560,940],bat=i=>t>h[i]+.9?Math.sin((t-h[i]-.9)*40)*Math.max(0,8-(t-h[i]-.9)*16):0;
  return voo(t,[640,380,1.100],[a,640,344,1.040,.9])(areia()+O.madeira(604)
   +em(0,mist(-90,0,doze(lim((t-a)/.5)))+bat(0)+bat(1)+bat(2),peca('M-100 -60H1400V122H-100Z',C.pet,txt('teto',640,104,60,{a:'middle',cor:C.am})+lista(30,i=>`<path d="M${-100+i*52} 122l26 -18" stroke="${C.am}" stroke-width="7"/>`)))
   +X.map((x,i)=>{const k=suave(lim((t-h[i])/.9)),H=mist(46,430,k);return t>s.c+.04+i*.08?em(x,604,peca(corta(210,Math.max(20,H),i+5,2),[C.ceu,C.am,C.ros][i]).replace('<g',`<g data-h="1"`)).replace(`translate(${x} 604)`,`translate(${x} ${n1(604-H)})`)+(k>.5?poeTira(t,h[i]+.5,L[i],52,x+105,520,[-2,1,-1][i],'baixo',{cor:C.pap}):'')+(k>.25?em(x+55,Math.max(150,604-H+20),O.ferramenta(['relogio','envelope','prancheta'][i],1)):''):''}).join('')
   +(t>b?poeTira(t,b,'Preços e limites',58,665,402,-2,'perto',{cor:C.tom,tin:C.pap}):''))},
// 5. a conta de quem criou
(t,s)=>{const[g]=s.d,a=s.q('gatilho')-.5,b=s.q('sai')-.4,c=s.q('para')-.35,d=s.q('silêncio')-.5,q=suave(lim((t-b)/1.200));
  return voo(t,[560,344,1.080],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +(t>a?poeTira(t,a,g,42,640,110,-1,'cima',{cor:C.am}):'')
   +(q<1?em(mist(210,1400,q),210,bota(t,{x:0,y:0,w:200,h:400,t0:s.c+.05,de:'esq',dur:.34,sd:4},()=>e2(O.anda(q>0?t:0,{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.tom},'',0),.750))):'')
   +`<path d="M${n1(mist(360,500,q))} 400Q560 ${n1(mist(470,560,q))} 690 ${n1(mist(360,420,q))}" fill="none" stroke="${C.tin}" stroke-width="10" ${q>.1?'stroke-dasharray="26 22"':''}/>`
   +em(660,220,bota(t,{x:0,y:0,w:260,h:300,t0:s.c+.25,de:'dir',dur:.32,sd:5},()=>e2(O.sino(t>c?C.cin:C.am,t>c?0:Math.sin(t*15)*11),2)))+(t>d?em(960,310,[0,1,2].map(i=>txt('z',i*46,-i*34+Math.sin(t*3+i)*6,60+i*18,{cor:C.pet})).join('')):''))},
// 6. o vaso pequeno
(t,s)=>{const[r1,l2,bd]=s.d,a=s.q('simples')-.6,b=s.q('lenta')-.5,c=s.q('banco')-.6,k=mist(.35,1,suave(lim((t-s.c)/3.500)))+(t>b?suave(lim((t-b)/1))*.9:0);
  return voo(t,[440,344,1.080],[c-.1,660,344,1.030,.9])(rosa()+O.madeira(604)
   +em(360,560,lista(7,i=>{const A=-90+(i-3)*19+Math.sin(t*1.600+i)*2,L=120+(i%2?30:0);return`<g transform="rotate(${n1(A+90)}) scale(${n1(k)})">${recorta(`<path d="M0 0Q-34 ${-L*.6} 0 ${-L*1.600}Q34 ${-L*.6} 0 0Z" fill="${i%2?C.fol:C.mos}"/>`)}</g>`})+bota(t,{x:-80,y:-50,w:170,h:110,t0:s.c+.02,de:'baixo',dur:.3,sd:4},()=>recorta(`<path d="M0 0H160L140 96H20Z" fill="${C.tom}"/>`)+(t>b+.6?`<path d="M70 0L84 30L66 52L82 96" fill="none" stroke="${C.tin}" stroke-width="6"/>`:'')+txt('planilha',80,62,34,{a:'middle',cor:C.pap})))
   +(t>a?poeTira(t,a,r1,52,620,160,-2,'dir',{cor:C.ceu,t1:b,para:'cima'}):'')+(t>b?poeTira(t,b,l2,60,660,160,2,'perto',{cor:C.tin,tin:C.am,t1:c,para:'cima'}):'')
   +(t>c?em(880,290,bota(t,{x:0,y:0,w:300,h:310,t0:c,de:'dir',dur:.34,sd:6},()=>recorta([2,1,0].map(i=>`<path d="M0 ${40+i*84}V${100+i*84}A140 38 0 0 0 280 ${100+i*84}V${40+i*84}Z" fill="${[C.pet,'#2b6673','#367f8e'][i]}"/><ellipse cx="140" cy="${40+i*84}" rx="140" ry="38" fill="${['#2b6673','#367f8e','#4a98a7'][i]}"/>`).join(''))))+poeTira(t,c+.2,bd,54,1010,230,-2,'cima',{cor:C.am}):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('conta')-.4,s.q('olho')-.4],v=s.q('depósito')-.5;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(areia()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,54,[400,360,345][i],110+i*120,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.fol][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?em(330,440,bota(t,{x:0,y:0,w:300,h:170,t0:v,de:'baixo',dur:.28,sd:5},()=>[0,1,2].map(i=>em(i*104,40,e2(O.caixa('',[C.am,C.tom,C.fol][i],20,C.mae),.680))).join(''))):''))}];
CENAS['google-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['google-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+em(90,262,form(),-3)+em(900,262,plan(6),2),x:()=>em(70,40,tira('Um formulário, uma planilha',86,C.am,C.tin,4).s,-1.500)+em(350,176,tira('e um aviso.',104,C.tom,C.pap,6).s,1.500)};}
