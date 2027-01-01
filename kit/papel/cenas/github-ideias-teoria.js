// Não é só para programador: o GitHub parece um clube fechado. A corda cai, e a pasta prova o que serve e o que fica fora.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const pasta=(t,dx=0,b=0,cor=C.am)=>O.pasta(cor,O.olhos(t,84,156,106,21,dx,3)+[`<path d="M98 140q22 16 44 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`,`<ellipse cx="120" cy="150" rx="26" ry="20" fill="${C.tin}"/><ellipse cx="120" cy="160" rx="15" ry="8" fill="${C.tom}"/>`,`<path d="M98 154q22-16 44 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`][b],24),
 norma=(a,sd=5,w=250,h=170)=>peca(corta(w,h,sd,2),C.pap,`<path d="M24 34h${w-90}M24 68h${w-60}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`+a),
 // caracol que sobe a escada sem pressa
 caracol=(t,o=0)=>recorta(`<path d="M-8 96Q4 70 50 66H142Q170 66 174 26L198 30Q204 98 156 100H2Q-10 102-8 96Z" fill="${C.mos}"/><circle cx="78" cy="48" r="50" fill="${C.tom}"/><path d="M182 32L174 0M190 34L204 4" stroke="${C.mos}" stroke-width="8" stroke-linecap="round"/>`)+`<path d="M78 48m0 0a10 10 0 0 1 10 10a20 20 0 0 1-30-8a27 27 0 0 1 26-30a34 34 0 0 1 32 34" fill="none" stroke="${C.pap}" stroke-width="7" stroke-linecap="round"/><circle cx="173" cy="-3" r="11" fill="#fff"/><circle cx="205" cy="0" r="11" fill="#fff"/><circle cx="${176+o*3}" cy="-2" r="5" fill="${C.tin}"/><circle cx="${208+o*3}" cy="1" r="5" fill="${C.tin}"/><path d="M178 62q8 8 16 2" stroke="${C.tin}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 silo=()=>recorta(`<path d="M0 60Q0 0 55 0Q110 0 110 60V330H0Z" fill="${C.cin}"/><path d="M90 150L220 70L350 150V330H90Z" fill="${C.tom}"/><path d="M76 156L220 62L364 156L350 172L220 88L90 172Z" fill="${C.pap}"/>`)+`<path d="M0 110H90M0 170H90M0 230H90M0 290H90" stroke="#a49c8a" stroke-width="6"/><path d="M170 220H270V330H170Z" fill="${C.mae}" stroke="${C.pap}" stroke-width="7"/><path d="M170 220L270 330M270 220L170 330" stroke="${C.pap}" stroke-width="7"/>`;
CENAS['github-ideias-teoria']=[
// 1. o clube fechado
(t,s)=>{const L=s.d,m=s.q('muda')-.35,ap=s.q('aprovação')-.4,tb=s.q('também')-.4,sv=s.q('serve')-.3,q=suave(lim((t-tb)/.45)),T=s.q('texto')-.4;if(t>tb)ev(tb+.2,'clique',.5);
  return voo(t,[640,336,1.050],[T-.1,470,344,1.090,.8],[tb-.15,640,344,1.035,.7])(rosa()+O.madeira(604)
   +poeTira(t,-9,L[0],72,640,72,-1.500,'cima',{cor:C.pet,tin:C.pap,t1:sv-.1,para:'cima'})+poeTira(t,sv,'serve para você',100,640,70,-2,'perto',{cor:C.am})
   +em(446,236+(t>sv?-Math.abs(Math.sin((t-sv)*7))*16:0),e2(pasta(t,t>T&&t<tb?-7:0,t>sv?1:0),1.620))
   +bota(t,{x:60,y:300,w:240,h:310,t0:-9,sd:3},()=>gente(t,PADARIA.padeiro,{olha:1,boca:t>sv?2:3},1.020))+bota(t,{x:980,y:300,w:240,h:310,t0:-9,sd:4},()=>gente(t,NEIDE,{olha:-1,boca:t>sv?2:3},1.020))
   +recorta(`<path d="M310 330H334V604H310ZM946 330H970V604H946Z" fill="${C.mos}"/><circle cx="322" cy="322" r="22" fill="${C.am}"/><circle cx="958" cy="322" r="22" fill="${C.am}"/><path d="M288 590H356V606H288ZM924 590H992V606H924Z" fill="${C.mos}"/>`)
   +`<path d="M322 352Q${n1(mist(640,372,q))} ${n1(mist(560,600,q))} ${n1(mist(958,350,q))} ${n1(mist(352,598,q))}" fill="none" stroke="#071315" stroke-opacity=".25" stroke-width="26" stroke-linecap="round" transform="translate(4 9)"/><path d="M322 352Q${n1(mist(640,372,q))} ${n1(mist(560,600,q))} ${n1(mist(958,350,q))} ${n1(mist(352,598,q))}" fill="none" stroke="${C.ver}" stroke-width="24" stroke-linecap="round"/>`
   +bota(t,{x:196,y:322,w:300,h:250,g:-4,t0:T,de:'baixo',dur:.3,sd:5},()=>norma((t>m?em(18,84,tira('até 24 horas',42,C.am,C.tin,4).s,-1):txt('até 48 horas',24,134,44))+(t>ap?em(54,156,O.marcaCarimbo('aprovado',40,C.fol),-5):''),5,300,240))
   +(t>sv+.2?O.brilho(t,[[420,260,34],[870,250,38],[850,470,26]],C.am):''))},
// 2. a rua das três empresas
(t,s)=>{const L=s.d,g=s.q('Girassol')-.5,nm=s.q('norma')-.35,mu=s.q('muda')-.25,no=s.q('nome')-.35,v=s.q('clínica')-.55,vl=s.q('Vida')-.35,ch=s.q('chamado')-.35,vi=s.q('vira')-.25,pe=s.q('site')-.3,b=s.q('cooperativa')-.55,bs=s.q('Boa')-.35,cl=s.q('Claude')-.35,co=s.q('confere')-.3,eq=s.q('equipe')-.5,X=[0,1240,2480];
  return claro()+voo(t,[X[2]+620,344,1.035],[s.c+.1,620,344,1.035,2.200],[v,X[1]+620,344,1.035,.95],[b,X[2]+620,344,1.035,.95])(O.morros(540,'#a9c39a',4,5200,-700)+`<path d="M-600 560H4600V900H-600Z" fill="#8d8a82"/><path d="M-600 560H4600V576H-600Z" fill="${C.cin}"/>`
   +em(60,160,O.predio(C.am,4))+em(190,166,O.girassol(70),t*6)+em(X[1]+60,160,O.predio(C.ceu,4))+em(X[1]+190,150,recorta(`<circle r="58" fill="${C.pap}"/>`)+`<path d="M0 30C-44 2-30-34-2-14C26-34 42 2 0 30Z" fill="${C.ver}"/>`)+em(X[2]+20,232,silo())
   +poeTira(t,g,L[0],84,570,66,-2,'cima',{cor:C.tom,tin:C.pap})+poeTira(t,vl,L[1],84,X[1]+590,66,2,'cima',{cor:C.azu,tin:C.pap})+poeTira(t,bs,L[2],84,X[2]+610,66,-2,'cima',{cor:C.fol,tin:C.pap})
   // Girassol: a norma muda com nome
   +bota(t,{x:400,y:220,w:420,h:330,g:-1.500,t0:nm,de:'baixo',dur:.32,sd:5},()=>peca(corta(410,316,6,2),C.pap,`<path d="M0 0H410V74H0Z" fill="${C.mar}"/>`+txt('Norma 7',28,54,52)+`<path d="M28 112H360M28 226H300" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`+(t>mu+.3?em(20,136,tira('até 24 horas',54,C.am,C.tin,4).s,-1):txt('até 48 horas',28,188,56))+(t>mu?`<path d="M24 170h${n1(300*lim((t-mu)/.25))}" stroke="${C.ver}" stroke-width="${t>mu+.3?0:11}"/>`:'')))
   +bota(t,{x:880,y:318,w:240,h:280,t0:no-.15,de:'dir',dur:.32,sd:6},()=>gente(t,FAMILIA.ana,{boca:t>no+.3?2:0,olha:-1},.920))+poeTira(t,no+.1,'aprovou: Marta',58,880,492,-3,'perto',{cor:C.fol,tin:C.pap})
   // Vida Leve: o chamado vira uma mudança pequena
   +em(X[1],0,bota(t,{x:380,y:230,w:330,h:150,g:-3,t0:ch,de:'esq',dur:.3,sd:3},()=>O.recado(t,'Recepção','O telefone do site está errado.',340,{z:42}))+seta(t,vi,[690,420],[740,470],[796,440],{cor:C.tom,esp:18,ponta:38})
     +bota(t,{x:800,y:210,w:400,h:330,g:1.500,t0:vi+.15,de:'dir',dur:.32,sd:5},()=>O.janela(390,320,{tit:'site',barra:C.azu,sd:91},`<path d="M30 30H340M30 72H280M30 114H320" stroke="${C.cin}" stroke-width="16" stroke-linecap="round"/><path d="M0 166H390V254H0Z" fill="${t>pe?'#c9dcb4':'#f2b9ad'}"/>`+txt('tel.',26,226,46)+(t>pe?em(118,176,tira('certo',50,C.fol,C.pap,4).s,-2):txt('errado',118,226,50,{cor:C.ver}))))+certo(t,pe+.35,1130,470,56,{esp:24}))
   // Boa Safra: o Claude confere antes da equipe
   +em(X[2],0,bota(t,{x:430,y:226,w:380,h:250,g:-1,t0:cl,de:'baixo',dur:.3,sd:4},()=>O.difere('10 dias','30 dias',360,62,9))+(t>co?em(anda(t,[[co,820],[co+.5,490],[co+.55,490],[co+1.200,760],[co+1.300,500],[co+2,740]]),anda(t,[[co,160],[co+.5,290],[co+1.200,290],[co+1.300,390],[co+2,390]]),O.lupa(70,`<path d="M-80 0H80" stroke="${C.fol}" stroke-width="34" opacity=".5"/>`,'id2')):'')+poeTira(t,co+.2,'o Claude lê antes',50,620,484,-2,'baixo',{cor:C.am})
     +[0,1].map(i=>bota(t,{x:850+i*150,y:330,w:220,h:280,t0:eq+i*.13,de:'dir',dur:.32,sd:i+5},()=>gente(t+i,[TRES.joana,SONIA][i],{olha:-1,boca:i?0:2},.900))).join('')))},
// 3. o que a pasta come e o que ela recusa
(t,s)=>{const L=s.d,mp=s.q('muda')-.35,ap=s.q('aprovação')-.35,T=[s.q('Normas')-.3,s.q('textos')-.3,s.q('preços')-.55],m=s.q('mal')-.6,di=s.q('dia')-.35,pe=s.q('dado')-.35,ca=s.q('cadastro')-.35,f=s.q('fora')-.45,X=1280,come=T.some(h=>t>h+.5&&t<h+1),bate=[di+.75,pe+.75].some(h=>t>h&&t<h+.45),num=[18,17,23,21,16,25,19][Math.floor(t*5)%7];if(bate)ev(t<pe+.7?di+.75:pe+.75,'papel',.4);
  return voo(t,[640,344,1.050],[m,X+640,344,1.035,1])(verde()+`<path d="M1270-700H4200V1500H1270Z" fill="#efc9bd"/>`+O.madeira(604)+em(1500,0,O.madeira(604))
   +poeTira(t,s.c+.1,L[0],120,300,66,-2,'cima',{cor:C.fol,tin:C.pap})
   +em(760,anda(t,[[s.c,252],[s.c+1,252]])+(come?-14:0),e2(pasta(t,-6,t>T[0]&&t<T[2]+.9?come||T.some(h=>t>h&&t<=h+.5)?1:0:0),1.750))
   +bota(t,{x:150,y:262,w:400,h:260,g:-2,t0:mp,t1:T[0]-.1,para:'esq',de:'baixo',dur:.3,sd:5},()=>norma(em(20,92,tira('muda pouco',54,C.am,C.tin,4).s,-1)+(t>ap?em(112,172,O.marcaCarimbo('aprovado',46,C.fol),-5):''),6,390,262))
   +['Normas','Textos','Preços'].map((x,i)=>t<T[i]+.35?bota(t,{x:90+i*40,y:250+i*104,w:330,h:96,g:[-3,2,-2][i],t0:T[i],de:'esq',dur:.28,sd:i+3},()=>O.arquivo(x,58,320,i+3,[C.am,C.ceu,C.ros][i])):salta(t,T[i]+.35,.45,[90+i*40,250+i*104],[930,470],150,()=>O.arquivo(x,58,320,i+3,[C.am,C.ceu,C.ros][i]),{z:.2,fica:0,gira:-6})).join('')
   +[0,1,2].map(i=>t>T[i]+.9?certo(t,T[i]+.9,150+i*170,540,44,{esp:22}):'').join('')
   +poeTira(t,m+.1,L[1],120,X+290,66,2,'cima',{cor:C.ver,tin:C.pap})
   +em(X+(t>f?820:760)+(bate?Math.sin(t*44)*16:0),262,e2(pasta(t,-6,2),1.600))
   +[[di,3],[pe,4]].map(([h,sd],i)=>{const q=t-h-.45,vai=q<=0?0:q<.3?suave(q/.3):1-suave(lim((q-.3)/.4)),x=mist(X+90+i*60,X+520,vai),y=mist(244+i*184,310+i*60,vai)-Math.sin(vai*3.1416)*40;return bota(t,{x,y,w:330,h:170,g:i?3:-3,t0:h,t1:i?ca+1.100:f-.1,para:'esq',de:'esq',dur:.28,sd},()=>i?peca(corta(330,166,8,2),'#cfe2e8',em(16,18,gente(t,SONIA,{boca:3},.440))+txt('CPF',146,72,50)+`<path d="M146 104h150M146 134h110" stroke="${C.azu}" stroke-width="13" stroke-linecap="round"/>`):peca(corta(330,166,7,2),C.pap,txt('estoque',24,56,46)+txt(String(num),24,138,76,{cor:C.ver})+em(250,104,O.relogio((t*3)%12,48))))}).join('')
   +xis(t,di+1.100,X+255,332,64,{esp:22,t1:f-.1})+xis(t,pe+1.100,X+315,514,64,{esp:22,t1:ca+1.100})
   +bota(t,{x:X+150,y:318,w:420,h:280,t0:f-.1,de:'esq',dur:.32,sd:6},()=>e2(O.cofre(t>f+.3?120*suave(lim((t-f-.3)/.4)):0),1.150)+em(36,54,tira('clientes',52,C.am,C.tin,5).s,-3))+poeTira(t,f+.25,'fica fora',92,X+420,216,-3,'perto',{cor:C.tom,tin:C.pap}))},
// 4. um assunto por pedido: a barra de altura
(t,s)=>{const L=s.d,u=s.q('um')-.35,tr=s.q('Trocar')-.5,sm=s.q('sim')-.25,me=s.q('Melhorar')-.5,na=s.q('não')-.3,bt=me+1,x1=anda(t,[[tr,-260],[tr+.6,120],[sm-.2,560],[sm+.5,1000],[me+.1,1000],[me+.8,1400]]),x2=t<bt?mist(-520,148,suave(lim((t-me)/1))):148-Math.abs(Math.sin((t-bt)*8))*Math.max(0,26-(t-bt)*16),v=(t-s.c)*130,cx=t>bt&&t<bt+.5?Math.sin(t*60)*5:0;if(t>bt)ev(bt,'carimbo',.5);
  return areia()+voo(t,[600,340,1.060],[u+.9,640,344,1.035,.7])(O.morros(566,'#cdb98a',5,2600,-500)
   +recorta(`<path d="M-300 560H1700V598H-300Z" fill="${C.tin}"/>`)+lista(26,i=>`<circle cx="${-260+i*74}" cy="606" r="17" fill="${C.cin}"/><path d="M${-260+i*74} 606l${n1(Math.cos(v/17)*13)} ${n1(Math.sin(v/17)*13)}" stroke="${C.tin}" stroke-width="5"/>`)
   +recorta(`<path d="M640 190H668V560H640Z" fill="#8d8a82"/>`)
   +[0,1,2].map(i=>{const x=-130-i*250+(t-s.c)*640;return x>-200&&x<1400?em(x,446,e2(O.caixa('',[C.am,C.ceu,C.ros][i],30,[C.mos,'#7fb0b8','#d99a86'][i]),.880)):''}).join('')+em(x1,398,e2(O.caixa('telefone',C.fol,31,'#466043'),1.250))+em(x2,178,e2(O.caixa('o site inteiro',C.mad,20),2.950))
   +em(cx,0,recorta(`<path d="M600 196H708V384H600Z" fill="${C.am}"/>`)+`<clipPath id="barra1"><path d="M600 196H708V384H600Z"/></clipPath><g clip-path="url(#barra1)">`+lista(6,i=>`<path d="M600 ${216+i*56}l108-56v28l-108 56z" fill="${C.tin}"/>`)+'</g>')
   +poeTira(t,u,L[0],82,640,62,-1.500,'cima',{cor:C.tom,tin:C.pap})
   +certo(t,sm+.35,1060,300,90,{esp:34})+xis(t,na,390,300,96,{esp:32}))},
// 5. a escada do caracol
(t,s)=>{const L=s.d,d=s.q('devagar')-.4,T=[s.q('leem')-.75,s.q('propõem')-.45,s.q('automatize')-.45],va=s.q('várias')-.35,q=T.map(h=>volta(lim((t-h)/.4))),Y=[486,384,282],X=[360,660,960],cx=anda(t,[[s.c-.3,-60],[T[0]+.1,80],[T[0]+1.100,X[0]-100],[T[1]+.2,X[0]-70],[T[1]+1.100,X[1]-90],[T[2]+.2,X[1]-70],[T[2]+1.600,X[2]-90]]),cy=anda(t,[[T[0]+.2,500],[T[0]+.7,Y[0]-98],[T[1]+.3,Y[0]-98],[T[1]+.8,Y[1]-98],[T[2]+.3,Y[1]-98],[T[2]+1,Y[2]-98]]);
  return claro()+voo(t,[500,360,1.100],[T[1]-.1,700,350,1.060,.9],[T[2]+.2,690,344,1.035,.9])(O.madeira(600)
   +q.map((k,i)=>k>.01?em(X[i]-150,600-(600-Y[i])*k,peca(corta(306,Math.round((604-Y[i])*Math.max(.05,k)),i+51,1.600,40),[C.ceu,C.am,C.fol][i],'')):'').join('')
   +T.map((h,i)=>t>h+.25?poeTira(t,h+.25,L[i],[62,56,48][i],X[i]+2,[522,452,390][i],[-2,2,-1.500][i],'perto',{cor:C.pap}):'').join('')
   +poeTira(t,d,'devagar',100,330,80,-3,'esq',{cor:C.tom,tin:C.pap,t1:T[1]-.1,para:'cima'})
   +em(cx,cy+Math.sin(t*6)*2,caracol(t,1))
   +(t>va?lista(5,i=>{const h=va+i*.13;return t>h?em(810+i*72,96,`<circle r="${n1(30*volta(lim((t-h)/.25)))}" fill="${C.fol}" stroke="${C.pap}" stroke-width="6"/>`+(t>h+.12?`<path d="M-13 0l10 12 18-22" stroke="${C.pap}" stroke-width="8" fill="none" stroke-linecap="round"/>`:'')):''}):''))},
// 6. fecho
fecho(areia,'teoria',['assunto','nenhum'],[376,262,334],54,'trinta',(t,o)=>[0,1,2].map(i=>bota(t,{x:440+i*26,y:462-i*16,w:280,h:120,g:[-7,4,-2][i],t0:o+i*.1,de:'baixo',dur:.26,sd:i+4},()=>i<2?peca(corta(270,110,i+4,2),[C.ceu,C.ros][i],''):peca(corta(270,110,6,2),C.am,txt('36 pedidos',135,72,48,{a:'middle'})))).join(''))];
CENAS['github-ideias-teoria'].vira={1:'dir',2:'baixo',3:'esq',4:'dir',5:'baixo'};
capa('github-ideias-teoria',()=>rosa()+O.madeira(604),['GitHub não é só',104,80,30,C.am,C.tin,-1.500],['para programador',100,270,166,C.pet,C.pap,1.500],()=>em(64,340,e2(pasta(1,5,1),1.560),-3)+em(930,318,quem(1,'teoria',1.060)));}
