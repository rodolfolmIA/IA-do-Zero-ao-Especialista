// O botão que não salva o José. A ordem de serviço, o porteiro de A a Z, a linha que mudou e os treze testes.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 ficha=(nome,ok,ap)=>O.janela(480,380,{barra:C.pet},txt('Nome',34,50,34,{f:'l',cor:C.cin})+`<path d="M30 68H450V136H30Z" fill="#fff" stroke="${C.cin}" stroke-width="4"/>`+txt(nome,50,117,46,{f:'l'})+em(30,176,O.botao(ok?'Salvo!':'Salvar',ok?C.fol:C.am,ap,ok?C.pap:C.tin,58)));
CENAS['code-exemplo']=[
// 1. o botão e o José
(t,s)=>{const[sv,jo]=s.d,a=s.q('não')-.3,b=s.q('José')-.4,c=s.q('ler')-.5,nm=t>b?jo.slice(0,Math.ceil((t-b)*9)):'Ana',p=t>s.c+.9&&t<a+.3||t>b+.8&&t<b+1.300,tr=(t>b+1&&t<b+1.500)?Math.sin(t*60)*7:0;
  return voo(t,[400,340,1.140],[c,660,344,1.040,.9])(areia()+O.madeira(604)
   +bota(t,{x:110+tr,y:96,w:500,h:450,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>ficha(nm,t<b&&t>s.c+1.100&&t<b?0:0,p?1:0))
   +(t>s.c+.5?bota(t,{x:mist(330,300,volta(lim((t-s.c-.8)*2))),y:346,w:300,h:150,g:-6,t0:s.c+.5,de:'dir',dur:.3,sd:7},()=>em(0,0,O.dedo('#e0a878',C.azu))):'')
   +(t>b+1.100?xis(t,b+1.100,520,360,52,{esp:22}):'')
   +(t>b&&t<c+.3?bota(t,{x:640,y:190,w:200,h:260,t0:b,t1:c,para:'dir',de:'dir',dur:.3,sd:5},()=>em(0,0,O.gente({pele:'#c98d62',cabelo:'#4a2f20',tipo:'topete',roupa:C.fol,boca:3}),0,.800)):'')
   +(t>c?bota(t,{x:690,y:62,w:470,h:290,t0:c,de:'dir',dur:.32,sd:6},()=>O.janela(460,280,{barra:C.tin,cor:'#25353a'},lista(6,i=>txt(['if(!/^[A-z]+$/','.test(n.trim()))','{return e(422,','"x0_nm_inv")}','else{db.put(k,','{n,ts:+d})}'][i],26,44+i*36,28,{f:'l',cor:['#8fd0ee',C.am,C.ros][i%3]})))) +bota(t,{x:760,y:316,w:300,h:290,t0:c+.15,de:'baixo',dur:.34,sd:7},()=>em(0,0,busto('exemplo',t,fala(t)),0,.960))+txt('?',1110,510,130,{cor:C.tom}):''))},
// 2. como quem fala com o mecânico
(t,s)=>{const L=s.d,h=[s.q('acontece')-.5,s.q('repetir')-.5,s.q('pronto')-.5],a=s.q('mecânico')-.5;
  return voo(t,[680,344,1.050],[h[0]-.3,650,344,1.030,.9])(claro()+O.madeira(604)
   +bota(t,{x:850,y:mist(408,402,Math.sin(t*9)*.5+.5),w:350,h:180,t0:s.c+.02,de:'dir',dur:.36,sd:4},()=>O.carro(0,C.tom))+(t>a-.3?em(1010,344,lista(3,i=>{const k=(t*.8+i*.33)%1;return`<circle cx="${n1(i*10+k*30)}" cy="${n1(40-k*110)}" r="${n1(12+k*26)}" fill="${C.pap}" opacity="${n1(.8*(1-k))}"/>`})):'')
   +(t>a?bota(t,{x:1080,y:190,w:160,h:200,g:12,t0:a,de:'dir',dur:.3,sd:5},()=>O.ferramenta('alicate',1.500)):'')
   +bota(t,{x:110,y:66,w:700,h:530,t0:s.c+.25,de:'esq',dur:.36,sd:6},()=>peca(corta(690,520,7,2),C.pap,`<path d="M0 0H690V74H0Z" fill="${C.pet}"/>`+txt('Ordem de serviço',345,52,44,{a:'middle',cor:C.pap})
    +L.map(([q,o],i)=>t>h[i]?`<path d="M28 ${96+i*140}H662V${222+i*140}H28Z" fill="${[C.am,C.ceu,'#c9dcb4'][i]}"/>`+txt(q,48,144+i*140,40,{cor:C.ver})+mao(o.slice(0,Math.ceil((t-h[i]-.15)*26)),48,200+i*140,50,C.tin,0,'start'):`<path d="M28 ${96+i*140}H662V${222+i*140}H28Z" fill="${C.cin}" opacity=".25"/>`).join(''))))},
// 3. o porteiro de A a Z
(t,s)=>{const[mp,az,ap]=s.d,a=s.q('achou')-.4,b=s.q('aceitava')-.4,c=s.q('acento')-.9,LT=['J','O','S','É'],hl=i=>b+.5+i*.42,pass=i=>i<3?doze(lim((t-hl(i))/.9)):Math.min(.43,doze(lim((t-c)/.5))*.43)-(t>c+.5?volta(lim((t-c-.5)*3))*.05:0);
  return voo(t,[560,344,1.090],[a,660,344,1.040,.9])(t<a?esc()+O.madeira(604)
   +lista(4,i=>bota(t,{x:120+i*250,y:236+(i%2)*40,w:210,h:270,g:[-4,3,-2,4][i],t0:s.c+.3+i*.18,de:'baixo',dur:.28,sd:i+4},()=>O.folha(200,260,{sd:i+4,linhas:6,cor:[C.pap,'#fff3c9',C.pap,'#e3eef1'][i]})))
   +em(200+lim((t-s.c-.9)/1.600)*720,360,O.lupa(84,'','ce'))+poeTira(t,s.c+.1,mp,60,330,136,-2,'esq',{cor:C.am})+(t>s.q('mexer')-.3?bota(t,{x:900,y:440,w:150,h:150,t0:s.q('mexer')-.3,de:'perto',dur:.26,sd:3},()=>O.tranca(0,C.am)):'')
   :areia()+O.madeira(604)
   +bota(t,{x:560,y:96,w:60,h:510,t0:a,de:'cima',dur:.3,sd:3},()=>peca(corta(56,510,3,1),C.mae))+bota(t,{x:930,y:96,w:60,h:510,t0:a,de:'cima',dur:.3,sd:4},()=>peca(corta(56,510,4,1),C.mae))+bota(t,{x:520,y:66,w:510,h:130,t0:a+.1,de:'cima',dur:.3,sd:5},()=>peca(corta(510,124,5,1.800),C.pet,txt(t>b?az:'a regra',255,90,80,{a:'middle',cor:C.am})))
   +em(676,226,bota(t,{x:0,y:0,w:200,h:240,t0:a+.2,de:'baixo',dur:.3,sd:6},()=>O.vigia(t,{alerta:t>c+.4?1:0})),0,1)
   +LT.map((l,i)=>t>b+.1?em(mist(90+i*116,i<3?994+i*80:1040,pass(i)),mist(440,440,0)+Math.abs(Math.sin(pass(i)*18))*-26,bota(t,{x:0,y:0,w:104,h:130,t0:b+.1+i*.08,de:'baixo',dur:.22,sd:i+5},()=>peca(corta(104,130,i+5,1.800),[C.am,C.ceu,C.fol,C.tom][i],txt(l,52,104,96,{a:'middle',cor:i>1?C.pap:C.tin})))):'').reverse().join('')
   +(t>c+.5?xis(t,c+.5,700,420,44,{esp:20}):''))},
// 4. uma linha, treze testes
(t,s)=>{const[l1,p13,f0]=s.d,a=s.q('linha')-.4,b=s.q('teste')-.4,c=s.q('treze')-.9,d=s.q('nenhum')-.35,e=s.q('José')-.5,n=Math.floor(lim((t-c)/1.200)*13);
  return voo(t,[350,344,1.080],[b,640,344,1.040,.9])(t<e?claro()+O.madeira(604)
   +bota(t,{x:90,y:90,w:500,h:490,t0:s.c+.02,de:'esq',dur:.34,sd:4},()=>O.janela(490,440,{barra:C.pet},O.linhascod(10,t>a?4:-1,C.fol,490)+(t>a?`<path d="M10 152H480V196H10Z" fill="none" stroke="${C.fol}" stroke-width="6"/>`:'')))
   +(t>a+.2?poeTira(t,a+.2,l1,58,360,530,-2,'baixo',{cor:C.fol,tin:C.pap}):'')
   +lista(13,i=>t>b+i*.04?em(712+(i%5)*112,138+(i/5|0)*112,bota(t,{x:0,y:0,w:100,h:100,t0:b+i*.04,de:'perto',dur:.16,sd:i+2,mudo:i%3},()=>peca(roda(46,i+2,1.500),i<n?C.fol:C.pap,i<n?`<path d="M-20 2L-6 18L22 -16" fill="none" stroke="${C.pap}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`:'')),0,1):'')
   +(t>c+1?poeTira(t,c+1,p13,54,850,480,-2,'baixo',{cor:C.am}):'')+(t>d?poeTira(t,d,f0,44,1010,556,1.500,'baixo',{cor:C.pap}):'')
   :areia()+O.madeira(604)+bota(t,{x:170,y:96,w:500,h:450,t0:e,de:'perto',dur:.3,sd:5},()=>ficha('José',t>e+.9?1:0,t>e+.6&&t<e+.9?1:0))+bota(t,{x:720,y:170,w:260,h:330,t0:e+.1,de:'dir',dur:.3,sd:6},()=>em(0,0,O.gente({pele:'#c98d62',cabelo:'#4a2f20',tipo:'topete',roupa:C.fol,boca:t>e+.9?2:1}),0,1.300))+(t>e+1?certo(t,e+1,1120,210,64,{esp:28}):''))},
// 5. antes e depois
(t,s)=>{const[an,de,rg]=s.d,a=s.q('antes',1)-.35,b=s.q('depois')-.35,c=s.q('registrar')-.45;
  return voo(t,[500,344,1.080],[b,640,344,1.040,.9])(esc()+O.madeira(604)
   +[[an,90,a,C.ros,'#f0c0b2','A a Z'],[de,660,b,C.fol,'#c9dcb4','A a Z, com acento']].map(([x,px,h,cr,cl,tx],i)=>bota(t,{x:px,y:120,w:510,h:450,g:[-1.500,1.500][i],t0:s.c+.1+i*.3,de:i?'dir':'esq',dur:.34,sd:i+4},()=>peca(corta(500,440,i+6,2),C.pap,O.linhascod(11,-1,C.am,490)+(t>h?`<path d="M14 168H486V256H14Z" fill="${cl}"/>`+txt((i?'+ ':'- ')+tx,30,228,[56,48][i],{f:'l',cor:i?'#2f5a34':C.ver}):'')))+(t>h?poeTira(t,h,x,60,px+150,112,[-3,2][i],'cima',{cor:i?C.fol:C.tom,tin:C.pap}):'')).join('')
   +(t>s.q('olhei')-.3?risca(t,s.q('olhei')-.3,.6,laco(912,334,246,64,5),{cor:C.am,esp:10}):'')
   +(t>c?bota(t,{x:720,y:420,w:420,h:130,g:-6,t0:c,de:'perto',dur:.24,sd:6},()=>O.marcaCarimbo(rg,66,C.ver)):''))},
// 6. fecho
(t,s)=>{const L=s.d,h=[s.q('sintoma')-.35,s.q('repetir')-.5,s.q('pronto')-.6],v=s.q('dirige')-.5;
  return voo(t,[520,344,1.080],[v,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[64,64,58][i],[330,350,390][i],110+i*126,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.fol][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto('exemplo',t,fala(t)),0,1.160))
   +(t>v?bota(t,{x:892,y:156,w:230,h:220,t0:v,de:'cima',dur:.34,sd:5},()=>O.ferramenta('capacete',2.250)):''))}];
CENAS['code-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['code-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+em(80,230,ficha('José',0,0),0,.900)+em(880,250,O.gente({pele:'#c98d62',cabelo:'#4a2f20',tipo:'topete',roupa:C.fol,boca:3}),0,1.120),x:()=>em(60,40,tira('O José não salva.',108,C.tom,C.pap,4).s,-2)};}
