// Vinte e duas normas e uma auditoria: uma lupa pergunta "quem aprovou?" até o relatório responder sozinho.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const AUD={pele:'#d9a27a',cabelo:'#2a1a12',tipo:'chanel',roupa:C.tin,gola:C.pap,oculos:1},MARTA=FAMILIA.ana,
 folha=(s,w=150,h=190,sd=5,cor=C.pap)=>peca(corta(w,h,sd,1.800),cor,txt(s,16,40,30)+lista(5,i=>`<path d="M16 ${66+i*23}h${[118,96,110,84,104][(i+sd)%5]*w/150}" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`)),
 // máquina que troca o papel enfeitado por texto simples
 troca=(t,on)=>recorta(`<path d="M30 40H270L300 90V300H0V90Z" fill="${C.pet}"/><path d="M50 0H250L270 42H30Z" fill="${C.cin}"/><path d="M296 190H350V270H296Z" fill="${C.cin}"/>`)+`<path d="M62 14H238L246 30H54Z" fill="${C.tin}"/><circle cx="150" cy="176" r="70" fill="${C.pap}"/>`+em(150,176,em(-55,-55,O.ferramenta('engrenagem',1.100)),on?t*120:0)+[0,1,2].map(i=>`<circle cx="${44+i*30}" cy="272" r="10" fill="${on&&Math.floor(t*6)%3===i?C.am:'#5b6d76'}"/>`).join(''),
 quadro=(k,sd)=>peca(corta(210,180,sd,1.800),C.pap,`<path d="M14 14H196V150H14Z" fill="${k?'#f6dfa6':'#cfe2e8'}"/>`+(k?`<path d="M34 150V104H66V150ZM80 150V74H112V150ZM126 150V50H158V150Z" fill="${C.tom}"/>`:`<path d="M14 150L72 76L112 120L146 88L196 150Z" fill="${C.fol}"/><circle cx="150" cy="48" r="20" fill="${C.am}"/>`));
