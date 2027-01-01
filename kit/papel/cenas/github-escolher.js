// Um projeto pronto, em cinco olhadas: duas agendas disputam a vaga no palco, e o placar de cinco bolinhas decide.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const CED=MOREIRA.davi,
 // a agenda com rosto: fama põe óculos escuros
 agenda=(t,cor,{fama=0,boca=0,olha=0,nome=''}={})=>recorta(`<path d="M16 0H214Q230 0 230 16V264Q230 280 214 280H16Q0 280 0 264V16Q0 0 16 0Z" fill="${cor}"/><path d="M0 0H34V280H0Z" fill="#000" opacity=".14"/>`)+lista(6,i=>`<path d="M-10 ${30+i*44}h30" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`)+`<path d="${corta(160,64,5,1.400)}" transform="translate(52 22)" fill="${C.pap}"/>`+txt(nome,132,68,42,{a:'middle'})+(fama?`<path d="M66 128H206L198 168Q170 182 146 168L140 148H132L126 168Q100 182 74 168Z" fill="${C.tin}"/><path d="M82 138l18 0M156 138l18 0" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`:O.olhos(t,102,166,146,22,olha*7,3))+[`<path d="M104 206q30 24 62 0" fill="none" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`,`<ellipse cx="135" cy="214" rx="22" ry="16" fill="${C.tin}"/>`,`<path d="M104 222q30-22 62 0" fill="none" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`][boca],
 cortina=()=>memo('cort',()=>[0,1].map(l=>em(l?1290:-10,-60,recorta(lista(4,i=>`<path d="M${i*52} 0H${i*52+54}V${760-i*26}Q${i*52+27} ${790-i*26} ${i*52} ${760-i*26}Z" fill="${i%2?'#a8301c':C.tom}"/>`)),0,l?-1:1,1)).join('')+em(-20,-70,recorta(`<path d="M0 0H1330V92${lista(11,i=>`q-60 62-121 0`)}Z" fill="#a8301c"/>`))),
 placar=(t,x,y,M)=>lista(5,i=>{const m=M.find(k=>k[0]===i&&t>k[1]);return`<circle cx="${x+i*52}" cy="${y}" r="22" fill="${m?(m[2]?C.fol:C.ver):C.pap}" stroke="${C.tin}" stroke-width="5"/>`+(m?(m[2]?`<path d="M${x+i*52-11} ${y}l8 9l14-17" stroke="${C.pap}" stroke-width="7" fill="none" stroke-linecap="round"/>`:`<path d="M${x+i*52-9} ${y-9}l18 18m0-18l-18 18" stroke="${C.pap}" stroke-width="7" stroke-linecap="round"/>`):'')}),
 palco=()=>esc()+O.madeira(604),
 // 1 a 4: o mesmo palco
 cena=(t,k)=>{const[A,B,D,E]=PASSO,sep=A.q('Separei')-.35,e1=A.q('trinta')-.35,e2_=A.q('duas',1)-.3,fa=A.q('Fama')-.35,ci=B.q('cinco')-.35,se=B.q('sem')-.3,
   l1=B.q('Primeira')-.35,nt=B.q('nenhuma')-.45,mi=B.q('outra')-.35,us=[B.q('usar')-.2,B.q('mudar')-.2,B.q('vender')-.25],
   u1=D.q('Segunda')-.3,p1=D.q('parou')-.4,p2=D.q('outra')-.3,q1=D.q('Terceira')-.3,g1=D.q('Uma')-.3,g2=D.q('grupo')-.35,cs=D.q('cansar')-.35,co=D.q('conserta')-.4,
   i1=E.q('Quarta')-.25,li=E.q('linha')-.4,ro=E.q('roda')-.25,po=E.q('poder')-.25,ni=E.q('ninguém')-.3,ab=E.q('outra')-.3,aq=E.q('abrir')-.35,
   M1=[[0,nt+.3,0],[1,p1+.4,0],[2,co+.2,0],[3,ni+.5,0]],M2=[[0,us[2]+.4,1],[1,p2+.4,1],[2,g2+.5,1],[3,aq+.5,1]],ruim=M1.some(m=>t>m[1]&&t<m[1]+1.200),bom=M2.some(m=>t>m[1]&&t<m[1]+1.200),tomb=t>fa;
  return palco()+voo(t,[640,344,1.100],[sep,640,344,1.035,.7])(
   (t<sep+.5?bota(t,{x:0,y:0,w:1280,h:600,t0:-9,t1:sep,para:'cima',sd:1},()=>lista(28,i=>em(66+(i%7)*170,74+(i/7|0)*134,e2(agenda(t,[C.ceu,C.am,C.ros,C.fol,C.mos,C.pap,C.tom][(i*3+(i/7|0))%7],{olha:i%2?1:-1}),.420),(i%3-1)*4))):'')
   +cortina()
   +[[0,90,C.am],[1,950,C.ceu]].map(([d,x,c])=>{const m=d?bom:ruim;return bota(t,{x,y:300+(m&&d?-Math.abs(Math.sin(t*9))*20:0),w:230,h:290,t0:sep+.15+d*.2,de:'cima',dur:.34,sd:d+3,g:d?2:-2},()=>agenda(t,c,{nome:d?'Dois':'Um',fama:!d&&t<nt+.3,boca:m?(d?1:2):(d?0:t>nt+.3?2:0),olha:d?-1:1}))}).join('')
   +(t>e1?lista(9,i=>t>e1+i*.07&&t<l1?em([60,130,210,300,346,350,50,338,110][i],[250,210,232,262,330,420,350,500,160][i],O.estrela(26+i%3*7),Math.sin(t*3+i)*14):''):'')+(t>e2_&&t<l1?em(930,300,O.estrela(28),Math.sin(t*3)*14):'')
   +poeTira(t,e1,A.d[1],96,210,70,-3,'perto',{cor:C.am,t1:l1-.1,para:'cima'})+poeTira(t,e2_,A.d[3],96,1070,70,3,'perto',{cor:C.ceu,t1:l1-.1,para:'cima'})
   +poeTira(t,fa,A.d[4],106,640,310,-2,'baixo',{cor:C.tom,tin:C.pap,t1:B.c+.1,para:'baixo'})
   +(t>fa-.1?placar(t,100,242,M1)+placar(t,962,242,M2):'')
   // as cinco olhadas
   +poeTira(t,ci,'5 olhadas',104,640,196,-2,'perto',{cor:C.am,t1:l1-.1,para:'cima'})+(t>ci+.1&&t<l1+.3?bota(t,{x:anda(t,[[ci,430],[ci+.8,850],[ci+1.700,640]]),y:430+Math.sin(t*4)*8,w:10,h:10,t0:ci+.1,t1:l1-.05,para:'baixo',de:'baixo',dur:.3,sd:3},()=>O.lupa(80,`<ellipse rx="56" ry="${pisca(t)?4:38}" fill="#fff"/><circle cx="${n1(Math.sin(t*3)*18)}" r="22" fill="${C.azu}"/><circle cx="${n1(Math.sin(t*3)*18)}" r="10" fill="${C.tin}"/>`,'olhada')):'')+poeTira(t,se,'sem instalar',60,640,524,2,'baixo',{cor:C.tom,tin:C.pap,t1:l1-.1})
   // primeira: a licença
   +poeTira(t,l1,B.d[0],84,640,62,-2,'cima',{cor:C.pap,t1:u1-.1,para:'cima'})
   +(t>nt&&t<u1+.3?bota(t,{x:350,y:250,w:230,h:290,g:-3,t0:nt,t1:u1-.1,para:'baixo',de:'esq',dur:.3,sd:5},()=>`<path d="M6 6H224V284H6Z" fill="none" stroke="${C.pap}" stroke-width="9" stroke-dasharray="22 16"/>`+txt('não',115,140,72,{a:'middle',cor:C.pap})+txt('tem',115,210,72,{a:'middle',cor:C.pap})):'')
   +bota(t,{x:640,y:200,w:260,h:340,g:2,t0:mi,t1:u1-.1,para:'baixo',de:'dir',dur:.3,sd:6},()=>peca(corta(260,340,7,2),C.pap,txt('Licença',130,58,50,{a:'middle',cor:C.azu})+txt('MIT',130,142,92,{a:'middle'})))+['usar','mudar','vender'].map((x,i)=>poeTira(t,us[i],x,54,[700,770,730][i],370+i*68,[-3,2,-2][i],'perto',{cor:[C.am,C.ceu,C.fol][i],tin:i===2?C.pap:C.tin,t1:u1-.1})).join('')
   // segunda: a última mudança
   +poeTira(t,u1,D.d[0],76,640,62,1.500,'cima',{cor:C.pap,t1:q1-.1,para:'cima'})
   +bota(t,{x:356,y:244,w:234,h:252,g:-4,t0:p1,t1:q1-.1,para:'baixo',de:'esq',dur:.3,sd:4},()=>e2(O.calendario('3 anos',C.cin,38),1.800)+em(4,4,O.teia(150)))
   +bota(t,{x:690,y:244,w:234,h:252,g:3,t0:p2,t1:q1-.1,para:'baixo',de:'dir',dur:.3,sd:5},()=>e2(O.calendario('hoje',C.fol,48),1.800))
   // terceira: quem cuida
   +poeTira(t,q1,D.d[3],84,640,62,-2,'cima',{cor:C.pap,t1:i1-.1,para:'cima'})
   +bota(t,{x:366,y:368,w:200,h:240,g:t>cs?8:0,t0:g1,t1:co,para:'esq',de:'baixo',dur:.3,sd:3},()=>gente(t>cs?0:t,TRES.otavio,{boca:t>cs?3:0,olha:-1,pisca:t>cs?1:pisca(t)},.860))+(t>cs&&t<co?lista(3,i=>{const q=(t*.6+i/3)%1;return txt('z',540+q*46,380-q*80,Math.round(36+q*30),{cor:C.pap})}):'')
   +(t>co&&t<i1+.3?bota(t,{x:380,y:420,w:150,h:150,g:20,t0:co+.1,t1:i1-.1,de:'cima',dur:.34,sd:9},()=>O.ferramenta('chave',1.500))+txt('?',560,540,150,{a:'middle',cor:C.am}):'')
   +[0,1,2].map(i=>bota(t,{x:640+i*92,y:[392,360,392][i],w:200,h:220,t0:g2+i*.1,t1:i1-.1,de:'baixo',dur:.3,sd:i+5},()=>gente(t+i,[CASA2.bia,CED,PADARIA.dona][i],{boca:i===1?2:0},.760))).join('')
   // quarta: a instalação
   +poeTira(t,i1,E.d[0],84,640,62,1.500,'cima',{cor:C.pap})
   +bota(t,{x:368,y:184,w:544,h:173,g:-1,t0:li,t1:ab-.1,para:'cima',de:'esq',dur:.3,sd:6},()=>em(0,0,O.terminal(t,['> baixar e rodar já'],340,108),0,1.600))
   +bota(t,{x:430+(t>po&&t<ab?Math.sin(t*34)*4:0),y:352,w:300,h:260,t0:ro-.2,t1:ab-.1,para:'esq',de:'cima',dur:.3,sd:7},()=>e2(O.caixa('',C.tin,34,'#3a3833'),1.960)+(t>po?O.olhos(t,110,186,170,24,4,4,C.ver):'')+(t>po?em(84,-70,recorta(`<path d="M0 64L8 12L36 42L60 0L84 42L112 12L120 64Z" fill="${C.am}"/>`),-4):''))
   +poeTira(t,ni,E.d[1],92,640,206,-3,'perto',{cor:C.tom,tin:C.pap,t1:ab-.1})
   +bota(t,{x:440,y:250,w:460,h:100,g:1,t0:ab,de:'dir',dur:.3,sd:8},()=>O.arquivo('agenda.html',60,460,5,C.ceu))+poeTira(t,aq,E.d[2],70,660,396,-2,'baixo',{cor:C.fol,tin:C.pap})+(t>ab+.3?em(anda(t,[[ab+.3,1000],[aq,800],[aq+.1,808]]),anda(t,[[ab+.3,560],[aq,306]]),O.cursor(.900)):''))};
