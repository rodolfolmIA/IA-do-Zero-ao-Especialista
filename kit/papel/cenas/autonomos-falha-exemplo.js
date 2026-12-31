// Trinta minutos para arrumar: das 8h40 às 9h08, um relógio só marca cada passo da Renata.
{const H=['8h40','8h41','8h47','8h55','9h01','9h08'];
// linha do tempo no alto. k = até onde já foi, t0 = quando o ponto novo acende
const linha=(t,k,t0)=>`<path d="M330 44H1180" stroke="${C.tin}" stroke-width="10" stroke-linecap="round"/><path d="M330 44H${n1(330+170*Math.max(0,t>t0?mist(k-1,k,suave(lim((doze(t)-t0)/.5))):k-1))}" stroke="${C.am}" stroke-width="10" stroke-linecap="round"/>`+H.map((h,i)=>{const on=i<k||(i===k&&t>t0);return`<circle cx="${330+i*170}" cy="44" r="${on?20:13}" fill="${on?C.am:C.tin}" stroke="${C.pap}" stroke-width="5"/>`+(on?em(330+i*170-52,70,`<path d="${corta(104,42,i+31,1.100)}" fill="${i===k?C.am:C.pap}"/>`+txt(h,52,32,32,{a:'middle'})):'')}).join('');
const RE=(t,boca,olha=1)=>O.gente({...GIRASSOL.renata,boca,olha,pisca:pisca(t)});
const CLI=[{pele:'#e6b08a',cabelo:'#6b3f22',tipo:'topete',roupa:C.fol,barba:'#6b3f22'},{pele:'#8a5535',cabelo:'#1d120c',tipo:'tranca',roupa:C.ros,brinco:C.am},{pele:'#c98e64',cabelo:'#d8d2c6',tipo:'careca',roupa:C.ceu,oculos:1,rugas:1}];
const resumo=(h,x='',w=260)=>peca(corta(w,270,h.length+5,2),C.pap,`<path d="${corta(w,58,8,1.300)}" fill="${C.pet}"/>`+txt(h,w/2,42,36,{a:'middle',cor:C.am})+lista(4,i=>`<path d="M26 ${92+i*34}H${w-[40,70,54,90][i]}" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`)+x);
CENAS['autonomos-falha-exemplo']=[
// 1. o celular toca
(t,s)=>{const[a,h]=s.d,to=s.q('toca')-.7,re=s.f(1)-.1,v=t>to&&t<re+.2?Math.sin(t*70)*4:0;
  return voo(t,[620,330,1.030],[re,700,330,1.080,.7])(fundo('#e0a26b',pontos('#d3935a',-60,-60,44,32,21,8))
   +bota(t,{x:120,y:236,w:260,h:310,t0:s.c+.05,de:'esq',dur:.42,sd:3},()=>em(0,0,RE(t,t>re?3:0),0,1.060))+O.madeira(546)
   +bota(t,{x:480,y:150,w:240,h:400,t0:s.c+.2,de:'baixo',dur:.4,sd:4},()=>em(v,0,O.celular(t>re?'':em(66,120,O.ferramenta('campainha',.9)),220,390,C.ceu),v*.6))
   +(t>to&&t<re+.2?[0,1].map(i=>`<path d="M${i?750:450} 210q${i?26:-26} 60 0 120M${i?784:416} 180q${i?38:-38} 90 0 180" stroke="${C.ver}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${Math.floor(t*9)%2}"/>`).join(''):'')
   +(t>re?bota(t,{x:700,y:180,w:470,h:190,g:2,t0:re,de:'perto',dur:.3,sd:6},()=>em(0,0,O.recado(t,'Mercado Aurora',a,430,{z:46,n:Math.floor((t-re)*5)}))):''))
   +linha(t,0,s.c+.3)},
// 2. dois resumos iguais
(t,s)=>{const[a,b,c,d,e,f]=s.d,to=s.q('tocou')-.2,ap=s.q('aprovou')-.3,ou=s.q('Paulo')-.2,tr=s.q('trabalhou')-.3;
  return voo(t,[640,340,1.020],[to,640,300,1.100,.7],[ap,640,340,1.020,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +[b,c].map((h,i)=>bota(t,{x:370+i*290,y:230,w:270,h:290,g:[-2,2][i],t0:s.c+.1+i*.35,de:i?'dir':'esq',dur:.36,sd:i+4},()=>resumo(h,t>(i?ou:ap)+.35?em(28,196,O.marcaCarimbo(f,40,C.fol),-6):''))).join('')
   +(t>to&&t<ap+.2?bota(t,{x:440,y:130,w:420,h:90,t0:to,de:'cima',dur:.3,t1:ap-.05,para:'cima',sd:6},()=>O.botao(a,C.am,t>to+.45&&t<to+.8?1:0,C.tin,44))+em(760,150+(t>to+.45&&t<to+.8?-6:14),bota(t,{x:0,y:0,w:300,h:130,t0:to+.15,de:'dir',dur:.3,t1:ap-.05,para:'dir',sd:7},()=>O.dedo('#b87650',C.cin)),0,.8):'')
   +(t>tr&&t<ap+.2?bota(t,{x:1000,y:270,w:210,h:230,t0:tr,de:'dir',dur:.34,t1:ap-.05,para:'dir',sd:8},()=>em(Math.sin(doze(t)*20)*4,0,O.vigia(t,{olha:-1}))):'')
   +(t>ap?bota(t,{x:90,y:270,w:240,h:300,t0:ap,de:'esq',dur:.38,sd:9},()=>em(0,0,RE(t,1),0,1)+em(20,232,`<path d="${corta(200,56,7,1.200)}" fill="${C.am}"/>`+txt(d,100,42,40,{a:'middle'}))):'')
   +(t>ou?bota(t,{x:950,y:270,w:240,h:300,t0:ou,de:'dir',dur:.38,sd:10},()=>em(0,0,O.gente({...GIRASSOL.paulo,boca:1,olha:-1,pisca:pisca(t+1)}),0,1)+em(20,232,`<path d="${corta(200,56,9,1.200)}" fill="${C.am}"/>`+txt(e,100,42,40,{a:'middle'}))):''))
   +linha(t,0,0)},
// 3. ela pausa
(t,s)=>{const[a,h,b]=s.d,pa=s.q('pausa')-.15,mi=s.f(1)-.1,na=s.q('Nada')-.1,par=t>pa?doze(pa):doze(t);
  return voo(t,[620,340,1.030],[pa,560,350,1.120,.5],[mi,680,340,1.020,.8])(fundo(C.tom,pontos('#c23a22',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 556)" fill="${C.pet}"/>`)
   +bota(t,{x:330,y:290,w:300,h:260,t0:s.c+.05,de:'baixo',dur:.38,sd:3},()=>O.emergencia(t>pa?1:0))+em(mist(1100,450,suave(lim((doze(t)-pa+.4)/.38))),mist(150,258,suave(lim((doze(t)-pa+.4)/.38)))+(t>pa?22:0),O.dedo('#c98a5e',C.am))
   +bota(t,{x:830,y:300,w:230,h:250,t0:s.c+.15,de:'dir',dur:.38,sd:4},()=>em(0,0,O.vigia(t,{dorme:t>pa}),0,1.100))
   +lista(4,i=>{const q=((par-s.c)*.34+i*.25)%1;return em(1040+q*260,mist(390,150,q),recorta(`<path d="M0 0H150V100H0Z" fill="${i%2?C.pap:C.am}"/><path d="M0 0L75 58L150 0" stroke="${C.cin}" stroke-width="7" fill="none"/>`),-12+i*6,.62)})
   +(t>pa+.3?bota(t,{x:790,y:210,w:300,h:80,g:-4,t0:pa+.3,de:'perto',dur:.26,sd:6},()=>O.marcaCarimbo(b,50,C.am)):''))
   +linha(t,1,mi)+poeTira(t,s.q('Primeiro')-.1,a,84,300,130,-3,'esq',{cor:C.am})},
// 4. três, e não trinta
(t,s)=>{const[a,b,c,h,d]=s.d,cr=s.q('cruza')-.2,en=s.q('enviadas')-.4,tr=s.q('três')-.15,na=s.q('não')-.2,q=suave(lim((doze(t)-en)/.6)),C1=['P-281','P-282','P-284','P-287'],C2=['P-281','P-281','P-282','P-284','P-284','P-287','P-287'];
  return voo(t,[640,340,1.020],[cr,560,350,1.050,.8],[tr,700,340,1.030,.8])(fundo(C.fol,pontos('#4c7147',-60,-60,44,32,21,8))
   +bota(t,{x:130,y:150,w:300,h:420,g:-2,t0:s.c+.1,de:'esq',dur:.4,sd:3},()=>em(0,0,O.diario(a,C1.map(x=>[x]),{z:44,w:300,h:410})))
   +(t>cr?bota(t,{x:480,y:150,w:300,h:420,g:1,t0:cr,de:'baixo',dur:.4,sd:4},()=>peca(corta(296,410,9,2),C.pap,`<path d="${corta(296,64,8,1.300)}" fill="${C.pet}"/>`+txt(b,148,46,42,{a:'middle',cor:C.am})+C2.map((x,i)=>{const du=i&&C2[i-1]===x;return(du&&t>en+.5?`<path d="${corta(220,44,i+3,1)}" transform="translate(38 ${76+i*46})" fill="${C.ros}"/>`:'')+mao(x,56,110+i*46,40,du&&t>en+.5?C.ver:C.tin,0,'start')}).join(''))):'')
   +(t>tr?bota(t,{x:830,y:190,w:360,h:160,g:-3,t0:tr,de:'perto',dur:.3,sd:6},()=>peca(corta(350,150,9,2),C.am,txt(c,175,98,62,{a:'middle'})))+[0,1,2].map(i=>bota(t,{x:830+i*122,y:372,w:120,h:150,t0:tr+.2+i*.12,de:'baixo',dur:.3,sd:i+7,mudo:i>0},()=>em(0,0,O.gente({...CLI[i],boca:0}),0,.5))).join(''):'')
   +(t>na?poeTira(t,na,d,54,1010,520,3,'dir',{cor:C.tin,tin:C.pap}):''))
   +linha(t,2,tr)},
// 5. o recado de três frases
(t,s)=>{const[a,h,b]=s.d,fo=s.f(1)-.1,pr=s.q('Pronto')-.15,G=CLI;
  return voo(t,[640,340,1.020],[fo,560,350,1.060,.7],[pr,700,340,1.030,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,74,3)}" transform="translate(-900 560)" fill="${C.pap}"/>`)
   +G.map((g,i)=>bota(t,{x:740+i*156,y:320-i%2*20,w:200,h:250,t0:s.c+.15+i*.14,de:'dir',dur:.36,sd:i+4},()=>em(0,0,O.gente({...g,boca:t>pr?1:3,olha:-1,pisca:pisca(t+i)}),0,.82))).join('')
   +(t>fo?bota(t,{x:90,y:188,w:600,h:330,g:-1,t0:fo,de:'esq',dur:.36,sd:7},()=>em(0,0,O.recado(t,'Renata',a,560,{z:52,n:Math.floor((t-fo)*2.900)+1}))):bota(t,{x:220,y:270,w:260,h:300,t0:s.c+.05,de:'esq',dur:.38,sd:8},()=>em(0,0,RE(t,1),0,1.020)))
   +(t>pr?bota(t,{x:800,y:160,w:360,h:130,g:2,t0:pr+.1,de:'perto',dur:.28,sd:9},()=>O.balao(b,340,38,C.pap,C.tin,'dir',4)):''))
   +linha(t,3,pr)},
// 6. a linha que sumiu
(t,s)=>{const[a,b,c,h,d]=s.d,co=s.q('comparou')-.2,se=s.q('semana')-.4,su=s.q('Sumiu')-.1,le=s.q('leia')-.15,al=s.f(2)-.1,W=[250,300,0,230],pg=(tit,falta,cor)=>peca(corta(400,340,tit.length+6,2),C.pap,`<path d="${corta(400,62,8,1.300)}" fill="${cor}"/>`+txt(tit,200,44,40,{a:'middle',cor:C.pap})+[0,1,2,3].map(i=>i===2?(falta?(t>su?`<path d="${corta(352,56,7,1.200)}" transform="translate(24 188)" fill="none" stroke="${C.ver}" stroke-width="6" stroke-dasharray="13 10"/>`:''):`<path d="${corta(364,56,7,1.200)}" transform="translate(20 188)" fill="${t>le?C.am:C.pap}"/>`+mao(c,34,226,39,C.tin,0,'start')):`<path d="M34 ${108+i*(i===3?56:48)}H${W[i]+34}" stroke="${C.cin}" stroke-width="12" stroke-linecap="round"/>`).join(''));
  return voo(t,[640,340,1.020],[se,440,350,1.060,.8],[su,820,360,1.080,.7],[al,660,340,1.020,.8])(fundo(C.mar,pontos('#e4d8bf',-60,-60,44,32,21,8))
   +bota(t,{x:130,y:170,w:410,h:350,g:-1.500,t0:Math.min(co,se),de:'esq',dur:.4,sd:4},()=>pg(a,0,C.fol))+bota(t,{x:690,y:170,w:410,h:350,g:1.500,t0:co-.2,de:'dir',dur:.4,sd:5},()=>pg(b,1,C.tom))
   +(t>su&&t<al+.2?em(912+Math.sin(doze(t)*3)*30,384,O.lupa(86,`<circle r="86" fill="#fff" opacity=".12"/>`)):'')
   +(t>al?bota(t,{x:760,y:330,w:240,h:120,g:-10,t0:al,de:'dir',dur:.34,sd:7},()=>recorta(`<path d="M0 20Q0 0 20 0H150V90H20Q0 90 0 70Z" fill="${C.ros}"/><path d="M150 0H216Q230 0 230 16V74Q230 90 216 90H150Z" fill="${C.azu}"/>`))+poeTira(t,al+.3,d,66,900,500,-4,'perto',{cor:C.ver,tin:C.pap}):''))
   +linha(t,4,su)},
// 7. caso fechado
(t,s)=>{const[h,a,b,c]=s.d,de=s.q('degrau')-.3,ca=s.q('caso')-.25,la=s.f(2)-.1,q=suave(lim((doze(t)-de)/.5)),P=[[430,343],[685,258]];
  return voo(t,[640,340,1.020],[de,580,350,1.050,.8],[ca,660,340,1.020,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8)+`<path d="${corta(3000,600,73,3)}" transform="translate(-900 576)" fill="#1b474f"/>`)
   +(t<la+.2?bota(t,{x:0,y:0,w:10,h:10,t0:s.c-1,de:'baixo',t1:la-.02,para:'baixo',sd:3,mudo:1},()=>em(290,300,O.degraus([q>.5?0:1],[1,1,1]),0,.85)+em(mist(P[1][0],P[0][0],q)-80,mist(P[1][1],P[0][1],q)-Math.sin(q*3.140)*46-8,O.vigia(t),q>0&&q<1?-10:0,.68)):'')
   +(t>ca&&t<la+.2?bota(t,{x:600,y:180,w:500,h:120,g:-7,t0:ca,de:'perto',dur:.28,t1:la-.02,para:'cima',sd:6},()=>O.marcaCarimbo(a,66,C.am)):'')
   +(t>la?bota(t,{x:300,y:170,w:380,h:380,t0:la,de:'baixo',dur:.4,sd:7},()=>em(190,190,O.relogio(8.667+lim((t-la-.3)/2.500)*.5,180)))+bota(t,{x:830,y:300,w:300,h:260,t0:la+.2,de:'dir',dur:.4,sd:8},()=>O.emergencia(0)):''))
   +linha(t,5,ca)+(t>de&&t<ca?poeTira(t,de+.1,b,54,900,160,2,'dir',{cor:C.pap,t1:ca-.05,para:'dir'}):'')+(t>la?poeTira(t,la+.3,c,84,940,146,3,'perto',{cor:C.am}):'')}];
CENAS['autonomos-falha-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'dir',6:'baixo'};
CENAS['autonomos-falha-exemplo'].capa={cena:0,t:s=>s.f(1)+1.9};}
