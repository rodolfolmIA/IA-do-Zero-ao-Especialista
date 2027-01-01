// Muito além de guardar código: a pasta abre e vira uma casa, com quadro, robô e site, e uma corrente liga tudo.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const cara=(t,a,b,y,r,dx=0)=>O.olhos(t,a,b,y,r,dx,4)+`<path d="M${(a+b)/2-r*1.100} ${y+r*2.300}q${r*1.100} ${r*.9} ${r*2.200} 0" fill="none" stroke="${C.tin}" stroke-width="9" stroke-linecap="round"/>`,
 flor=(x,y,z,c)=>em(x,y,`<path d="M0 0V60" stroke="${C.fol}" stroke-width="9"/>`+[0,1,2,3,4].map(i=>`<ellipse cy="-20" rx="11" ry="18" fill="${c}" transform="rotate(${i*72})"/>`).join('')+`<circle r="9" fill="${C.am}"/>`,0,z),
 pagina=(w=330,h=250,sd=41)=>O.janela(w,h,{barra:C.fol,sd},`<path d="M4 4H${w-4}V${h*.5}H4Z" fill="#e3eef2"/><path d="M4 ${h*.48}H${w-4}V${h-54}H4Z" fill="#b9d09a"/>`+flor(w*.24,h*.38,1,C.tom)+flor(w*.5,h*.3,1.150,C.ros)+flor(w*.76,h*.38,1,C.azu)),
 TA=[['foto',C.am],['preço',C.ceu],['mapa',C.ros],['horário','#c9dcb4'],['cupom',C.mos]],
 ficha=(i,w=196,h=80,z=46)=>peca(corta(w,h,i+3,2),TA[i][1],txt(TA[i][0],w/2,h/2+z*.34,z,{a:'middle'})),
 elo=(x,y)=>`<rect x="${x-46}" y="${y-22}" width="92" height="44" rx="22" fill="none" stroke="#071315" stroke-opacity=".3" stroke-width="18" transform="translate(4 8)"/><rect x="${x-46}" y="${y-22}" width="92" height="44" rx="22" fill="none" stroke="${C.cin}" stroke-width="15"/>`;
