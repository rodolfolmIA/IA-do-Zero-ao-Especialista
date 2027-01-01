// As portas de entrada: um corredor com três portas, filmado sem corte. Cada porta dá ao Claude um papel diferente.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const LUZ=['#f6dfa6','#bfe0ea','#c9dcb4'],
 doc=(w,h,sd,n,x='')=>peca(corta(w,h,sd,2),C.pap,lista(n,i=>`<path d="M34 ${46+i*40}h${n1((w-68)*(.6+.4*sem(sd+i)()))}" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`)+x),
 // a pasta com rosto é o repositório, como nas outras aulas de GitHub
 pasta=(t,dx=0,boca=0)=>O.pasta(C.am,O.olhos(t,84,156,112,21,dx,3)+(boca?`<ellipse cx="120" cy="154" rx="18" ry="13" fill="${C.tin}"/>`:`<path d="M98 146q22 16 44 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`),24),
 gira=(x,y,z,g)=>em(x,y,em(-50*z,-50*z,O.ferramenta('engrenagem',z)),g),
 abre=(t,t0)=>{if(t>t0)ev(t0,'papel',.25);return suave(lim((t-t0)/.55))};
CENAS['github-claude-teoria']=[
// 1. só ler ou fazer: o que muda é a porta
(t,s)=>{const L=s.d,l=s.q('ler')-.35,f=s.q('fazer')-.35,p=s.q('pull')-.3,m=s.q('muda')-.35,po=s.q('porta')-.4,ab=s.q('abre')-.35,a=abre(t,ab),R=Math.max(0,t-s.c)*250;
  return voo(t,[330,338,1.170],[f-.15,950,338,1.170,.8],[m-.15,640,344,1.035,.8],[ab-.1,640,350,1.100,.9])(claro()+O.madeira(604)
   +bota(t,{x:130,y:200,w:330,h:390,g:-2,t0:-9,sd:4},()=>doc(330,390,4,8))+em(196+R%220,254+40*(Math.floor(R/220)%6),O.lupa(64,`<path d="M-70-22H70M-70 20H70" stroke="${C.tin}" stroke-width="18"/>`,'g1'))
   +poeTira(t,l,L[0],104,300,80,-2,'cima',{cor:C.ceu})
   +bota(t,{x:800,y:206,w:400,h:290,g:1.500,t0:f-.25,de:'dir',dur:.3,sd:5},()=>O.janela(400,290,{barra:C.azu,sd:71},lista(4,i=>t>f+.2+i*.28?`<path d="M30 ${40+i*50}h${n1([300,220,330,260][i]*lim((t-f-.2-i*.28)/.28))}" stroke="${i%2?C.fol:C.tom}" stroke-width="20" stroke-linecap="round"/>`:'')))
   +(t>f?em(anda(t,[[f,1260],[f+.25,850],[f+.5,1130],[f+.55,850],[f+.8,1050],[f+.85,850],[f+1.100,1160],[f+1.150,850],[f+1.400,1090],[f+2,1150]]),anda(t,[[f,200],[f+.25,290],[f+1.400,440],[f+2,520]]),em(0,0,O.lapis(C.tom),-38,1.150)):'')
   +poeTira(t,f,L[1],70,934,82,2,'cima',{cor:C.am})+poeTira(t,p,'pull request',60,1004,474,-3,'perto',{cor:C.azu,tin:C.pap})
   +(t>m&&t<po+.2?txt('?',640,440+Math.sin(t*5)*10,260,{a:'middle',cor:C.ver}):'')
   +bota(t,{x:530,y:244,w:220,h:362,t0:po,de:'cima',dur:.34,sd:7},()=>O.porta(a,C.tom,'#ffe9a8'))+(a>.1?`<path d="M570 262L${n1(570-a*170)} 604H${n1(732+a*170)}L732 262Z" fill="#ffe9a8" opacity="${n1(a*.32+.01)}"/>`:'')
   +poeTira(t,ab,L[2],80,616,470,-2,'perto',{cor:C.tom,tin:C.pap}))},
// 2. o corredor: conversa, nuvem, comentário
(t,s)=>{const L=s.d,a1=s.q('conversa')-.3,cn=s.q('conector')-.35,le=s.q('lê')-.3,ex=s.q('explica')-.3,b=s.q('Segunda')-.25,b1=s.q('nuvem')-.35,de=s.q('descreve')-.35,mu=s.q('mudança')-.1,fe=s.q('fecha')-.25,dv=s.q('devolve')-.35,br=s.q('branch')-.35,
   c=s.q('Terceira')-.25,c1=s.q('GitHub')-.45,eq=s.q('equipe')-.35,ch=s.q('chama')-.3,cf=s.q('configuração')-.45,vz=s.q('vez')-.4,A=[abre(t,a1),abre(t,b1),abre(t,c1)],k=Math.max(.05,1-suave(lim((t-fe)/.4)));if(t>fe+.3)ev(fe+.3,'clique',.3);
  return voo(t,[620,344,1.050],[b,1920,344,1.035,.9],[c,3200,344,1.035,.9])(rosa()+[0,1,2].map(i=>em(i*1280,0,`<path d="M560 40V604M1260 40V604" stroke="#e0ab9b" stroke-width="10"/>`)).join('')+O.madeira(604)+em(2000,0,O.madeira(604))+`<path d="M-500 566H4200V604H-500Z" fill="${C.pap}"/>`
   +[[170,C.tom],[1450,C.azu],[2730,C.fol]].map(([x,cor],i)=>em(x,244,e2(O.porta(A[i],cor,LUZ[i]),1))).join('')
   // conversa: liga o conector, lê, explica
   +poeTira(t,a1,L[0],84,310,70,-2,'cima',{cor:C.ceu})
   +bota(t,{x:846,y:352,w:320,h:246,t0:-9,sd:5},()=>e2(pasta(t,-5,t>ex&&t<ex+.9?1:0),1.300))+(t>cn?em(anda(t,[[cn,120],[cn+.45,668]]),430,O.plugue(C.tom,360)):'')
   +['bolos.md','entrega.md','site.html'].map((x,i)=>bota(t,{x:802+i*8,y:110+i*80,w:380,h:80,g:[-2,1,-1][i],t0:le+i*.1,de:'baixo',dur:.28,sd:i+3},()=>O.arquivo(x,48,360,i+3,[C.ceu,'#f6dfa6','#c9dcb4'][i]))).join('')+(t>le+.3?em(anda(t,[[le+.3,860],[le+.7,1150],[le+.75,880],[le+1.200,1150],[ex+.5,1100]]),anda(t,[[le+.3,150],[le+.7,150],[le+.9,240],[le+1.200,240],[ex+.5,300]]),O.lupa(54,`<path d="M-60-16H60M-60 20H60" stroke="${C.tin}" stroke-width="16"/>`,'g2')):'')
   +bota(t,{x:410,y:208,w:370,h:150,g:-2,t0:ex,de:'perto',dur:.3,sd:6},()=>O.balao('É uma loja de bolos.',360,48,C.pap,C.tin,'esq'))
   // nuvem: descreve, fecha a tela, recebe a branch
   +poeTira(t,b1,L[1],84,1580,70,2,'cima',{cor:C.am})+(A[1]>.5?em(1522,330+Math.sin(t*2)*10,e2(O.nuvem(.860),Math.min(1,volta(lim((A[1]-.5)*2))+.01))):'')
   +(t<fe+.42?em(1870,258+(1-k)*300,O.note(`<path d="M0 0H430V44H0Z" fill="${C.ceu}"/>`+(t>de?`<path d="M22 76H404V190H22Z" fill="#f6dfa6"/>`+['Troque o','telefone.'].map((x,i)=>txt(x.slice(0,Math.max(0,Math.ceil((t-de-i*.35)*26))),44,122+i*50,46)).join(''):''),460,290,C.pap,72),0,1,k):em(1870,262,recorta(`<path d="M-44 272H504L518 292Q516 304 500 304H-40Q-56 304-58 292Z" fill="${C.cin}"/><path d="M0 258H460V272H0Z" fill="${C.tin}"/>`)))
   +salta(t,mu,.6,[1950,300],[1560,400],90,()=>O.arquivo('mudança',46,290,5,'#f6dfa6'),{z:.3,fica:0})
   +O.via('M1640 350C1760 350 1740 250 1870 250H2390',C.azu,suave(lim((t-dv)/.7)))+[0,1,2].map(i=>O.estacao(t,1960+i*150,250,dv+.4+i*.14,[C.am,C.ceu,C.ros][i])).join('')+poeTira(t,br,'branch',88,2110,312,-2,'perto',{cor:C.azu,tin:C.pap})
   // comentário: a equipe chama, a configuração é uma vez só
   +poeTira(t,c1,L[2],76,2890,70,-1.500,'cima',{cor:C.fol,tin:C.pap})+(A[2]>.5?em(2792,344,e2(pasta(t,6),.580*Math.min(1,volta(lim((A[2]-.5)*2))+.01))):'')
   +[0,1,2].map(i=>bota(t,{x:3080+i*178,y:332-(t>ch+i*.2&&t<ch+i*.2+.5?Math.sin((t-ch-i*.2)*6.283)*16:0),w:220,h:276,t0:eq+i*.11,de:'baixo',dur:.3,sd:i+4},()=>gente(t+i,[GIRASSOL.renata,MOREIRA.davi,PADARIA.dona][i],{olha:-1,boca:t>ch?[2,0,1][i]:0},.900))).join('')
   +bota(t,{x:3140,y:106,w:640,h:150,g:1,t0:ch,de:'cima',dur:.3,sd:8},()=>O.recado(t,'Renata','Claude, pode consertar?',640,{z:54,cor:C.pap}))
   +(t>cf?gira(3726,anda(t,[[cf,-120],[cf+.4,420]]),1.700,t*70):'')+poeTira(t,vz,'uma vez só',76,3420,484,-3,'perto',{cor:C.tom,tin:C.pap}))},
// 3. o caminho: problema, plano, pull request, revisão
(t,s)=>{const L=s.d,X=[300,880,1460,2040],T=[s.q('problema')-.4,s.q('plano')-.4,s.q('pull')-.35,s.q('revisa')-.45],te=s.q('testes')-.3,aj=s.q('ajuste')-.3,co=s.q('corrige')-.35,
   P=[[-60,480],...X.map(x=>[x-40,414]),[X[2]-40,414],[X[3]-40,414]],[px,py]=pulo(t,[...T,aj+.15,co+.35],P.slice(1),.45,90),p0=t<T[0]?[mist(-120,X[0]-40,suave(lim((t-s.c-.1)/.9))),414-Math.abs(Math.sin((t-s.c)*6))*36]:[px,py],cor=[C.ros,C.am,C.ceu,C.fol];
  return claro()+voo(t,[430,344,1.120],[T[1]-.1,780,344,1.060,.8],[T[2]-.1,1380,344,1.060,.8],[T[3]-.1,1780,344,1.035,.8])(O.morros(560,'#a9c39a',4,4400,-900)+O.via('M-300 540H2700',C.tom,1,30)+X.map((x,i)=>O.estacao(t,x,540,-9,cor[i],1e9,1.300)).join('')
   +X.map((x,i)=>poeTira(t,T[i],L[i],[76,84,68,70][i],x,64,[-2,2,-1,1.500][i],'cima',{cor:cor[i],tin:i===3?C.pap:C.tin})).join('')
   +bota(t,{x:X[0]-180,y:190,w:360,h:210,g:-1.500,t0:T[0]+.15,de:'baixo',dur:.3,sd:3},()=>O.janela(360,206,{tit:'o site',sd:73},txt('?',180,128,130,{a:'middle',cor:C.ver})))
   +bota(t,{x:X[1]-160,y:190,w:320,h:220,g:1,t0:T[1]+.1,de:'baixo',dur:.3,sd:4},()=>peca(corta(320,212,6,2),C.pap,[0,1,2].map(i=>t>T[1]+.2+i*.16?txt(String(i+1),30,62+i*62,54,{cor:C.tom})+`<path d="M80 ${44+i*62}h${[190,150,200][i]}" stroke="${C.cin}" stroke-width="16" stroke-linecap="round"/>`:'').join('')))
   +bota(t,{x:X[2]-180,y:180,w:360,h:230,g:-1,t0:T[2]+.1,de:'baixo',dur:.3,sd:5},()=>O.janela(360,222,{barra:C.azu,sd:74},`<path d="M16 14H344V58H16Z" fill="#f2b9ad"/><path d="M16 66H344V110H16Z" fill="${t>co?'#a9d08e':'#c9dcb4'}"/>`+[0,1,2].map(i=>t>te+i*.14?`<circle cx="${96+i*84}" cy="142" r="23" fill="${C.fol}"/><path d="M${84+i*84} 142l9 10 15-19" stroke="${C.pap}" stroke-width="7" fill="none" stroke-linecap="round"/>`:'').join('')))
   +bota(t,{x:X[3]-20,y:196,w:240,h:330,t0:T[3]+.05,de:'dir',dur:.32,sd:6},()=>gente(t,MOREIRA.ana,{olha:-1,boca:t>aj&&t<co?2:0},1.060))+(t>T[3]+.3?em(anda(t,[[T[3]+.3,X[3]+40],[T[3]+.9,X[2]+150],[co,X[2]+60],[co+.5,X[3]-90]]),anda(t,[[T[3]+.3,330],[T[3]+.9,290],[co,300],[co+.5,330]]),O.lupa(52,'','g3')):'')
   +bota(t,{x:X[3]-250,y:196,w:250,h:110,t0:aj,t1:co+.1,de:'perto',dur:.26,sd:7},()=>O.balao('Ajuste?',240,50,C.pap,C.tin,'dir'))+certo(t,co+.3,X[2]+140,196,70,{esp:26})
   +em(p0[0],p0[1],e2(O.peao(C.ver),1.140)))},
// 4. os dois arquivos que ensinam a casa
(t,s)=>{const L=s.d,a=s.q('CLAUDE.md')-.35,a1=s.q('conta')-.2,a2=s.q('nunca')-.4,b=s.q('REVIEW.md')-.35,b1=s.q('cobra')-.45,b2=s.q('ignorar')-.45,f=[s.c+.1,s.c+.28],
   folha=(x,t0,nome,cor,R,sd)=>bota(t,{x,y:112-(t>t0?Math.sin(lim((t-t0)/.3)*3.1416)*24:0),w:530,h:460,g:sd%2?-1.200:1.200,t0:f[sd%2],de:sd%2?'esq':'dir',dur:.34,sd},()=>peca(corta(530,460,sd,2),C.pap,`<path d="M0 0H530V104H0Z" fill="${cor}"/>`+(t>t0?txt(nome.slice(0,Math.ceil((t-t0)*30)),32,74,66,{cor:sd%2?C.pap:C.tin}):'')+R.map(([h,tag,x2,c],i)=>t>h?em(0,140+i*150,em(28,0,tira(tag,56,c,c===C.cin?C.tin:C.pap,i+3).s,-2)+txt(x2,34,122,48)):'').join('')));
  return voo(t,[640,344,1.050],[a-.05,400,348,1.200,.8],[b-.1,890,348,1.200,.9],[b2+.9,640,344,1.035,.8])(areia()+O.madeira(604)
   +folha(74,a,L[0],C.tom,[[a1,'conta','como funciona',C.fol],[a2,'nunca','mexer no frete',C.ver]],3)+folha(676,b,L[1],C.am,[[b1,'cobra','os testes',C.fol],[b2,'ignora','a cor do botão',C.cin]],4)
   +risca(t,a2+.45,.35,[[112,420],[200,412],[262,420]],{cor:C.ver,esp:10})+(t>b1+.3?em(1060,300,O.tecla('ok',100,C.fol,0,50),-8):''))},
// 5. três trancas antes de abrir
(t,s)=>{const L=s.d,a=s.q('pessoa')-.4,ap=s.q('aprova')-.2,b=s.q('chave')-.35,bc=s.q('cofre')-.35,n=s.q('nunca')-.3,c=s.q('limite')-.5,g=s.q('gasto')-.1,T=[ap+.25,bc+.45,c+.9],fim=abre(t,g+.35),Y=[92,266,440];
  return esc()+voo(t,[560,344,1.080],[a-.1,640,344,1.035,.9])(O.madeira(604)
   +em(84,118,e2(O.porta(fim,C.tom,'#ffe9a8'),1.350))+(fim>.1?`<path d="M130 142L40 604H470L356 142Z" fill="#ffe9a8" opacity="${n1(fim*.2+.01)}"/>`:'')
   +T.map((k,i)=>{if(t>k)ev(k,'clique',.35);return em(318,150+i*146+(t<k&&t>k-.2?Math.sin(t*60)*3:0),e2(O.tranca(t>k?1:0,t>k?C.fol:C.am),.960))}).join('')
   +bota(t,{x:470,y:Y[0]-22,w:150,h:180,t0:a,de:'dir',dur:.3,sd:4},()=>gente(t,GIRASSOL.renata,{boca:t>ap?2:0},.560))+poeTira(t,a+.15,L[0],56,896,Y[0]+26,-1.500,'dir',{cor:C.am})+certo(t,ap+.3,1206,Y[0]+50,40,{esp:20})
   +bota(t,{x:464,y:Y[1]-6,w:150,h:150,t0:b,de:'dir',dur:.3,sd:5},()=>e2(O.cofre(t>bc+.4?140*suave(lim((t-bc-.4)/.5)):0),.620))+salta(t,bc,.45,[760,Y[1]-90],[500,Y[1]+40],70,()=>O.chave(C.am),{gira:-50,z:.4,fica:0})+poeTira(t,b+.15,L[1],62,904,Y[1]+22,1,'dir',{cor:C.ceu})
   +bota(t,{x:950,y:Y[1]+106,w:260,h:90,g:-5,t0:n,t1:c+.1,para:'dir',de:'baixo',dur:.28,sd:6},()=>O.arquivo('config.js',46,250,5,C.pap))+xis(t,n+.3,1076,Y[1]+142,56,{esp:20,t1:c+.1})
   +bota(t,{x:470,y:Y[2]-6,w:150,h:150,t0:c,de:'dir',dur:.3,sd:7},()=>em(72,80,O.medidor(Math.min(.82,lim((t-c-.3)/1.300)*.82)+(t>c+1.600?Math.sin(t*30)*.01:0),68,C.tom)))+poeTira(t,c+.15,L[2],76,830,Y[2]+10,-1.500,'dir',{cor:C.tom,tin:C.pap})
   +bota(t,{x:1010,y:Y[2]+2,w:130,h:130,t0:s.q('tempo')-.3,de:'cima',dur:.28,sd:3},()=>em(62,64,O.relogio(4,58)))+bota(t,{x:1136,y:Y[2]+30,w:110,h:120,t0:g-.2,de:'cima',dur:.28,sd:4},()=>em(0,96,O.moedas(3))))},
// 6. fecho
fecho(verde,'teoria',['propõe','junta'],[222,290,296],72,'reclamação',(t,o)=>bota(t,{x:430,y:440,w:330,h:90,g:-3,t0:o,de:'baixo',dur:.28,sd:5},()=>O.tecla('Repetir pedido',330,C.tom,0,46)+em(250,44,O.cursor(.900))))];
CENAS['github-claude-teoria'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
capa('github-claude-teoria',()=>rosa()+`<path d="M-100 566H1400V604H-100Z" fill="${C.pap}"/>`+O.madeira(604),['As portas de entrada',100,70,30,C.am,C.tin,-1.500],['do Claude no GitHub',92,250,166,C.tom,C.pap,1.500],()=>em(50,318,e2(O.porta(.9,C.azu,LUZ[1]),.800))+em(286,318,e2(O.porta(.45,C.fol,LUZ[2]),.800))+em(70,420,O.nuvem(.700))+em(930,318,quem(1,'teoria',1.060)));}
