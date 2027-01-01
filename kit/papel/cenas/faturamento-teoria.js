// O dinheiro que some entre a entrega e a nota: o cano furado, o pedido sem par, a idade da dívida e o remédio certo.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),
 P=[{pele:'#8a5a3a',cabelo:'#1d1512',tipo:'curto',roupa:C.am},{pele:'#e0a878',cabelo:'#5a3a22',tipo:'chanel',roupa:C.fol},{pele:'#c98d62',cabelo:'#8d8378',tipo:'topete',roupa:C.tom}],
 pinga=(t,x,y,d,q=3,v=1.100)=>lista(q,i=>{const k=(t*v+i/q)%1;return em(x-30+(i%2?8:-8),y+k*k*d,`<g opacity="${n1(k>.85?(1-k)*6.600:1)}">${e2(O.moedas(1),.500)}</g>`)}),
 frasco=(a,b,cor)=>recorta(`<path d="M52 0H148V44H52Z" fill="${C.tin}"/><path d="M34 48H166Q200 54 200 96V310Q200 332 178 332H22Q0 332 0 310V96Q0 54 34 48Z" fill="${cor}"/>`)+`<path d="M8 124H192V262H8Z" fill="${C.pap}"/>`+txt(a,100,180,34,{a:'middle'})+txt(b,100,222,b.length>11?26:32,{a:'middle',cor:C.ver});