CENAS['github-recursos-teoria']=[
// 1. a pasta que é uma casa
(t,s)=>{const L=s.d,p=s.q('pasta')-.35,d=s.q('dentro')-.25,q=s.q('quadro')-.35,r=s.q('robô')-.35,w=s.q('site')-.35,a=suave(lim((t-d)/.6)),sobe=(t0,y0,y1)=>mist(y0,y1,volta(lim((doze(t)-t0)/.45)));if(t>d)ev(d,'folha',.5);if(t>q)ev(q,'papel');if(t>r)ev(r,'papel');if(t>w)ev(w,'papel');
  return voo(t,[640,352,1.160],[d-.1,640,338,1.035,.9])(claro()+O.madeira(604)
   +recorta(`<path d="M340 226Q340 204 362 204H520L556 244H918Q940 244 940 266V588H340Z" fill="#d79f00"/>`)
   +(t>q?em(338,sobe(q,400,96),em(0,0,O.quadro(['a fazer','pronto'],226,260,32,[0,1,2].map(i=>em([24,24,126][i],[76,136,76][i],peca(corta(78,46,i+2,1),[C.am,C.ceu,C.ros][i],'',0))).join('')),-4,1.180)):'')
   +(t>r?em(548,sobe(r,380,64)+Math.sin(t*5)*3,e2(O.vigia(t,{cor:C.azu,olha:Math.sin(t*2)}),1.240)):'')
   +(t>w?em(754,sobe(w,400,90),em(0,0,pagina(280,270,42),4)):'')
   +em(0,a*66,recorta(`<path d="M${326-a*10} ${300+a*22}H${954+a*10}Q${n1(962+a*8)} ${300+a*22} 956 ${322+a*22}L940 588Q938 604 920 604H360Q342 604 340 588L${n1(322-a*8)} ${322+a*22}Q318 ${300+a*22} 326 ${300+a*22}Z" fill="${C.am}"/>`)+cara(t,576,704,436,31,t>d?Math.sin(t*2)*9:0))
   +poeTira(t,p,L[0],112,640,90,-2,'cima',{cor:C.tom,tin:C.pap,t1:d,para:'cima'}))},
// 2. a mesma tarefa em três desenhos
(t,s)=>{const L=s.d,i0=s.q('Issues')-.35,p=s.q('Projects')-.35,q=s.q('quadro')-.4,ta=s.q('tabela')-.4,li=s.q('linha')-.4,W=[196,196,300,150],
   pos=i=>[[[84,262,-5],[390,246,4],[712,268,-3],[216,412,5],[560,420,-4]][i],[104+[0,0,1,1,2][i]*372,[238,344,238,344,238][i],0],[118,182+i*78,0],[92+[0,2.100,3.400,6,7.500][i]*112,[238,310,382,238,344][i],0]],
   et=anda(t,[[q,0],[q+.45,1]])+anda(t,[[ta,0],[ta+.45,1]])+anda(t,[[li,0],[li+.45,1]]),k=Math.min(2,Math.floor(et)),f=et-k;[q,ta,li].forEach(x=>{if(t>x)ev(x+.1,'papel')});
  return voo(t,[470,320,1.090],[p-.1,640,344,1.035,.9])(areia()+O.madeira(618)
   +poeTira(t,i0,L[0],116,250,62,-2,'esq',{cor:C.tom,tin:C.pap,t1:q-.05,para:'cima'})+poeTira(t,p,L[1],116,930,62,2,'dir',{cor:C.azu,tin:C.pap,t1:q-.05,para:'cima'})
   +(t>q-.05?bota(t,{x:60,y:136,w:1160,h:420,t0:q-.1,de:'baixo',dur:.34,sd:5},()=>et<1.500?peca(corta(1160,420,5,2),C.mar,[0,1,2].map(i=>`<path d="M${18+i*378} 16h366v388h-366z" fill="${C.pap}"/><path d="M${18+i*378} 16h366v62h-366z" fill="${[C.tom,C.am,C.fol][i]}"/>`+txt(['a fazer','fazendo','pronto'][i],200+i*378,62,46,{a:'middle',cor:i===1?C.tin:C.pap})).join(''))
      :et<2.500?peca(corta(1160,420,6,2),C.pap,lista(6,i=>`<path d="M14 ${30+i*78}H1146" stroke="${C.cin}" stroke-width="4"/>`)+`<path d="M450 20V400M800 20V400" stroke="${C.cin}" stroke-width="4"/>`+lista(5,i=>`<circle cx="520" cy="${69+i*78}" r="20" fill="${[C.tom,C.am,C.fol,C.am,C.tom][i]}"/><path d="M560 ${69+i*78}h150" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/><path d="M840 ${69+i*78}h${[220,160,250,190,130][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`))
      :peca(corta(1160,420,7,2),C.pap,lista(9,i=>`<path d="M${46+i*130} 70V392" stroke="${C.cin}" stroke-width="4"/>`)+`<path d="M14 14H1146V66H14Z" fill="${C.azu}"/>`+['seg','ter','qua','qui','sex'].map((x,i)=>txt(x,120+i*230,54,42,{a:'middle',cor:C.pap})).join(''))):'')
   +TA.map((_,i)=>{const t0=i0+.1+i*.12,m=suave(lim((t-t0)/.35));if(t>t0)ev(t0+.2,'papel');const P=pos(i),a=k||m===1?P[k]:[mist(400+i*7,P[0][0],m),mist(300-i*9,P[0][1],m),mist((i-2)*3,P[0][2],m)],b=P[Math.min(3,k+1)],w=mist(W[k],[196,196,300,[330,240,400,260,250][i]][Math.min(3,k+1)],f),x=mist(a[0],b[0],f),y=mist(a[1],b[1],f)-Math.sin(f*3.1416)*40;return bota(t,{x,y,w,h:80,g:mist(a[2],b[2],f),t0:-9,sd:i+4},()=>ficha(i,Math.round(w),[80,80,66,62][Math.round(et)],[46,46,42,42][Math.round(et)]))}).join(''))},
// 3. o robô e o site
(t,s)=>{const L=s.d,ac=s.q('Actions')-.25,te=s.q('teste')-.3,hr=s.q('hora')-.4,pg=s.q('Pages')-.5,tr=s.q('transforma')-.2,st=s.q('site')-.35,v=(t-ac)*150,bt=t>hr&&t<hr+1.200;
  return esc()+voo(t,[500,344,1.080],[pg-.1,1490,344,1.060,1.100])(O.madeira(604)
   +em(0,0,bota(t,{x:60,y:220,w:300,h:346,t0:-9,sd:3},()=>e2(O.vigia(t,{cor:C.azu,olha:t>te&&t<hr?.9:Math.sin(t*2)*.6}),1.620)))
   +poeTira(t,ac,L[0],120,700,76,-2,'dir',{cor:C.am})
   +recorta(`<path d="M400 500H1000V540H400Z" fill="${C.tin}"/>`)+lista(9,i=>`<circle cx="${430+i*68}" cy="548" r="17" fill="${C.cin}"/><path d="M${430+i*68} 548l${n1(Math.cos(v/17+i)*13)} ${n1(Math.sin(v/17+i)*13)}" stroke="${C.tin}" stroke-width="5"/>`)
   +(t<hr+.2?lista(5,i=>{const x=980-((v*1.100+i*190)%950);return x>400&&x<960?em(x,404,peca(corta(84,96,i+2,1.600),C.pap,`<path d="M16 24h48M16 44h36" stroke="${C.cin}" stroke-width="9" stroke-linecap="round"/>`+(x<620&&t>te?`<path d="M20 68l14 14 30-30" stroke="${C.fol}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''))):''}):'')
   +(t>te&&t<hr+.1?`<path d="M340 330L620 404V500H430Z" fill="${C.am}" opacity=".28"/>`:'')
   +bota(t,{x:560,y:262+(bt?Math.sin(t*60)*4:0),w:230,h:230,t0:hr,de:'cima',dur:.3,sd:5},()=>em(115,115,O.relogio(7,115)))+(bt&&t>hr+.35?O.brilho(t,[[540,280,26],[810,280,30],[820,450,24]],C.am):'')
   +poeTira(t,pg,L[1],120,1490,76,2,'cima',{cor:C.fol,tin:C.pap})
   +[0,1,2].map(i=>t<tr+.55+i*.1?(t<tr+i*.1?bota(t,{x:1100+i*40,y:250+i*94,w:330,h:92,g:[-3,2,-2][i],t0:pg+.1+i*.1,de:'esq',dur:.28,sd:i+4},()=>O.arquivo(['texto','fotos','preços'][i],56,330,i+3,[C.pap,C.ceu,'#f6dfa6'][i])):salta(t,tr+i*.1,.5,[1100+i*40,250+i*94],[1640,340],90,()=>O.arquivo(['texto','fotos','preços'][i],56,330,i+3,[C.pap,C.ceu,'#f6dfa6'][i]),{z:.3,fica:0})):'').join('')
   +bota(t,{x:1500,y:226,w:440,h:350,g:1,t0:st,de:'perto',dur:.34,sd:8},()=>pagina(430,345,43))+(t>st+.2?O.brilho(t,[[1490,240,30],[1950,250,34],[1960,540,26]],C.am):''))},
// 4. a corrente
(t,s)=>{const L=s.d,c=s.q('corrente')-.4,i1=s.q('issue')-.4,p=s.q('pull')-.35,m=s.q('merge')-.35,r=s.q('robô')-.35,pu=s.q('publica')-.35,f=s.q('fecha')-.4,X=[70,560,1050,1470,1900],Q=[i1,p,m,r,pu];
  return rosa()+voo(t,[1150,330,.560],[i1-.25,330,330,1.120,.9],[p-.25,720,330,1.080,.8],[m-.2,1180,330,1.060,.7],[pu-.25,1700,330,1.060,.7],[f-.35,1150,330,.560,1.100])([0,1,2,3].map(i=>t>-1?em(X[i]+[400,400,310,306][i]+22,330,elo(0,0)+em(58,0,elo(0,0),0,1),0,1):'').join('')
   +X.map((x,i)=>t<Q[i]+.3?bota(t,{x:x+6,y:[190,190,250,190,180][i]+Math.sin(t*2+i)*9,w:[360,380,290,290,370][i],h:[270,270,130,300,290][i],g:[-2,1.500,-1,2,1][i],t0:-9,sd:i+2},()=>peca(corta([360,380,290,290,370][i],[270,270,130,300,290][i],i+3,2),C.mar,txt(String(i+1),[180,190,145,145,185][i],[180,180,98,190,190][i],130,{a:'middle',cor:'#c9b98f'}))):'').join('')+bota(t,{x:X[0],y:190,w:370,h:280,g:-2,t0:i1,de:'esq',dur:.3,sd:3},()=>peca(corta(370,280,5,2),t>f+.2?'#c9dcb4':C.am,txt(L[0],36,92,70)+`<path d="M36 130H300M36 172H240" stroke="#071315" stroke-opacity=".3" stroke-width="15" stroke-linecap="round"/>`+(t>f+.2?em(54,196,tira('fechada',62,C.fol,C.pap,4).s,-4):'')))
   +bota(t,{x:X[1],y:190,w:390,h:280,g:1.500,t0:p,de:'baixo',dur:.3,sd:4},()=>O.janela(390,280,{barra:C.azu,sd:44},txt(L[1],195,76,58,{a:'middle'})+`<path d="M30 110H360V150H30Z" fill="#f2b9ad"/><path d="M30 164H360V204H30Z" fill="#c9dcb4"/>`))
   +bota(t,{x:X[2],y:250,w:300,h:140,g:-1,t0:m,de:'cima',dur:.3,sd:5},()=>O.tecla('Merge',300,C.azu,t>m+.4&&t<m+.65,88))
   +bota(t,{x:X[3],y:176,w:300,h:340,t0:r,de:'baixo',dur:.3,sd:6},()=>e2(O.vigia(t,{cor:C.fol,olha:t>pu?1:-.6}),1.450))
   +bota(t,{x:X[4],y:180,w:380,h:300,g:1,t0:pu,de:'dir',dur:.3,sd:7},()=>pagina(380,300,45))+poeTira(t,pu+.25,L[3],78,X[4]+250,120,-4,'perto',{cor:C.tom,tin:C.pap})
   +(t>f?certo(t,f+.3,X[0]+380,190,90,{esp:34}):''))},
// 5. a vitrine e a casa trancada
(t,s)=>{const L=s.d,a=s.q('público',1)-.35,g=s.q('graça')-.45,b=s.q('privado',1)-.35,cv=s.q('convida')-.5,pg=s.q('pagos')-.4;
  return voo(t,[640,344,1.080],[a,372,330,1.160,.8],[b-.1,906,330,1.160,.9],[pg+.5,640,344,1.035,.9])(claro()+`<path d="M640-700H2800V1500H640Z" fill="#dcd3ea" opacity=".75"/>`+O.madeira(604)
   +poeTira(t,-9,L[0],100,330,92,-2,'cima',{cor:C.fol,tin:C.pap})+poeTira(t,-9,L[1],100,950,92,2,'cima',{cor:C.pet,tin:C.pap})
   +bota(t,{x:120,y:240,w:420,h:260,g:-1,t0:-9,sd:3},()=>pagina(420,260,46))+[0,1,2].map(i=>bota(t,{x:80+i*160,y:410,w:200,h:220,t0:a+.2+i*.13,de:'baixo',dur:.3,sd:i+4},()=>e2(O.costas(110,70,...[['#c98a5e','#3a2a20',{c:'cacho',b:C.ros}],['#8a5535','#1d120c',{c:'curto',b:C.am}],['#e6b08a','#8a3f1d',{c:'liso',b:C.azu}]][i],1),1))).join('')
   +bota(t,{x:440,y:214,w:230,h:120,g:6,t0:g,de:'perto',dur:.28,sd:8},()=>e2(O.etiqueta('grátis',C.am,52),1.200))
   +bota(t,{x:740,y:240,w:420,h:260,g:1,t0:-9,sd:5},()=>O.janela(420,260,{barra:C.pet,cor:'#d9d2c2',sd:47},em(130,-4,e2(O.tranca(t>cv+.5?1:0,C.am),1.650))))
   +bota(t,{x:690,y:404,w:200,h:220,t0:cv,de:'esq',dur:.3,sd:6},()=>e2(O.costas(110,70,'#a06a45','#2a1a12',{c:'coque',b:C.mos},1),1))+bota(t,{x:850,y:440,w:170,h:70,g:-20,t0:cv+.2,de:'baixo',dur:.3,sd:7},()=>O.chave(C.tom))
   +bota(t,{x:1080,y:330,w:130,h:170,t0:pg,de:'perto',dur:.28,sd:9},()=>em(10,150,O.moedas(4))))},
// 6. a senha que vazou
(t,s)=>{const L=s.d,v=s.q('Vazou')-.35,tr=s.q('Troque')-.35,pr=s.q('primeiro')-.3,ap=s.q('Apagar')-.3,nr=s.q('resolve')-.35,h=s.q('histórico')-.4,g=s.q('tudo')-.35;
  return esc()+voo(t,[520,320,1.110],[tr-.1,640,344,1.035,.8],[ap-.1,1620,340,1.060,1])(O.madeira(604)+em(1300,0,O.madeira(604))
   +bota(t,{x:70,y:220,w:420,h:330,g:-1.500,t0:-9,sd:3},()=>O.janela(420,330,{tit:'config',sd:48},`<path d="M30 40h250M30 84h180" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/><path d="M18 116H402V186H18Z" fill="${t>v?'#f2b9ad':C.pap}"/>`+txt('senha: 1234',34,170,54)+`<path d="M30 220h220" stroke="${C.cin}" stroke-width="15" stroke-linecap="round"/>`))
   +(t>v&&t<ap?em(0,0,lista(6,i=>{const q=(t*.8+i/6)%1;return`<path transform="translate(${190+i*46} ${n1(500+q*q*130)}) scale(${n1(1.200-q*.3)})" d="M0-22Q16 2 0 14Q-16 2 0-22Z" fill="${C.tom}"/>`})):'')
   +poeTira(t,v,L[0],92,420,76,-2,'cima',{cor:C.tom,tin:C.pap,t1:ap-.1,para:'esq'})
   +bota(t,{x:760,y:230,w:180,h:220,g:-4,t0:v+.3,t1:tr+.25,para:'baixo',de:'dir',dur:.3,sd:5},()=>e2(O.tranca(t<tr?1:0,C.cin),1.700))+xis(t,tr-.05,846,340,78,{esp:22,t1:tr+.4})
   +bota(t,{x:760,y:220,w:180,h:220,g:3,t0:tr+.4,t1:ap-.05,para:'esq',de:'cima',dur:.3,sd:6},()=>e2(O.tranca(0,C.am),1.800))+bota(t,{x:970,y:330,w:170,h:70,g:-12,t0:tr+.6,t1:ap-.05,para:'esq',de:'dir',dur:.3,sd:7},()=>e2(O.chave(C.am),1.350))+poeTira(t,pr,L[1],84,890,474,-2,'baixo',{cor:C.am,t1:ap-.1,para:'esq'})
   +em(980,0,bota(t,{x:830,y:400,w:170,h:190,t0:ap+.1,de:'baixo',dur:.3,sd:4},()=>e2(O.lixeira(),1.150))+salta(t,ap+.15,.6,[240,300],[862,430],200,()=>O.arquivo('config',48,250,4,C.pap),{gira:40,z:.35,fica:0})+(t>nr?txt('?',1060,340,150,{a:'middle',cor:C.am}):'')
     +O.via('M200 470H790',C.azu,suave(lim((t-h+.2)/.5)))+[0,1,2].map(i=>O.estacao(t,300+i*190,470,h+i*.12,[C.am,C.ceu,C.ros][i])).join('')
     +poeTira(t,h,L[2],96,470,80,-2,'cima',{cor:C.ceu})+bota(t,{x:220,y:226,w:360,h:190,g:-2,t0:h+.35,de:'perto',dur:.3,sd:8},()=>peca(corta(330,170,6,2),C.pap,`<path d="M16 50H314V124H16Z" fill="#f2b9ad"/>`+txt('senha: 1234',34,108,52)))+(t>g?em(anda(t,[[g,900],[g+.5,470]]),318,O.lupa(74,`<path d="M-90-90H90V90H-90Z" fill="#f2b9ad"/>`+txt('1234',0,24,64,{a:'middle',cor:C.ver}),'hist')):'')))},
// 7. fecho
fecho(verde,'teoria',['Robô','regra'],[330,380,400],58,'bagunçado',(t,o)=>[0,1,2,3].map(i=>bota(t,{x:430+i*56,y:468-(i%2)*34,w:170,h:80,g:[-14,9,-6,18][i],t0:o+i*.08,de:'cima',dur:.26,sd:i+5},()=>O.arquivo('',58,160,i+3,[C.pap,C.ceu,C.am,C.ros][i]))).join(''))];
CENAS['github-recursos-teoria'].vira={1:'baixo',2:'dir',3:'esq',4:'dir',5:'baixo',6:'esq'};
capa('github-recursos-teoria',()=>claro()+O.madeira(604),['Muito além de',108,60,30,C.am,C.tin,-1.500],['guardar código',108,300,166,C.tom,C.pap,1.500],()=>em(56,330,e2(O.pasta(C.am,cara(1,84,156,104,22,4),26),1.500),-3)+em(936,350,e2(O.vigia(1,{cor:C.azu,olha:-1}),1.150)));}
