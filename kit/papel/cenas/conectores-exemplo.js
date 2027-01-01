// A reunião de quinta na Padaria Sol: três pedaços de história, uma página, dois originais abertos e um rascunho.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),rosa=()=>fundo('#f0cfc4',pontos('#e7beb1',-60,-60,44,32,21,8)),
 env=(a=0)=>recorta(`<path d="M0 0H190V130H0Z" fill="${C.pap}"/>`)+`<path d="M4 6L95 78L186 6M4 126L72 62M186 126L118 62" fill="none" stroke="${C.cin}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
 CLI={pele:'#c98d62',cabelo:'#8d8a82',tipo:'coque',roupa:C.fol,brinco:C.am,rugas:1},
 ped=(x,y,s,cor,g)=>em(x,y,peca(corta(200,120,s,3),cor,`<path d="M24 34h140M24 64h110M24 94h70" stroke="${C.tin}" stroke-opacity=".5" stroke-width="11" stroke-linecap="round"/>`),g);
CENAS['conectores-exemplo']=[
// 1. a história em pedaços
(t,s)=>{const[dt,ps]=s.d,a=s.q('Padaria')-.45,b=s.q('pedaços')-.4,h=[s.q('um')-.2,s.q('um',1)-.2,s.q('um',2)-.2],k=[['e-mail',env,780,86,-5,C.ceu],['agenda',()=>O.calendario('qui',C.ver,44),1020,150,5,C.am],['arquivos',()=>em(0,0,O.pasta(C.am),0,.860),830,372,-4,C.ros]];
  return voo(t,[360,344,1.120],[b,660,344,1.040,1])(areia()+O.madeira(594)
   +bota(t,{x:90,y:214,w:380,h:390,t0:a,de:'baixo',dur:.38,sd:3},()=>em(0,0,O.padaria(1),0,1))+poeTira(t,s.c+.04,dt,74,300,84,-2,'cima',{cor:C.tom,tin:C.pap})+(t>a+.2?poeTira(t,a+.2,ps,54,280,202,0,'esq',{cor:C.am}):'')
   +k.map(([n,f,x,y,g,c],i)=>t>h[i]?bota(t,{x,y,w:210,h:170,g,t0:h[i],de:['cima','dir','baixo'][i],dur:.3,sd:i+4},f)+poeTira(t,h[i]+.16,n,46,x+[96,66,100][i],y+[132,148,156][i],[2,-2,2][i],'perto',{cor:c}):'').join(''))},
// 2. o pedido em quatro linhas
(t,s)=>{const L=s.d,h=[s.q('Onde')-.25,s.q('cruzar')-.5,s.q('página')-.5,s.q('limite')-.5];
  return voo(t,[560,344,1.080],[h[3]-.1,640,344,1.050,.8])(esc()+O.madeira(594)
   +bota(t,{x:150,y:70,w:760,h:540,g:-1,t0:s.c+.02,de:'esq',dur:.34,sd:5},()=>peca(corta(750,520,7,2),C.pap,L.map(([a,b],i)=>t>h[i]?`<path d="M30 ${26+i*122}H720V${124+i*122}H30Z" fill="${[C.am,C.ceu,C.ros,'#f0c0b2'][i]}"/>`+txt(a,48,62+i*122,36,{cor:C.ver})+mao(b.slice(0,Math.ceil(b.length*lim((t-h[i]-.15)/.7))),48,108+i*122,46,C.tin,-.4,'start'):'').join('')))
   +[()=>O.lupa(40,'','c1'),()=>em(0,10,O.calendario('qui',C.ver,44),0,.760),()=>O.folha(120,130,{linhas:3,sd:4,y0:36,passo:28}),()=>em(0,0,O.tranca(0),0,.900)].map((f,i)=>t>h[i]+.3?bota(t,{x:[970,960,970,980][i],y:[80,204,344,466][i],w:130,h:130,g:[0,4,-4,0][i],t0:h[i]+.3,de:'dir',dur:.28,sd:i+3},()=>i?f():em(50,46,f())):'').join(''))},
// 3. oito contra cinco
(t,s)=>{const[oi,o1,ci,o2]=s.d,a=s.q('e-mail')-.35,b=s.q('oito')-.3,c=s.q('proposta')-.5,d=s.q('cinco')-.3;
  return voo(t,[360,344,1.120],[c,660,344,1.050,.9])(claro()+O.madeira(594)+(t<a+.2?em(300,300,O.lupa(90,`<path d="M-60 -24h110M-60 10h80" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`,'c0'),Math.sin(t*3)*6):'')
   +(t>a?bota(t,{x:110,y:110,w:470,h:400,g:-2,t0:a,de:'esq',dur:.34,sd:4},()=>O.janela(460,380,{barra:C.ver},em(24,20,env(),0,.420)+`<path d="M124 48h210M30 106h390M30 300h300" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`+(t>b?marca(t,b,26,140,230,130,{cor:'#ffe08a'})+txt(oi,40,246,120,{cor:C.ver}):''))):'')+(t>b+.3?poeTira(t,b+.3,o1,44,330,500,-2,'baixo',{cor:C.am}):'')
   +(t>c?bota(t,{x:760,y:104,w:420,h:400,g:2,t0:c,de:'dir',dur:.34,sd:5},()=>O.folha(410,390,{linhas:0,sd:8,x:txt('Proposta',30,64,48)+`<path d="M30 110h330M30 300h340M30 338h220" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`+(t>d?marca(t,d,26,142,230,130,{cor:'#bfe0e8'})+txt(ci,40,248,120,{cor:C.pet}):'')})):'')+(t>d+.3?poeTira(t,d+.3,o2,44,970,500,2,'baixo',{cor:C.ceu}):'')
   +(t>d+.5?bota(t,{x:598,y:220,w:140,h:130,t0:d+.5,de:'perto',dur:.26,sd:2},()=>txt('≠',70,110,150,{a:'middle',cor:C.ver})):''))},
// 4. o susto que não aconteceu, e os originais
(t,s)=>{const[cl,ab]=s.d,a=s.q('cliente')-.9,b=s.q('Cada')-.3,c=s.q('abri')-.35,d=s.q('verdade')-.35;
  return voo(t,[640,344,1.080],[b,640,344,1.040,.8])((t<b?rosa():areia())+O.madeira(594)
   +(t<b+.1?bota(t,{x:150,y:238,w:340,h:360,t0:s.c+.02,t1:b-.02,para:'esq',de:'esq',dur:.32,sd:3},()=>em(0,0,O.gente({...CLI,boca:t>a?2:3,pisca:pisca(t),olha:1}),0,1.180))+bota(t,{x:850,y:248,w:330,h:350,t0:s.c+.1,t1:b-.02,para:'dir',de:'dir',dur:.32,sd:4},()=>em(0,0,busto('exemplo',t),0,1.120))+(t>a?em(430,96,O.balao(cl,420,70,C.pap,C.tin,'esq',2)):'')
     +(t>a+.5?[0,1].map(i=>{const u=(t*1.100+i*.5)%1;return`<path d="M${860+i*16} ${n1(330+u*70)}q-10 16 0 24q10-8 0-24z" fill="${C.ceu}" opacity="${n1((1-u)*100)/100}"/>`}).join(''):''):'')
   +(t>b?[0,1].map(i=>{const q=suave(lim((t-c-i*.2)/.5)),x=i?700:120;return bota(t,{x,y:92,w:460,h:420,g:i?2:-2,t0:b+i*.12,de:i?'dir':'esq',dur:.32,sd:i+5},()=>q>0?O.janela(450,380,{barra:i?C.pet:C.ver},txt(i?'Proposta':'E-mail',30,62,48)+`<path d="M30 100h380M30 290h260" stroke="${C.cin}" stroke-width="14" stroke-linecap="round"/>`+`<path d="M26 132H${n1(26+240*q)}V250H26Z" fill="${i?'#bfe0e8':'#ffe08a'}"/>`+txt(i?'5%':'8%',40,234,110,{cor:i?C.pet:C.ver})):em(120,110,i?O.pasta(C.am):env(),0,1.200))}).join(''):'')
   +(t>d?certo(t,d,530,420,62,{esp:24})+certo(t,d+.2,1110,420,62,{esp:24}):'')+(t>c+.2?poeTira(t,c+.2,ab,58,640,500,-2,'baixo',{cor:C.tom,tin:C.pap}):''))},
// 5. o botão é meu
(t,s)=>{const[rb,sz,bt]=s.d,tx='Podemos fechar em 6% de desconto.',a=s.q('resposta')-.5,b=s.q('seis')-.3,c=s.q('rascunho')-.45,d=s.q('botão')-.35,e=s.q('meu')-.35,ap=Math.sin(Math.max(0,t-d)*4)*7;
  return voo(t,[560,344,1.090],[d-.1,660,344,1.060,.8])(esc()+O.madeira(594)
   +bota(t,{x:170,y:78,w:680,h:510,t0:s.c+.04,de:'baixo',dur:.34,sd:4},()=>O.janela(670,490,{barra:C.pet},txt('Para: Padaria Sol',34,58,40)+`<path d="M34 84H630" stroke="${C.cin}" stroke-width="5"/>`+quebra(tx,46,590,`700 46px ${TIT}`).map((l,i)=>mao(l.slice(0,Math.max(0,Math.ceil((t-a-.3-i*.7)*26))),38,146+i*62,50,C.tin,-.4,'start')).join('')+em(38,300,O.botao(bt,C.fol,0,C.pap,50))))
   +(t>b?bota(t,{x:880,y:110,w:240,h:150,g:5,t0:b,de:'perto',dur:.28,sd:3},()=>tira(sz,110,C.am,C.ver,5).s):'')+(t>c?bota(t,{x:500,y:306,w:340,h:120,g:-7,t0:c,de:'perto',dur:.26,sd:6},()=>O.marcaCarimbo(rb,62,C.ver)):'')
   +(t>d?bota(t,{x:330,y:414,w:330,h:160,t0:d,de:'dir',dur:.34,sd:7},()=>em(ap,0,O.dedo('#e6b08a',C.azu),6,1.040)):'')+(t>e?poeTira(t,e,'o botão é meu',62,980,452,-3,'dir',{cor:C.tom,tin:C.pap}):''))},
// 6. reunião sem susto
(t,s)=>{const L=s.d,h=[s.q('onde')-.35,s.q('origem')-.55,s.q('botão')-.5],r=s.q('reunião')-.4;
  return voo(t,[520,344,1.090],[r-.1,670,344,1.030,.9])(areia()+O.madeira(594)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,60,[330,360,390][i],82+i*116,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:716,y:78,w:380,h:400,t0:s.c+.1,de:'dir',dur:.36,sd:3},()=>em(0,0,O.padaria(1),0,.960))+(t>r?bota(t,{x:690,y:300,w:290,h:300,t0:r,de:'baixo',dur:.34,sd:5},()=>em(0,0,O.gente({...CLI,boca:1,pisca:pisca(t),olha:1}),0,.990))+bota(t,{x:950,y:292,w:300,h:310,t0:r+.1,de:'baixo',dur:.34,sd:6},()=>em(0,0,busto('exemplo',t),0,.990)):''))}];
CENAS['conectores-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo'};
CENAS['conectores-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+em(40,226,O.padaria(1),0,.960)+em(1010,300,env(),6,1.080)+em(900,460,O.calendario('qui',C.ver,44),-5,1),x:()=>em(290,44,tira('Quinta, 14h.',104,C.am,C.tin,4).s,-2)+em(450,186,tira('E agora?',104,C.tom,C.pap,6).s,1.500)};}