CENAS['faturamento-teoria']=[
// 1. o balde furado
(t,s)=>{const[en,sn]=s.d,a=s.q('mercadoria')-.5,b=s.q('cliente')-.4,c=s.q('nota')-.5,d=s.q('furo')-.5,x=mist(420,700,suave(lim((t-a)/1)));
  return voo(t,[420,344,1.100],[a,640,344,1.040,.9])(claro()+O.madeira(604)
   +em(90,240,bota(t,{x:0,y:0,w:320,h:360,t0:s.c+.02,de:'cima',dur:.32,sd:4},()=>e2(O.balde(C.tom),2.350)+em(44,20,e2([0,1,2,3].map(i=>em(i*44,-(i%2)*14,O.moedas(1))).join(''),.900))+`<ellipse cx="262" cy="238" rx="15" ry="21" fill="${C.tin}"/>`))+(t>s.c+.5?pinga(t,366,486,108):'')
   +(t>a?em(x,96,bota(t,{x:0,y:0,w:410,h:200,t0:a,de:'esq',dur:.3,sd:5},()=>e2(O.caminhao(t*4,em(150,92,O.caixa('',C.am,20,C.mae)),C.pap),.640))):'')
   +(t>b?em(1010,310,bota(t,{x:0,y:0,w:220,h:290,t0:b,de:'dir',dur:.3,sd:6},()=>e2(O.gente({...P[1],boca:2}),.940)))+poeTira(t,b+.1,en,54,900,340,-3,'perto',{cor:C.fol,tin:C.pap}):'')
   +(t>c?`<path d="M560 340H720V550H560Z" fill="none" stroke="${C.tin}" stroke-width="6" stroke-dasharray="20 14" stroke-dashoffset="${n1(-t*26)}"/>`+txt('?',640,488,120,{a:'middle',cor:C.cin})+poeTira(t,c+.2,sn,56,716,540,-2,'perto',{cor:C.tom,tin:C.pap}):'')
   +(t>d?risca(t,d,.6,laco(352,478,58,52,4),{cor:C.ver,esp:12}):''))},
// 2. o cano
(t,s)=>{const L=s.d,h=[s.q('pede')-.4,s.q('mercadoria')-.3,s.q('nota')-.3,s.q('dinheiro')-.4],f=s.q('furo')-.4,X=[140,450,790,1110],I=[()=>O.ferramenta('prancheta',1),()=>O.ferramenta('caixa',1),()=>O.ferramenta('carimbo',1),()=>e2(O.cofre(0),.410)],q=h.filter(x=>t>x).length,fim=q?X[q-1]+(q===4?300:60):0;
  return voo(t,[500,344,1.070],[h[2]-.2,640,344,1.030,1])(areia()+O.madeira(604)
   +recorta(`<path d="M-80 318H1400V392H-80Z" fill="#7f95a0"/>`)+`<path d="M-80 332H1400" stroke="#fff" stroke-opacity=".45" stroke-width="9"/>`+[290,620,950].map(x=>recorta(`<path d="M${x-13} 306h26v98h-26Z" fill="#5b6d76"/>`)).join('')
   +lista(14,i=>{const x=(t*190+i*100)%1400-60;return x<fim&&!(t>f&&x>700&&i%2)?`<circle cx="${n1(x)}" cy="356" r="17" fill="${C.am}" stroke="#b98a00" stroke-width="4"/>`:''})
   +X.map((x,i)=>em(x,196,bota(t,{x:-74,y:-74,w:148,h:148,t0:s.c+.05+i*.13,de:'cima',dur:.28,sd:i+3},()=>em(74,74,peca(roda(72,i+4,2),t>h[i]?[C.ceu,'#c9dcb4',C.ros,C.am][i]:C.pap,t>h[i]?em(-50,-50,I[i]()):txt(String(i+1),0,26,76,{a:'middle',cor:C.cin})))))+(t>h[i]?poeTira(t,h[i]+.15,L[i],50,[x,x,x+20,x-20][i],[470,470,470,470][i],[-2,1.500,-1,2][i],'baixo',{cor:[C.ceu,'#c9dcb4',C.ros,C.am][i]}):'')).join('')
   +(t>f?`<ellipse cx="620" cy="386" rx="${n1(30*volta(lim((t-f)/.3)))}" ry="14" fill="${C.tin}"/>`+pinga(t,620,420,170,4,1.300)+risca(t,f+.3,.6,laco(620,372,92,64,5),{cor:C.ver,esp:12}):''))},
// 3. o pedido sem par
(t,s)=>{const[cp,nn]=s.d,a=s.q('pedido')-.5,b=s.q('nunca')-.3,c=s.q('ninguém')-.4,d=s.q('aparece')-.3,R=[0,1,2,3,4],N=[0,1,-1,2,3],y=i=>206+i*82;
  return voo(t,[420,344,1.090],[b,640,344,1.040,.9])(rosa()+O.madeira(604)
   +em(90,92,bota(t,{x:0,y:0,w:330,h:505,g:-1,t0:s.c+.05,de:'esq',dur:.32,sd:4},()=>peca(corta(326,500,5,2),C.pap,`<path d="M0 0H326V78H0Z" fill="${C.azu}"/>`+txt('pedidos',163,55,46,{a:'middle',cor:C.pap})+R.map(i=>`<path d="M20 ${88+i*82}H306V${158+i*82}H20Z" fill="${i===2&&t>c?C.am:C.cin}" opacity="${i===2&&t>c?1:.3}"/>`+txt('P-'+(301+i),44,138+i*82,44)).join(''))))
   +em(860,92,bota(t,{x:0,y:0,w:330,h:505,g:1,t0:s.c+.25,de:'dir',dur:.32,sd:5},()=>peca(corta(326,420,6,2),C.pap,`<path d="M0 0H326V78H0Z" fill="${C.tom}"/>`+txt('notas',163,55,46,{a:'middle',cor:C.pap})+[0,1,2,3].map(i=>`<path d="M20 ${88+i*82}H306V${158+i*82}H20Z" fill="${C.cin}" opacity=".3"/>`+txt('N-'+(51+i),44,138+i*82,44)).join(''))))
   +R.map(i=>{const t0=a+.5+i*.28;if(t<t0)return'';const Y=y(i)+8;return N[i]>=0?risca(t,t0,.4,[[392,Y],[560,Y+(i%2?24:-24)],[700,y(N[i])+20],[884,y(N[i])+8]],{cor:C.ver,esp:6}):risca(t,t0,.5,[[392,Y],[520,Y+10],[600,Y+70],[620,Y+150]],{cor:C.ver,esp:6})+(t>c?em(640,Y+150,bota(t,{x:-56,y:-56,w:112,h:112,t0:c,de:'perto',dur:.24,sd:3},()=>em(56,56,peca(roda(52,4),C.am,txt('?',0,28,80,{a:'middle',cor:C.ver}))))):'')}).join('')
   +(t>a?poeTira(t,a,cp,42,640,108,-2,'cima',{cor:C.fol,tin:C.pap}):'')+(t>b?xis(t,b,1024,330,110,{esp:26,t1:c}):'')+(t>b+.2?poeTira(t,b+.2,nn,38,1030,548,-1.500,'baixo',{cor:C.tin,tin:C.am}):''))},
// 4. a idade da dívida
(t,s)=>{const L=s.d,h=[s.q('lembre')-1.100,s.q('sessenta')-1,s.q('escrito')-.9],v=s.q('velha')-.4,X=[250,640,1030],k=h.reduce((a,x)=>a+(t>x?suave(lim((t-x)/.7)):0),0),px=mist(70,1000,Math.max(0,k)/3)+(t>v?40*suave(lim((t-v)/.5)):0),cor=k<1.200?C.pap:k<2.300?'#e9cf94':'#c49a5c';
  return voo(t,[480,344,1.080],[h[1]-.1,640,344,1.035,.9])(claro()+O.madeira(604)
   +[C.fol,C.am,C.tom].map((c,i)=>em(56+i*390,486,bota(t,{x:0,y:0,w:392,h:96,t0:s.c+.05+i*.12,de:'baixo',dur:.3,sd:i+4},()=>recorta(`<path d="M0 0H388V90H0Z" fill="${c}"/>`)+lista(7,j=>`<path d="M${20+j*58} 0v${j%2?22:36}" stroke="${C.tin}" stroke-width="5"/>`)+txt(['hoje','30 dias','60 dias'][i],16,76,34,{cor:i===1?C.tin:C.pap})))).join('')
   +X.map((x,i)=>t>h[i]?em(x-80,164,bota(t,{x:0,y:0,w:170,h:170,t0:h[i]+.1,de:'perto',dur:.28,sd:i+3},()=>i===0?e2(O.bilhete('oi, tudo bem?',230,210,C.am,{z:44}),.760):i===1?O.ferramenta('interfone',1.700):em(14,0,e2(O.contrato('acordo',{assina:1}),.520))))+poeTira(t,h[i],L[i],[38,38,36][i],x,112,[-2,1.500,-1][i],'cima',{cor:[C.fol,C.am,C.tom][i],tin:i===1?C.tin:C.pap}):'').join('')
   +em(px,356,bota(t,{x:0,y:0,w:130,h:130,t0:s.c+.3,de:'esq',dur:.3,sd:5},()=>peca(corta(120,126,5,2+k),cor,txt('nota',60,40,32,{a:'middle',f:'l'})+`<path d="M18 62H100M18 84H84M18 106H94" stroke="${C.tin}" stroke-opacity=".5" stroke-width="8" stroke-linecap="round"/>`)+(t>v?em(2,2,O.teia(80)):'')),Math.sin(t*3)*2))},
// 5. o remédio
(t,s)=>{const[cc,nm,nc]=s.d,a=s.q('remédio')-.5,h=[s.q('valor')-.3,s.q('imposto')-.3,s.q('comprou')-.6],b=s.q('faltou')-.6,c=s.q('complementar')-.5,d=s.q('contabilidade')-.5;
  return voo(t,[420,344,1.090],[b,640,344,1.040,.9])(areia()+O.madeira(604)
   +(t<a+.3?em(260,110,bota(t,{x:0,y:0,w:330,h:420,g:-3,t0:s.c+.04,t1:a,para:'esq',de:'cima',dur:.32,sd:4},()=>e2(O.folha(250,320,{tit:'nota',linhas:6}),1.300)))+xis(t,s.q('errada')-.2,420,330,110,{esp:26,t1:a}):'')
   +(t>a?em(110,250,bota(t,{x:0,y:0,w:210,h:350,t0:a,de:'baixo',dur:.34,sd:5},()=>e2(frasco('carta de','correção',C.ceu),1.050))):'')
   +['valor','imposto','comprador'].map((x,i)=>t>h[i]?poeTira(t,h[i],x,58,520,[214,326,438][i],[-2,1.500,-1][i],'esq',{cor:C.pap})+xis(t,h[i]+.35,520,[226,338,450][i],48,{esp:17}):'').join('')+(t>h[2]+.5?poeTira(t,h[2]+.5,nm,42,520,98,-1.500,'cima',{cor:C.tom,tin:C.pap}):'')
   +(t>c-.2?em(840,240,bota(t,{x:0,y:0,w:220,h:360,t0:c-.2,de:'dir',dur:.34,sd:6},()=>e2(frasco('nota','complementar',C.fol),1.080))):'')+(t>b?poeTira(t,b,'faltou valor?',50,950,130,2,'cima',{cor:C.am}):'')+(t>c+.5?certo(t,c+.5,1130,330,52,{esp:22}):'')+(t>d?poeTira(t,d,'contabilidade',33,1122,536,-2,'dir',{cor:C.ceu}):''))},
// 6. quem faz o quê
(t,s)=>{const[cz,vd]=s.d,a=s.q('Claude')-.4,b=s.q('mensagens')-.5,c=s.q('Emitir')-.4,h=[c,s.q('corrigir')-.3,s.q('decidir')-.3],e=s.q('você')-.4;
  return voo(t,[380,344,1.080],[c-.1,640,344,1.040,.9])(claro()+`<path d="M640 -60H1500V800H640Z" fill="#f2dca0"/><path d="M630 -60H650V800H630Z" fill="${C.pap}"/>`+O.madeira(604)
   +em(60,290,bota(t,{x:0,y:0,w:270,h:310,t0:s.c+.05,de:'baixo',dur:.34,sd:4},()=>e2(O.vigia(t,{}),1.320)))+(t>a?poeTira(t,a+.2,cz,56,310,120,-2,'cima',{cor:C.ceu}):'')
   +(t>a+.3?[0,1].map(i=>em(350+i*120+Math.sin(t*3)*(i?-14:14),200,bota(t,{x:0,y:0,w:130,h:170,g:i?4:-4,t0:a+.3+i*.15,de:'perto',dur:.26,sd:i+5},()=>e2(O.folha(200,260,{linhas:6,y0:40}),.600)))).join(''):'')+(t>b?em(370,430,bota(t,{x:0,y:0,w:200,h:130,t0:b,de:'baixo',dur:.26,sd:6},()=>O.envelope(C.am,1.250))):'')
   +em(960,262,bota(t,{x:0,y:0,w:280,h:340,t0:s.c+.2,de:'dir',dur:.34,sd:7},()=>e2(O.gente({...P[2],boca:t>c?2:1,olha:-1}),1.120)))
   +['emitir','corrigir','decidir'].map((x,i)=>t>h[i]?em(690,226+i*112,bota(t,{x:0,y:0,w:270,h:100,g:[-4,3,-2][i],t0:h[i],de:'perto',dur:.22,sd:i+3},()=>O.marcaCarimbo(x,50,C.ver))):'').join('')+(t>e?poeTira(t,e,vd,60,950,120,2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 7. fecho
(t,s)=>{const L=s.d,h=[s.c+.1,s.q('cobre')-.35,s.q('respeito')-.4],v=s.q('nove')-.7;
  return voo(t,[600,344,1.045],[v-.2,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,56,[340,310,360][i],108+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('teoria',t,fala(t)),0,1.160))
   +(t>v?[0,1,2].map(i=>em(440+i*56,426+i*18,bota(t,{x:0,y:0,w:230,h:112,g:-6+i*7,t0:v+i*.14,de:'cima',dur:.24,sd:i+3},()=>e2(O.cedula('100','#8fc29a'),.900)))).join(''):''))}];
CENAS['faturamento-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['faturamento-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+recorta(`<path d="M-80 420H1400V494H-80Z" fill="#7f95a0"/>`)+`<path d="M-80 434H1400" stroke="#fff" stroke-opacity=".45" stroke-width="9"/><ellipse cx="1010" cy="488" rx="34" ry="14" fill="${C.tin}"/>`+pinga(3.300,1010,510,80,4)+lista(5,i=>`<circle cx="${80+i*92}" cy="458" r="17" fill="${C.am}" stroke="#b98a00" stroke-width="4"/>`),x:()=>em(110,40,tira('Tudo que saiu',120,C.am,C.tin,4).s,-2)+em(340,186,tira('foi cobrado?',120,C.tom,C.pap,6).s,1.500)};}