CENAS['github-ideias-exemplo']=[
// 1. as normas, a pergunta e a torre de e-mails
(t,s)=>{const L=s.d,a=s.q('auditoria')-.45,q=s.q('quem')-.35,p=s.q('pilha')-.7,sa=s.q('sair')-.35,n=Math.max(0,Math.min(22,Math.floor((t-s.c-.15)/.05)));
  return voo(t,[430,344,1.120],[a-.1,700,344,1.040,.8],[p-.1,640,344,1.035,.8])(areia()+O.madeira(604)
   +lista(n,i=>{const k=s.c+.15+i*.05;return bota(t,{x:60+(i%11)*46,y:226+(i/11|0)*150,w:150,h:190,g:(i%11-5)*2.200,t0:k,de:'cima',dur:.2,sd:i%6+2,mudo:i%3},()=>folha(String(i+1),150,190,i%6+2,[C.pap,'#efe6d3',C.mar][i%3]))})
   +poeTira(t,s.q('normas')-.4,L[0],104,372,72,-3,'perto',{cor:C.am})
   +bota(t,{x:840,y:270,w:280,h:340,t0:a,t1:sa-.3,para:'dir',de:'dir',dur:.34,sd:5},()=>gente(t,AUD,{olha:-1,boca:t>q?2:3},1.120))+(t>a+.3&&t<sa-.1?em(anda(t,[[a+.3,1000],[q,700],[q+1.500,560],[p,640]])+Math.sin(t*2)*26,anda(t,[[a+.3,560],[q,400],[p,460]]),O.lupa(76,txt('?',0,38,110,{a:'middle',cor:C.ver}),'au')):'')
   +poeTira(t,q,L[1],80,922,78,2,'cima',{cor:C.tom,tin:C.pap,t1:p+.4,para:'cima'})
   +(t>sa?bota(t,{x:480,y:anda(t,[[sa,560],[sa+.4,96]]),w:310,h:330,t0:sa-.1,de:'baixo',dur:.2,sd:6},()=>quem(t,'exemplo',1.060)):'')
   +lista(30,i=>{const c=i%5,l=i/5|0,k=p+i*.045;return bota(t,{x:250+c*152+(l%2)*34+((i*37)%18)-9,y:504-l*66,w:180,h:120,g:((i*53)%17)-8,t0:k,t1:l>3&&c>0&&c<4?sa-.1:1e9,para:'cima',de:'cima',dur:.2,sd:i%7,mudo:i%4},()=>O.envelope([C.pap,'#f6dfa6','#cfe2e8'][i%3],1.160))}))},
// 2. uma norma só na máquina, e o que não coube
(t,s)=>{const L=s.d,u=s.q('uma')-.35,tx=s.q('texto')-.45,np=s.q('nenhuma')-.35,av=s.q('avisou')-.35,i2=s.q('duas')-.35,cm=s.q('comentário')-.35,ou=s.q('outras')-.45,X=1290,on=t>u+.7&&t<av;
  return voo(t,[560,344,1.080],[tx,680,344,1.040,.8],[av-.1,X+620,344,1.035,1])(claro()+O.madeira(604)+em(1500,0,O.madeira(604))
   +(t<u+.9?bota(t,{x:anda(t,[[u,90],[u+.5,470]]),y:anda(t,[[u,300],[u+.3,70],[u+.5,90],[u+.85,262]]),w:190,h:230,g:anda(t,[[u,-5],[u+.5,0]]),t0:-9,sd:5},()=>folha('Norma 1',190,230,5)+em(110,150,e2(quadro(0,4),.320))):'')
   +bota(t,{x:430,y:286+(on?Math.sin(t*50)*2:0),w:350,h:320,t0:-9,sd:4},()=>troca(t,on))+poeTira(t,u,L[0],78,372,76,-3,'cima',{cor:C.am})
   +bota(t,{x:mist(700,820,suave(lim((t-tx)/.5))),y:130,w:400,h:440,g:1.500,t0:tx,de:'esq',dur:.34,sd:6},()=>peca(corta(390,430,7,2),C.pap,`<path d="M0 0H390V72H0Z" fill="${C.fol}"/>`+txt('norma-1.md',24,52,48,{cor:C.pap})+lista(7,i=>`<path d="M28 ${112+i*42}h${n1([320,290,330,240,310,280,180][i]*lim((t-tx-.3-i*.16)/.2)+.1)}" stroke="${C.azu}" stroke-opacity=".5" stroke-width="15" stroke-linecap="round"/>`)))
   +poeTira(t,np,'nenhuma palavra mudou',50,962,482,-3,'perto',{cor:C.tom,tin:C.pap})
   // o que ficou de fora
   +em(X,0,poeTira(t,av,'não coube',92,330,68,-2,'cima',{cor:C.pet,tin:C.pap})+[[84,i2],[312,i2+.16],[624,cm]].map(([x,h],i)=>t>av+.15+i*.12&&t<h+.3?`<path d="M${x} 236h${i===2?300:214}v200h-${i===2?300:214}z" fill="none" stroke="${C.pet}" stroke-opacity=".5" stroke-width="7" stroke-dasharray="20 15"/>`:'').join('')+[0,1].map(i=>bota(t,{x:80+i*228,y:220+i*16,w:260,h:230,g:[-5,4][i],t0:i2+i*.16,de:'cima',dur:.3,sd:i+4},()=>e2(quadro(i,i+4),1.160))).join('')+poeTira(t,i2+.35,L[1],70,306,470,-2,'baixo',{cor:C.am})
     +bota(t,{x:616,y:222,w:330,h:200,t0:cm,de:'cima',dur:.3,sd:7},()=>O.balao('Ver com a Marta?',330,54,C.ros,C.tin,'esq'))+poeTira(t,cm+.2,L[2],62,776,472,2,'baixo',{cor:C.tom,tin:C.pap})
     +(t>ou-.1?lista(12,i=>bota(t,{x:996+i*4,y:350-i*12,w:190,h:230,g:(i%3-1)*3,t0:ou+i*.04,de:'dir',dur:.24,sd:i%5+2,mudo:i%3},()=>folha('',186,240,i%5+2,i%2?C.pap:'#efe6d3'))):'')+poeTira(t,ou+.45,'mais 21',66,1092,404,-4,'perto',{cor:C.fol,tin:C.pap})))},
// 3. cada pasta com dono, e o sino que chama sozinho
(t,s)=>{const L=s.d,T=[s.q('Marta')-.35,s.q('Paulo')-.35,s.q('Renata')-.35],ar=s.q('arquivo')-.35,ch=s.q('chama')-.3,ng=s.q('ninguém')-.3,X=[70,460,850],G=[MARTA,GIRASSOL.paulo,GIRASSOL.renata],C3=[C.am,C.ceu,C.ros],cai=[ng+.05,ar,ng+.4],toca=i=>t>cai[i]+.5&&t<cai[i]+1.700;
  return voo(t,[570,350,1.070],[T[1]-.1,640,344,1.050,.7],[T[2]-.1,690,344,1.050,.7],[ar-.1,640,344,1.035,.7])(verde()+O.madeira(604)
   +G.map((g,i)=>bota(t,{x:X[i]+46,y:(toca(i)?-Math.abs(Math.sin(t*9))*12:0)+190,w:260,h:300,t0:T[i],de:'baixo',dur:.34,sd:i+4},()=>gente(t,g,{boca:toca(i)?2:0},1.040))).join('')
   +X.map((x,i)=>em(x,370,e2(O.pasta(C3[i],txt(L[i],120,134,46,{a:'middle'}),24),1.420))).join('')
   +T.map((h,i)=>poeTira(t,h+.1,['Marta','Paulo','Renata'][i],76,X[i]+172,66,[-3,2,-2][i],'cima',{cor:C.pet,tin:C.pap})).join('')
   +cai.map((h,i)=>salta(t,h,.5,[X[i]+(i-1)*-160+60,-160],[X[i]+130,350],60,()=>O.arquivo('mudança',34,200,i+3,C.pap),{gira:30,z:.5,fica:0})).join('')
   +cai.map((h,i)=>t>h+.3?bota(t,{x:X[i]+264,y:200,w:120,h:130,t0:h+.3,de:'perto',dur:.24,sd:i+2},()=>O.sino(C.am,toca(i)?Math.sin(t*26)*20:0)):'').join(''))},
// 4. nove, uma, nenhuma
(t,s)=>{const L=s.d,T=[s.q('nove')-.35,s.q('uma')-.35,s.q('nenhuma')-.35],ex=s.q('exemplo')-.5,cm=s.q('caminho')-.35,X=[200,600,1000],N=[9,1,0];
  return rosa()+voo(t,[610,352,1.060],[T[1]-.3,640,344,1.035,.8])(O.madeira(618)+`<path d="M60 530H1230" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`
   +[L[0],L[1],L[2]].map((x,i)=>txt(x,X[i],588,56,{a:'middle'})).join('')
   +X.map((x,i)=>lista(N[i],k=>{const h=T[i]+k*.085;return bota(t,{x:x-82,y:490-k*38,w:164,h:36,g:(k%3-1)*.800,t0:h,de:'cima',dur:.16,sd:k%4+2,mudo:k%2},()=>peca(corta(164,36,k%4+2,1.400),k%2?C.ver:C.tom,''))})).join('')
   +T.map((h,i)=>t>h?em(X[i]+(i?0:150),[300,470,500][i],txt(String(i?N[i]:Math.min(9,Math.floor((t-h)/.085)+1)),0,0,[190,190,250][i],{a:'middle',cor:i===2?C.fol:C.tin}),0,Math.max(.1,volta(lim((t-h)/.3)))):'').join('')
   +poeTira(t,s.q('sem')-.35,L[3],76,830,64,-2,'dir',{cor:C.tom,tin:C.pap})+poeTira(t,ex,'números de exemplo',52,800,190,2,'baixo',{cor:C.pap})
   +(t>cm?seta(t,cm,[400,250],[660,300],[880,410],{cor:C.fol,esp:24,ponta:50}):'')+(t>T[2]+.5?O.brilho(t,[[880,330,30],[1120,320,36],[1130,500,26]],C.am):''))},
// 5. o relatório, com a linha que importa no alto
(t,s)=>{const L=s.d,cc=s.q('pedido')-.45,T=[s.q('mudou')-.45,s.q('propôs')-.45,s.q('aprovou')-.45,s.q('período')-.5],sm=s.q('sem')-.35,tp=s.q('topo')-.35,k=suave(lim((t-tp)/.4)),Y=i=>150+i*84+k*94;if(t>tp)ev(tp+.3,'carimbo',.5);
  return esc()+voo(t,[420,340,1.100],[T[0]-.2,660,344,1.040,.8])(O.madeira(604)
   +bota(t,{x:60,y:210,w:440,h:250,g:-1,t0:-9,sd:3},()=>em(0,0,O.terminal(t,['> relatório da'.slice(0,Math.max(2,Math.ceil((t-cc+.9)*16))),t>cc?'  auditoria'.slice(0,Math.ceil((t-cc)*16)):''],280,160),0,1.560))
   +bota(t,{x:620,y:286,w:300,h:330,t0:-9,t1:T[0]-.3,para:'dir',sd:5},()=>quem(t,'exemplo',1.050))+bota(t,{x:560,y:60,w:650,h:540,g:1,t0:T[0]-.25,de:'baixo',dur:.36,sd:6},()=>peca(corta(640,530,7,2),C.pap,`<path d="M0 0H640V76H0Z" fill="${C.am}"/>`+txt('Relatório',30,56,56)+[L[0],L[1],L[2],'o período'].map((x,i)=>t>T[i]?em(0,Y(i)-60,`<circle cx="56" cy="38" r="21" fill="${[C.ceu,C.ros,C.fol,C.mos][i]}"/>`+txt(x,98,58,58)):'').join('')))
   +(t>sm?em(mist(720,606,k),mist(520,158,k),tira(L[3],mist(64,76,k),C.ver,C.pap,6).s,mist(-4,-1,k)):''))},
// 6. fecho
fecho(areia,'exemplo',[['Dê',0],'peça'],[286,296,420],54,'escolha',(t,o)=>[0,1,2].map(i=>bota(t,{x:430+i*108,y:456-(i%2)*18,w:110,h:130,g:[-6,3,-3][i],t0:o+i*.13,de:'baixo',dur:.26,sd:i+4},()=>peca(corta(100,126,i+4,1.800),[C.am,C.ceu,C.tom][i],txt(String(i+1),50,94,86,{a:'middle',cor:i===2?C.pap:C.tin})))).join(''))];
CENAS['github-ideias-exemplo'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo'};
capa('github-ideias-exemplo',()=>areia()+O.madeira(604),['22 normas',124,100,30,C.am,C.tin,-1.500],['uma auditoria',112,290,176,C.tom,C.pap,1.500],()=>lista(7,i=>em(70+i*36,360+(i%2)*14,folha(String(i+1),150,190,i%6+2,[C.pap,'#efe6d3',C.mar][i%3]),(i-3)*5))+em(250,520,O.lupa(64,txt('?',0,34,96,{a:'middle',cor:C.ver}),'cp'))+em(900,324,quem(1,'exemplo',1.060)));}
