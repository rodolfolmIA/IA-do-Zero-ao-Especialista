// A primeira mudança, só pelo navegador: o caminhão corre, o site dorme com o prazo velho, e a regra tem um buraco que o remendo fecha.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#efc9bd',pontos('#e5b9ab',-60,-60,44,32,21,8)),verde=()=>fundo('#d3dfc2',pontos('#c3d2af',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),e2=(s,z)=>em(0,0,s,0,z),RS='R$\u00a0',
 // valor que anda por marcas de tempo: [[hora, valor], …]
 anda=(t,k)=>{let v=k[0][1];for(let i=1;i<k.length;i++){const[a,x]=k[i-1],[b,y]=k[i];if(t>=b)v=y;else{if(t>a)v=mist(x,y,suave((t-a)/(b-a)));break}}return v},
 gente=(t,q,o={},z=1)=>e2(O.gente({...q,pisca:pisca(t),...o}),z),
 quem=(t,k,z=1)=>em(0,0,busto(k,t,fala(t)),0,z),
 fecho=(bg,k,q,X,z,v,obj)=>(t,s)=>{const h=[s.c+.1,s.q(...[].concat(q[0]))-.35,s.q(...[].concat(q[1]))-.35],o=s.q(...[].concat(v))-.5;return voo(t,[600,344,1.045],[o-.2,660,344,1.030,.9])(bg()+O.madeira(604)+s.d.map((x,i)=>t>h[i]?poeTira(t,h[i],x,z,X[i],92+i*116,[-2,1.500,-1][i],'esq',{cor:[C.ceu,C.am,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')+bota(t,{x:830,y:236,w:330,h:370,t0:s.c+.05,de:'dir',dur:.38,sd:6},()=>em(0,0,busto(k,t,fala(t)),0,1.160))+(t>o?obj(t,o,s):''))},
 capa=(id,bg,a,b,x,cena=0)=>{CENAS[id].capa={cena,t:s=>s.fim-.2,fundo:bg,x:()=>x()+[a,b].map(([s,z,X,y,cor,tin,g],i)=>em(X,y,tira(s,z,cor,tin,i*2+4).s,g)).join('')}};
const VA=['#ecb48c',C.azu],RE=GIRASSOL.renata,
 site=(t,v,{dorme=0,w=400,h=300,sd=21,k=1,cor=C.tin,barra=C.fol}={})=>O.janela(w,h,{end:'girassol',barra,sd},txt('Entrega na capital',w/2,h*.155,w*.098,{a:'middle'})+em(w/2,h*.47,txt(v,0,0,Math.round(w*.235),{a:'middle',cor}),0,k)+O.olhos(t,w/2-36,w/2+36,h*.6,18,0,4,C.tin,dorme)+`<path d="M${w/2-15} ${h*.71}q15 ${dorme?2:13} 30 0" fill="none" stroke="${C.tin}" stroke-width="7" stroke-linecap="round"/>`),
 zzz=(t,x,y,cor=C.azu)=>lista(3,i=>{const q=(t*.45+i/3)%1;return txt('z',x+q*60,y-q*86,Math.round(40+q*34),{cor})}),
 carga=()=>em(104,92,O.girassol(66))+txt('Girassol',182,112,56),
 furo=(x,y,r)=>em(x,y,`<path d="${roda(r+9,5,7,14)}" fill="${C.pap}"/><path d="${roda(r,5,6,14)}" fill="${C.tin}"/><path d="M${-r*.8} ${-r*.3}Q0 ${-r*1.050} ${r*.8} ${-r*.3}" fill="none" stroke="#000" stroke-width="9" opacity=".5"/>`),
 regra=(t,a,b)=>O.difere(t>a?'48 horas':'',t>b?'até as 11h: 24 horas':'',820,66);
CENAS['github-exemplo']=[
// 1. o caminhão corre, e o site ficou para trás
(t,s)=>{const L=s.d,a=s.q('quarenta')-.35,b=s.q('vinte')-.35,c=s.q('site')-.5,d=s.q('quarenta',1)-.25,e=s.q('instalar')-.55,v=780,F=(c-s.c+1)*v,q=lim((t-c)/.7),D=t<c?(t-s.c+1)*v:F+v*.7*(q-q*q/2),x=anda(t,[[s.c-.5,-300],[s.c+.7,70],[c,70],[c+.8,26]]);
  return voo(t,[520,344,1.120],[c-.1,640,344,1.035,.9])(claro()+em(-D*.1,0,O.morros(440,'#a9c39a',3,4400,-500))+em(1150-D*.05,150,O.sol(56,C.am))+O.pista(486,3200,-D)
   +(t<c+.3?lista(5,i=>{const k=((D*.9+i*330)%1700);return`<path d="M${n1(1500-k)} ${250+i*46}h${90+i*18}" stroke="${C.pap}" stroke-width="9" stroke-linecap="round"/>`}):'')
   +em(x,246+Math.sin(t*24)*(t<c?2.200:0),e2(O.caminhao(D*1.364,carga()),.920),t>c&&t<c+.5?-1.500:0)
   +poeTira(t,a,L[0],100,360,92,-2,'cima',{cor:C.ceu,t1:b,para:'esq'})+(t<b+.3?risca(t,b-.2,.2,[[150,168],[360,148],[570,164]],{cor:C.ver,esp:15}):'')+poeTira(t,b,L[1],122,370,84,-2,'dir',{cor:C.tom,tin:C.pap,t1:e-.1,para:'cima'})
   +bota(t,{x:726,y:88,w:470,h:350,g:1.200,t0:c,de:'dir',dur:.34,sd:7},()=>site(t,'48 horas',{w:470,h:350,k:1+.18*Math.sin(3.1416*lim((t-d)/.45)),cor:t>d?C.ver:C.tin}))+risca(t,d+.1,.5,laco(961,264,212,70,3),{cor:C.ver,esp:12})
   +poeTira(t,e,L[2],68,372,92,-2,'esq',{cor:C.am}))},
// 2. o lápis, o botão e a cópia
(t,s)=>{const L=s.d,lp=s.q('lápis')-.1,tr=s.q('Troco')-.15,fr=s.q('frase')-.2,cm=s.q('clico',1)-.3,pr=s.q('changes')+.1,es=s.q('escolho')-.3,br=s.q('branch')-.35,sn=s.q('site',1)-.35,N=s.q('percebe')-.2;
  return esc()+voo(t,[470,330,1.140],[cm-.2,520,350,1.100,.7],[es,1296,352,.930,1.200])(
   (t>es-.1?O.via('M780 190H2200',C.tom,suave(lim((t-es)/.7)))+O.via('M940 190C1040 190 990 486 1110 486H1400',C.azu,suave(lim((t-br)/.6)))+O.estacao(t,940,190,es+.25,C.am):'')
   +bota(t,{x:56,y:84,w:780,h:470,g:-.5,t0:-9,sd:4},()=>O.janela(780,470,{end:'github.com',sd:12},txt('prazos.md',32,66,54,{cor:C.azu})+em(638,12,peca(corta(112,86,5,1.500),t>lp?C.am:C.mar,em(20,6,O.ferramenta('lapis',.740))))+`<path d="M30 112H750" stroke="${C.cin}" stroke-width="7"/>`+txt('Entrega na capital em até',34,182,50)+txt('48 horas',34,312,124,{cor:t>tr?C.cin:C.tin})+risca(t,tr,.3,[[36,276],[240,262],[500,284]],{cor:C.ver,esp:17})))
   +poeTira(t,fr,'24 horas',108,400,338,-3,'perto',{cor:C.am})
   +poeTira(t,lp-.02,L[0],62,630,246,2,'dir',{cor:C.ceu,t1:tr-.1})+bota(t,{x:t>lp-.1&&t<lp+.1?736:766,y:142,w:300,h:150,t0:lp-.5,t1:tr-.05,para:'dir',de:'dir',dur:.3,sd:3},()=>O.dedo(...VA))
   +bota(t,{x:330,y:482,w:460,h:84,g:-1,t0:cm,de:'baixo',dur:.28,sd:6},()=>O.tecla(L[1],460,C.fol,t>pr&&t<pr+.3,58))+bota(t,{x:t>pr-.06&&t<pr+.24?736:772,y:486,w:300,h:150,t0:cm+.15,t1:es+.1,para:'baixo',de:'dir',dur:.3,sd:5},()=>O.dedo(...VA))
   +bota(t,{x:1560,y:56,w:380,h:290,g:1,t0:es+.2,de:'cima',dur:.34,sd:7},()=>site(t,'48 horas',{w:380,h:290,dorme:1}))+(t>es+.7?zzz(t,1476,170,C.pap):'')+poeTira(t,sn,'no ar',54,1862,322,-2,'baixo',{cor:C.fol,tin:C.pap})
   +salta(t,br+.35,.5,[420,340],[1400,392],140,()=>O.janela(380,230,{barra:C.azu,sd:22},txt('24 horas',190,122,84,{a:'middle'})),{g:-1.200})+poeTira(t,br,L[2],70,1076,548,-2,'esq',{cor:C.azu,tin:C.pap}))},
// 3. a mensagem que ajuda quem ler depois
(t,s)=>{const L=s.d,a=s.q('Ajustes')-.35,n=s.q('nada')-.25,m=s.q('Muda')-.2,aj=s.q('ajuda')-.45,an=s.q('ano')-.6,M=['Muda o prazo da capital','para 24 horas'],k=Math.floor((t-m)*17),b=(t*2.2|0)%2&&t<aj,cz=(x,y)=>b?`<path d="M${n1(x)} ${y-50}v60" stroke="${C.tom}" stroke-width="8"/>`:'';if(t>m&&t<m+2.100)ev(m+Math.floor((t-m)*8)/8,'tecla',.1);
  return voo(t,[470,330,1.130],[aj-.1,640,344,1.035,.9])(areia()+O.madeira(604)
   +bota(t,{x:60,y:84,w:760,h:330,g:-1,t0:-9,sd:5},()=>O.janela(760,330,{tit:'Commit changes',sd:14},txt('O que mudou?',34,62,44,{cor:C.azu})+`<path d="${corta(692,168,6,1.600)}" transform="translate(34 88)" fill="#fff" stroke="${C.cin}" stroke-width="6"/>`
     +(t<n+.05?(t>a?txt(L[0].slice(0,Math.ceil((t-a)*15)),62,202,104):'')+cz(66+(t>a?mede(L[0].slice(0,Math.ceil((t-a)*15)),`700 104px ${TIT}`):0),190):t>m?txt(M[0].slice(0,k),58,162,56)+txt(M[1].slice(0,Math.max(0,k-24)),58,234,64)+cz(k<24?62+mede(M[0].slice(0,k),`700 56px ${TIT}`):62+mede(M[1].slice(0,k-24),`700 64px ${TIT}`),k<24?158:230):cz(66,190))))
   +bota(t,{x:838,y:432,w:150,h:170,t0:s.c+.1,t1:aj-.1,de:'baixo',dur:.3,sd:3},()=>e2(O.lixeira(),1.100))+(t>n&&t<m+.5?salta(t,n,.55,[330,260],[918,450],190,()=>O.amassado(64),{gira:200,z0:1.300,z:.700,fica:0}):'')+(t>n-.05&&t<n+.5?'':'')
   +(t>a+.5&&t<n+.2?txt('?',860,300+Math.sin(t*6)*8,190,{a:'middle',cor:C.ver}):'')
   +bota(t,{x:70,y:440,w:700,h:96,g:1,t0:aj,de:'esq',dur:.3,sd:8},()=>peca(corta(700,110,8,2),C.am,em(64,56,O.estacao(t,0,0,aj+.1,C.tom))+txt('a história guarda a frase',116,74,46)))
   +bota(t,{x:930,y:300,w:240,h:300,t0:aj,de:'baixo',dur:.34,sd:4},()=>gente(t,TRES.joana,{olha:-1,boca:t>an+.3?2:3},1.020))+bota(t,{x:976,y:92,w:170,h:182,g:4,t0:an,de:'cima',dur:.3,sd:9},()=>e2(O.calendario('1 ano',C.ver,44),1.300)))},
// 4. o que saiu, o que entrou e o buraco
(t,s)=>{const L=s.d,a=s.q('menos')-.3,b=s.q('mais')-.3,r=s.q('Renata')-.4,f=s.q('buraco')-.3,o=s.q('onze')-.35,c=s.q('pedido')-.35,k=s.q('cinco')-.5,h=anda(t,[[o,10.300],[o+.5,11],[c,11],[k+.2,11.083]]);if(t>f)ev(f,'folha',.4);
  return esc()+voo(t,[470,290,1.120],[r-.1,640,344,1.035,.9])(poeTira(t,-9,'Pull request',58,246,58,-2,'cima',{cor:C.azu,tin:C.pap})+bota(t,{x:54,y:132,w:820,h:240,g:-.8,t0:-9,sd:5},()=>regra(t,a,b)+(t>f?em(744,182,furo(0,0,50),0,volta(lim((t-f)/.35))):''))
   +poeTira(t,a+.15,L[0],62,760,136,3,'dir',{cor:C.ver,tin:C.pap,t1:r-.1,para:'dir'})+poeTira(t,b+.15,L[1],62,780,366,-2,'dir',{cor:C.fol,tin:C.pap,t1:r-.1,para:'dir'})
   +bota(t,{x:950,y:300,w:240,h:330,t0:r,de:'dir',dur:.34,sd:4},()=>gente(t,RE,{olha:-1,boca:t>f?4:3},1.120))+(t>r+.3&&t<f+.6?seta(t,f-.1,[930,470],[884,430],[826,366],{cor:C.am,esp:14,ponta:30}):'')
   +(t>o?bota(t,{x:80,y:400,w:200,h:200,t0:o,de:'esq',dur:.3,sd:6},()=>em(100,100,O.relogio(h,100))):'')
   +poeTira(t,k-.15,L[2],108,606,430,-3,'baixo',{cor:C.am})+(t>c&&t<k+1.300?salta(t,c,1.300,[420,440],[800,330],150,()=>e2(O.caixa('',C.mad),.700),{gira:60,z0:1,z:t>c+1?.3:.9,fica:0}):''))},
// 5. a regra sem dúvida, e o remendo
(t,s)=>{const L=s.d,cl=s.q('Claude')-.3,a=s.q('Até')-.3,a2=s.q('vinte')-.3,d=s.q('Depois')-.35,d2=s.q('quarenta')-.3,co=s.q('Colei')-.4,gl=s.q('branch')-.15,pu=s.q('atualizou')-.4,T=C.tin;
  return voo(t,[560,300,1.100],[a-.2,640,344,1.035,.8],[co,640,330,1.060,.8])(rosa()+O.madeira(618)
   +bota(t,{x:70,y:88,w:620,h:160,g:-1,t0:-9,t1:a-.1,para:'cima',sd:3},()=>O.recado(t,'Você','E o pedido das 11h05? Deixe a regra sem dúvida.',620,{z:44}))+bota(t,{x:520,y:330,w:620,h:180,g:1,t0:cl+.35,t1:a-.02,para:'baixo',de:'dir',dur:.3,sd:5},()=>O.recado(t,'Claude','Uma frase, dois casos:',560,{z:48}))
   +(t<co+.35?bota(t,{x:60,y:206,w:1160,h:96,t0:a-.15,t1:co,para:'cima',de:'esq',dur:.34,sd:8},()=>peca(corta(1160,96,9,2),C.pap,`<path d="M8 8H566V88H8Z" fill="${t>a?C.am:C.pap}"/><path d="M574 8H1152V88H574Z" fill="${t>d?C.ceu:C.pap}"/>`+lista(13,i=>`<path d="M${40+i*90} 96v-${i===6?0:24}" stroke="${T}" stroke-width="6"/>`)+txt('manhã',60,64,42)+txt('tarde',1100,64,42,{a:'end'}))+em(570,48,peca(corta(150,104,5,2),T,txt('11h',75,76,66,{a:'middle',cor:C.pap}))+'',0,1).replace('translate(570 48)','translate(495 -4)'))
    +poeTira(t,a,L[0],70,330,84,-2,'cima',{cor:C.am,t1:co})+poeTira(t,d,L[1],70,900,84,2,'cima',{cor:C.ceu,t1:co})
    +poeTira(t,a2,L[2],118,330,344,-2,'baixo',{cor:C.tom,tin:C.pap,t1:co})+poeTira(t,d2,L[3],118,900,344,2,'baixo',{cor:C.azu,tin:C.pap,t1:co})
    +bota(t,{x:anda(t,[[a2,150],[co,250]]),y:508,w:330,h:150,t0:a2,t1:co,de:'esq',dur:.4,sd:5},()=>e2(O.caminhao(t*500,em(150,80,O.girassol(70)),C.pap),.420))+bota(t,{x:anda(t,[[d2,760],[co+1,800]]),y:508,w:330,h:150,t0:d2,t1:co,de:'dir',dur:.5,sd:7},()=>e2(O.caminhao(t*140,em(150,80,O.girassol(70)),C.ceu),.420)):'')
   +bota(t,{x:140,y:140,w:820,h:240,g:-1,t0:co,de:'cima',dur:.34,sd:5},()=>regra(t,0,0)+furo(744,182,50))
   +(t>co+.2?salta(t,gl-.35,.5,[1250,560],[560,262],120,()=>peca(corta(470,176,11,2.400),C.am,txt('até as 11h: 24 horas',235,76,44,{a:'middle'})+txt('depois: até 48 horas',235,142,44,{a:'middle'}))+em(60,-16,`<path d="${corta(96,40,3,2)}" fill="${C.pap}" opacity=".7"/>`,-8)+em(350,-16,`<path d="${corta(96,40,4,2)}" fill="${C.pap}" opacity=".7"/>`,7),{gira:30,g:2}):'')
   +poeTira(t,pu-.2,'pull request atualizado',58,520,470,-1.500,'baixo',{cor:C.fol,tin:C.pap})+certo(t,pu+.1,1106,330,54,{esp:22})+(t>pu?O.brilho(t,[[530,250,26],[1052,280,34],[1010,470,22]],C.pap):''))},
// 6. juntar, e o botão de voltar
(t,s)=>{const L=s.d,ap=s.q('aprovou')-.15,ck=s.q('Cliquei')-.35,me=s.q('Merge')-.02,va=s.q('vale')-.3,er=s.q('errado')-.45,rv=s.q('Revert')-.4,T=va+.15,x=anda(t,[[va-.1,-760],[va+1.100,300],[va+1.900,1500]]);
  return voo(t,[640,344,1.060],[va-.1,640,344,1.035,.7],[er-.1,560,360,1.100,.8])(claro()+O.morros(440,'#a9c39a',3,3000,-500)+O.pista(500,3200,0)
   +bota(t,{x:730,y:70,w:470,h:350,g:1.200,t0:-9,sd:7},()=>site(t,t>T?'24 horas':'48 horas',{w:470,h:350,dorme:t<T,k:1+.35*Math.sin(3.1416*lim((t-T)/.4)),cor:t>T?C.fol:C.tin}))+(t<T?zzz(t,1130,130):t<T+1.200?O.brilho(t,[[742,110,34],[1196,180,30],[1180,400,26],[760,400,22]],C.am):'')
   +bota(t,{x:64,y:300,w:240,h:330,t0:-9,t1:er-.1,para:'esq',sd:4},()=>gente(t,RE,{olha:1,boca:t>ap?2:0},1.100))
   +bota(t,{x:330,y:84,w:360,h:130,g:-2,t0:-9,t1:er-.1,para:'cima',sd:3},()=>peca(corta(360,130,8,2),C.pap,txt('Pull request',180,60,48,{a:'middle',cor:C.azu})+`<path d="M40 94H320" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`))+poeTira(t,ap,L[0],70,520,150,-7,'perto',{cor:C.fol,tin:C.pap,t1:er-.1,para:'cima'})
   +bota(t,{x:336,y:290,w:360,h:110,g:-1,t0:ck-.1,t1:er-.1,de:'baixo',dur:.28,sd:6},()=>O.tecla(L[1],360,C.azu,t>me&&t<me+.3,84))+bota(t,{x:t>me-.06&&t<me+.24?640:676,y:316,w:300,h:150,t0:ck+.05,t1:va+.2,para:'dir',de:'dir',dur:.3,sd:3},()=>O.dedo(...VA))
   +(t>va-.1&&t<va+1.900?em(x,262+Math.sin(t*24)*2,e2(O.caminhao(x*1.364,carga()),.920)):'')
   +O.morros(648,'#8fae7e',9,3000,-500)+(t>er?txt('?',200,360+Math.sin(t*6)*9,260,{a:'middle',cor:C.ver}):'')
   +bota(t,{x:300,y:250,w:360,h:324,t0:rv-.15,de:'baixo',dur:.32,sd:9},()=>e2(O.emergencia(0),1.200))+poeTira(t,rv+.05,L[2],92,480,94,-3,'cima',{cor:C.tom,tin:C.pap})+seta(t,s.q('ali')-.3,[760,520],[720,470],[664,440],{cor:C.ver,esp:15,ponta:32}))},
// 7. fecho
fecho(areia,'exemplo',['Mensagem','outra'],[330,350,350],60,'preço',(t,o,s)=>{const p=s.q('pula')-.2,q=lim((t-p)/.5);return bota(t,{x:440,y:446,w:270,h:140,g:-4,t0:o,de:'baixo',dur:.28,sd:5},()=>em(0,0,e2(O.etiqueta(RS+(t>o+.9?'9':'8'),C.am,62),1.400),q*q*16))+(t>p?xis(t,p+.1,745,508,34,{esp:15}):'')})];
CENAS['github-exemplo'].vira={1:'dir',2:'esq',3:'dir',4:'baixo',5:'dir',6:'esq'};
capa('github-exemplo',()=>claro()+O.morros(440,'#a9c39a',3,3000,-500)+O.pista(560,3200,0),['A primeira mudança',98,52,30,C.am,C.tin,-1.500],['só pelo navegador',84,330,168,C.tom,C.pap,1.500],()=>em(40,322,site(1,'24 horas',{w:400,h:300,cor:C.fol}),-3)+em(880,330,quem(1,'exemplo',1.050)));}