CENAS['github-escolher']=[t=>cena(t),t=>cena(t),t=>cena(t),t=>cena(t),
// 5. o Claude lê, sem instalar
(t,s)=>{const L=s.d,m=s.q('escreva')-.35,ni=s.q('instale')-.5,a=s.q('achou')-.3,av=s.q('avisa')-.35,tb=s.q('Tudo')-.2,eq=s.q('equipe')-.35,ms=s.q('mensagem')-.45;
  return voo(t,[600,332,1.060],[a-.1,640,344,1.035,.8])(rosa()+O.madeira(604)
   +bota(t,{x:70,y:88,w:640,h:170,g:-1,t0:-9,sd:3},()=>O.recado(t,'Você','Leia a Agenda Dois. Serve para marcar visitas?',640,{z:46}))+poeTira(t,ni,L[0],80,420,270,-2,'esq',{cor:C.tom,tin:C.pap,t1:tb})
   +bota(t,{x:930,y:290,w:230,h:290,t0:s.c+.1,de:'dir',dur:.32,sd:4,g:2},()=>agenda(t,C.ceu,{nome:'Dois',olha:-1,boca:t>av&&t<tb?2:0}))
   +bota(t,{x:160,y:392,w:620,h:150,g:1,t0:a,t1:tb+.1,de:'baixo',dur:.3,sd:6},()=>O.recado(t,'Claude','Serve. Mas ela não avisa o cliente.',640,{z:46}))
   +bota(t,{x:980,y:96,w:140,h:150,t0:av,t1:tb+.2,para:'cima',de:'cima',dur:.3,sd:7},()=>e2(O.sino(C.cin,0),1.200))+xis(t,av+.25,1052,172,64,{esp:20,t1:tb+.2})
   +bota(t,{x:220,y:286,w:240,h:310,t0:eq,de:'baixo',dur:.32,sd:5},()=>gente(t,CED,{olha:1,boca:t>ms?2:0},1.040))+bota(t,{x:540,y:236,w:210,h:370,g:4,t0:ms-.25,de:'baixo',dur:.3,sd:8},()=>O.celular(e2(O.balao('Sua visita é às 10h',190,40,'#c9dcb4',C.tin,'esq'),.940),220,370,C.pap,83))+certo(t,ms+.45,820,300,56,{esp:22}))},
// 6. o dado inventado, uma semana, e só então gente de verdade
(t,s)=>{const L=s.d,q=s.q('dados')-.35,d=s.q('dez')-.35,w=s.q('semana')-.45,p=s.q('pessoa')-.3,v=s.q('clientes')-.4,x=anda(t,[[w,158],[w+.7,573],[v,573],[v+.7,988]]),T=[d,w,v];
  return voo(t,[640,340,1.040],[d-.1,440,350,1.130,.8],[w-.1,700,344,1.060,.9],[v-.1,650,344,1.035,.8])(areia()+O.pista(560,3200,0)
   +[0,1,2].map(i=>bota(t,{x:50+i*415,y:196-(t>T[i]?Math.sin(lim((t-T[i])/.3)*3.1416)*22:0),w:330,h:300,t0:-9,sd:i+4},()=>t<T[i]?peca(corta(330,300,i+5,2),C.mar,txt(String(i+1),165,206,150,{a:'middle',cor:'#c9b98f'})):peca(corta(330,300,i+5,2),[C.pap,'#f6dfa6','#c9dcb4'][i],
     [()=>lista(10,k=>t>d+.15+k*.06?em(42+(k%5)*62,116+(k/5|0)*98,`<circle cy="-18" r="17" fill="none" stroke="${C.azu}" stroke-width="5" stroke-dasharray="9 7"/><path d="M-26 34Q-24 4 0 4Q24 4 26 34Z" fill="none" stroke="${C.azu}" stroke-width="5" stroke-dasharray="9 7"/>`,0,.9):''),
      ()=>lista(7,k=>`<path d="M${24+k*42} 82h34v32h-34z" fill="${t>w+.3+k*.1?C.tom:C.pap}" stroke="${C.tin}" stroke-width="4"/>`)+(t>p?em(94,118,gente(t,CED,{boca:0},.600)):''),
      ()=>[0,1,2].map(k=>t>v+.2+k*.12?em([14,104,190][k],[136,96,136][k],gente(t+k,[CASA2.carol,NEIDE,PADARIA.padeiro][k],{boca:k%2?2:0},.560)):'').join('')][i]()+`<path d="M0 0H330V70H0Z" fill="${[C.ceu,C.am,C.fol][i]}"/>`+txt([L[1],L[2],'de verdade'][i],165,52,50,{a:'middle',cor:i===2?C.pap:C.tin})))).join('')
   +poeTira(t,q,L[0],92,280,62,-2,'cima',{cor:C.tom,tin:C.pap})
   +bota(t,{x,y:488+(t>v+.7?-Math.abs(Math.sin(t*8))*16:0),w:120,h:150,t0:s.c+.05,de:'esq',dur:.3,sd:3},()=>e2(agenda(t,C.ceu,{nome:'Dois',olha:1,boca:t>v+.6?1:0}),.480))
   +(t>v?em(960,60,placar(t,0,40,[[0,0,1],[1,0,1],[2,0,1],[3,0,1],[4,v+.5,1]])):''))},
// 7. fecho
fecho(areia,'exemplo',['Estrela',['teste',0]],[330,330,400],58,'lista',(t,o)=>bota(t,{x:470,y:430,w:210,h:170,g:-3,t0:o,de:'baixo',dur:.28,sd:5},()=>peca(corta(210,170,5,2),C.pap,lista(3,i=>em(34,38+i*46,O.estrela(15)+`<path d="M34 0H${150-i*18}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)))))];
CENAS['github-escolher'].vira={1:'corte',2:'corte',3:'corte',4:'dir',5:'baixo',6:'esq'};
capa('github-escolher',()=>palco()+cortina(),['Um projeto pronto',100,150,40,C.am,C.tin,-1.500],['em cinco olhadas',92,270,178,C.tom,C.pap,1.500],()=>em(220,330,agenda(1,C.am,{nome:'Um',fama:1}),-4)+em(860,330,agenda(1,C.ceu,{nome:'Dois',olha:-1}),4)+em(226,590,O.estrela(30))+em(452,350,O.estrela(26)));}
